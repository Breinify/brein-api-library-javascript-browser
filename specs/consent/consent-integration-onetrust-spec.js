"use strict";

describe('OneTrust consent integration', function () {
    const consent = Breinify.UTL.consent;
    const integration = consent.integrations.onetrust;
    let original;
    let originalApi;
    let subscriptions;
    let state;
    let api;

    function setState(functional, analytics) {
        window.OnetrustActiveGroups = ',C0001,' + (functional ? 'C0003,' : '') + (analytics ? 'C0002,' : '');
    }

    function emit() {
        window.dispatchEvent(new Event('OneTrustGroupsUpdated'));
    }

    function evaluate(feature) {
        const callback = jasmine.createSpy('decision');
        consent.evaluate(feature, callback);
        return callback;
    }

    beforeEach(function () {
        original = window.OnetrustActiveGroups;
        originalApi = window.OneTrust;
        delete window.OneTrust;
        subscriptions = [];
        state = {};

        setState(true, true);
        jasmine.clock().install();
    });

    afterEach(function () {
        subscriptions.forEach(function (unsubscribe) { unsubscribe(); });
        consent.configure({timeoutInMs: 0});
        jasmine.clock().tick(1);
        jasmine.clock().uninstall();
        if (typeof originalApi === 'undefined') {
            delete window.OneTrust;
        } else {
            window.OneTrust = originalApi;
        }
        if (typeof original === 'undefined') {
            delete window.OnetrustActiveGroups;
        } else {
            window.OnetrustActiveGroups = original;
        }
    });

    it('creates a provider without changing globals or configuring consent', function () {
        delete window.OnetrustActiveGroups;
        const configure = spyOn(consent, 'configure');
        const provider = integration.create();
        expect(typeof provider.evaluate).toBe('function');
        expect(typeof provider.onChange).toBe('function');
        expect(window.OnetrustActiveGroups).toBeUndefined();
        expect(configure).not.toHaveBeenCalled();
    });

    it('reads fresh grants and revocations for every operation', function () {
        const provider = integration.create();
        const result = jasmine.createSpy('result');
        provider.evaluate(result);
        expect(result).toHaveBeenCalledOnceWith({functional: true, analytics: true, personalization: true});
        setState(false, false);
        provider.evaluate(result);
        expect(result.calls.mostRecent().args[0]).toEqual({functional: false, analytics: false, personalization: false});
        setState(false, true);
        provider.evaluate(result);
        expect(result.calls.mostRecent().args[0]).toEqual({functional: false, analytics: true, personalization: false});
    });

    it('maps all default combinations through the core and requires Analytics for Personalization', function () {
        [false, true].forEach(function (functional) {
            [false, true].forEach(function (analytics) {
                setState(functional, analytics);
                consent.configure({provider: integration.create()});
                const result = evaluate(consent.features.RECOMMENDATIONS).calls.mostRecent().args[0];
                expect(result.granted).toBe(true);
                expect(result.userData.profile).toBe(functional && analytics);
                expect(evaluate(consent.features.ACTIVITIES).calls.mostRecent().args[0].granted).toBe(analytics);
                expect(evaluate(consent.features.PRESENTATION_STORAGE).calls.mostRecent().args[0].granted).toBe(functional);
            });
        });
    });

    it('rejects invalid mappings', function () {
        [null, [], {unknown: 'Analytics'}, {analytics: []}, {analytics: ''}, {analytics: [true]}].forEach(function (value) {
            expect(function () { integration.create(value); }).toThrow();
        });
    });

    it('shares observation and removes it when the last listener unsubscribes', function () {
        const provider = integration.create();
        const first = jasmine.createSpy('first');
        const second = jasmine.createSpy('second');
        const stopFirst = provider.onChange(first);
        const stopSecond = provider.onChange(second);
        subscriptions.push(stopFirst, stopSecond);
        setState(false, true);
        emit();
        expect(first).toHaveBeenCalledOnceWith({functional: false, analytics: true, personalization: false});
        expect(second).toHaveBeenCalledTimes(1);
        stopFirst();
        stopFirst();
        setState(false, false);
        emit();
        expect(first).toHaveBeenCalledTimes(1);
        expect(second).toHaveBeenCalledTimes(2);
        stopSecond();
        emit();
        expect(second).toHaveBeenCalledTimes(2);
    });

    it('does not collect users, send activities or probe storage while evaluating', function () {
        const activity = spyOn(Breinify, 'activity');
        const user = spyOn(Breinify.UTL.user, 'create');
        const storage = spyOn(Breinify.UTL.storage, 'isAvailable');
        consent.configure({provider: integration.create()});
        evaluate(consent.features.ACTIVITIES);
        expect(activity).not.toHaveBeenCalled();
        expect(user).not.toHaveBeenCalled();
        expect(storage).not.toHaveBeenCalled();
    });

    it('matches exact comma-delimited group IDs and denies empty active groups', function () {
        const provider = integration.create();
        const result = jasmine.createSpy('result');
        window.OnetrustActiveGroups = ', C0003 ,C00020,C0001,';
        provider.evaluate(result);
        expect(result).toHaveBeenCalledOnceWith({functional: true, analytics: false, personalization: true});
        ['', ',C0001,', ',c0002,'].forEach(function (value) {
            window.OnetrustActiveGroups = value;
            provider.evaluate(result);
            expect(result.calls.mostRecent().args[0]).toEqual({functional: false, analytics: false, personalization: false});
        });
    });

    it('copies configurable group mappings and requires all mapped groups', function () {
        const mappings = {functional: 'preferences', personalization: ['experience', 'advertising']};
        const provider = integration.create(mappings);
        mappings.personalization.push('mutation');
        const result = jasmine.createSpy('result');
        window.OnetrustActiveGroups = ',preferences,C0002,experience,';
        provider.evaluate(result);
        expect(result).toHaveBeenCalledOnceWith({functional: true, analytics: true, personalization: false});
        window.OnetrustActiveGroups += 'advertising,';
        provider.evaluate(result);
        expect(result.calls.mostRecent().args[0].personalization).toBe(true);
    });

    it('waits before the SDK loads and recovers after timeout without replaying the operation', function () {
        delete window.OnetrustActiveGroups;
        const wrapper = window.OptanonWrapper;
        consent.configure({provider: integration.create(), timeoutInMs: 10});
        const result = evaluate(consent.features.RECOMMENDATIONS);
        expect(result).not.toHaveBeenCalled();
        jasmine.clock().tick(10);
        expect(result.calls.mostRecent().args[0].userData).toEqual({identifiers: false, profile: false, allowedFields: [], deniedFields: []});
        setState(true, true);
        emit();
        expect(evaluate(consent.features.ACTIVITIES).calls.mostRecent().args[0].granted).toBe(true);
        expect(result).toHaveBeenCalledTimes(1);
        expect(window.OptanonWrapper).toBe(wrapper);
    });

    it('ignores malformed active groups until a usable event arrives', function () {
        window.OnetrustActiveGroups = ['C0002', 'C0003'];
        const provider = integration.create();
        const result = jasmine.createSpy('result');
        const remove = spyOn(window, 'removeEventListener').and.callThrough();
        provider.evaluate(result);
        emit();
        expect(result).not.toHaveBeenCalled();
        setState(true, true);
        emit();
        expect(result).toHaveBeenCalledOnceWith({functional: true, analytics: true, personalization: true});
        expect(remove.calls.allArgs().map(function (args) { return args[0]; })).toContain('OneTrustGroupsUpdated');
        expect(remove.calls.allArgs().map(function (args) { return args[0]; })).toContain('OTConsentApplied');
    });

    it('reads authoritative active groups on both events and ignores stale event data', function () {
        const result = jasmine.createSpy('result');
        subscriptions.push(integration.create().onChange(result));
        setState(false, false);
        window.dispatchEvent(new CustomEvent('OTConsentApplied', {detail: ['C0002', 'C0003']}));
        expect(result).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
    });

    it('removes observers after core reconfiguration', function () {
        delete window.OnetrustActiveGroups;
        const remove = spyOn(window, 'removeEventListener').and.callThrough();
        consent.configure({provider: integration.create(), timeoutInMs: 10});
        const result = evaluate(consent.features.ACTIVITIES);
        consent.configure({timeoutInMs: 10});
        expect(remove.calls.allArgs().map(function (args) { return args[0]; })).toContain('OneTrustGroupsUpdated');
        setState(true, true);
        emit();
        expect(result).toHaveBeenCalledTimes(1);
        expect(result.calls.mostRecent().args[0].granted).toBe(false);
    });

    it('applies SDK-only withdrawal immediately through the core and clears prohibited storage', function () {
        let changed;
        window.OneTrust = {OnConsentChanged: function (callback) { changed = callback; }};
        consent.configure({provider: integration.create()});
        const changes = jasmine.createSpy('changes');
        subscriptions.push(consent.onChange(changes));
        window.localStorage.setItem('x-breinify-bid', 'browser');
        window.sessionStorage.setItem('x-breinify-uuid', 'session');
        window.localStorage.setItem('breinify-split-test-data', '{}');

        setState(true, false);
        changed({detail: ['C0002', 'C0003']});
        expect(changes).toHaveBeenCalledOnceWith({functional: true, analytics: false, personalization: false});
        expect(window.localStorage.getItem('x-breinify-bid')).toBeNull();
        expect(window.sessionStorage.getItem('x-breinify-uuid')).toBeNull();
        expect(window.localStorage.getItem('breinify-split-test-data')).toBeNull();
        emit();
        window.dispatchEvent(new Event('OTConsentApplied'));
        expect(changes).toHaveBeenCalledTimes(1);
    });

    it('connects a late SDK after timeout without a window event or replaying completed requests', function () {
        delete window.OnetrustActiveGroups;
        consent.configure({provider: integration.create(), timeoutInMs: 10});
        const result = evaluate(consent.features.ACTIVITIES);
        jasmine.clock().tick(10);
        expect(result.calls.mostRecent().args[0].granted).toBe(false);
        const changes = jasmine.createSpy('changes');
        subscriptions.push(consent.onChange(changes));
        let changed;
        window.OneTrust = {OnConsentChanged: jasmine.createSpy('OnConsentChanged').and.callFake(function (callback) {
            changed = callback;
        })};
        setState(true, true);
        jasmine.clock().tick(240);
        expect(window.OneTrust.OnConsentChanged).toHaveBeenCalledTimes(1);
        expect(changes).toHaveBeenCalledOnceWith({functional: true, analytics: true, personalization: true});
        expect(result).toHaveBeenCalledTimes(1);
        setState(false, false);
        changed();
        expect(changes.calls.mostRecent().args[0]).toEqual({functional: false, analytics: false, personalization: false});
    });

    it('shares a single SDK registration across providers and subsequent subscriptions', function () {
        let changed;
        window.OneTrust = {OnConsentChanged: jasmine.createSpy('OnConsentChanged').and.callFake(function (callback) {
            changed = callback;
        })};
        const first = jasmine.createSpy('first');
        const second = jasmine.createSpy('second');
        const stopFirst = integration.create().onChange(first);
        const stopSecond = integration.create().onChange(second);
        subscriptions.push(stopFirst, stopSecond);
        changed();
        expect(first).toHaveBeenCalledTimes(1);
        expect(second).toHaveBeenCalledTimes(1);
        stopFirst();
        stopSecond();
        changed();
        expect(first).toHaveBeenCalledTimes(1);
        expect(second).toHaveBeenCalledTimes(1);
        subscriptions.push(integration.create().onChange(second));
        changed();
        expect(second).toHaveBeenCalledTimes(2);
        expect(window.OneTrust.OnConsentChanged).toHaveBeenCalledTimes(1);
    });

    it('cancels SDK discovery when unsubscribed and resumes it when needed', function () {
        const provider = integration.create();
        const result = jasmine.createSpy('result');
        const stop = provider.onChange(result);
        subscriptions.push(stop);
        stop();
        window.OneTrust = {OnConsentChanged: jasmine.createSpy('OnConsentChanged')};
        jasmine.clock().tick(1000);
        expect(window.OneTrust.OnConsentChanged).not.toHaveBeenCalled();
        subscriptions.push(provider.onChange(result));
        expect(window.OneTrust.OnConsentChanged).toHaveBeenCalledTimes(1);
    });

    it('retries SDK registration failures without losing the existing window events', function () {
        const result = jasmine.createSpy('result');
        const error = spyOn(window.console, 'error');
        window.OneTrust = {OnConsentChanged: jasmine.createSpy('OnConsentChanged').and.throwError('not ready')};
        subscriptions.push(integration.create().onChange(result));
        setState(false, false);
        emit();
        expect(result).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
        expect(error).toHaveBeenCalled();
        window.OneTrust.OnConsentChanged.and.stub();
        jasmine.clock().tick(250);
        expect(window.OneTrust.OnConsentChanged).toHaveBeenCalledTimes(3);
    });

    ['OneTrustGroupsUpdated', 'OTConsentApplied'].forEach(function (event) {
        it('handles ' + event + ' independently when the SDK never loads', function () {
            consent.configure({provider: integration.create()});
            const changes = jasmine.createSpy('changes');
            subscriptions.push(consent.onChange(changes));
            setState(false, false);
            window.dispatchEvent(new Event(event));
            expect(changes).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
            jasmine.clock().tick(1000);
            expect(changes).toHaveBeenCalledTimes(1);
        });

        it('keeps ' + event + ' working if the SDK method getter throws', function () {
            spyOn(window.console, 'error');
            window.OneTrust = {};
            Object.defineProperty(window.OneTrust, 'OnConsentChanged', {get: function () {
                throw new Error('SDK not initialized');
            }});
            consent.configure({provider: integration.create()});
            const changes = jasmine.createSpy('changes');
            subscriptions.push(consent.onChange(changes));
            setState(false, false);
            window.dispatchEvent(new Event(event));
            expect(changes).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
        });

        it('keeps the other window event working if registration of ' + event + ' fails', function () {
            const add = window.addEventListener;
            spyOn(window.console, 'error');
            spyOn(window, 'addEventListener').and.callFake(function (name, callback, options) {
                if (name === event) {
                    throw new Error('event registration failed');
                }
                add.call(window, name, callback, options);
            });
            consent.configure({provider: integration.create()});
            const changes = jasmine.createSpy('changes');
            subscriptions.push(consent.onChange(changes));
            setState(false, false);
            const other = event === 'OTConsentApplied' ? 'OneTrustGroupsUpdated' : 'OTConsentApplied';
            window.dispatchEvent(new Event(other));
            expect(changes).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
        });
    });

    it('uses the SDK callback if both window event registrations fail', function () {
        let changed;
        window.OneTrust = {OnConsentChanged: function (callback) { changed = callback; }};
        spyOn(window.console, 'error');
        spyOn(window, 'addEventListener').and.throwError('window events unavailable');
        consent.configure({provider: integration.create()});
        const changes = jasmine.createSpy('changes');
        subscriptions.push(consent.onChange(changes));
        setState(false, false);
        changed();
        expect(changes).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
    });

    it('deactivates callbacks retained by a registration that throws before retrying', function () {
        spyOn(window.console, 'error');
        const callbacks = [];
        window.OneTrust = {OnConsentChanged: function (callback) {
            callbacks.push(callback);
            if (callbacks.length === 1) {
                throw new Error('failed after retaining callback');
            }
        }};
        const result = jasmine.createSpy('result');
        subscriptions.push(integration.create().onChange(result));
        callbacks[0]();
        expect(result).not.toHaveBeenCalled();
        jasmine.clock().tick(250);
        expect(callbacks.length).toBe(2);
        result.calls.reset();
        setState(false, false);
        callbacks[0]();
        expect(result).not.toHaveBeenCalled();
        callbacks[1]();
        expect(result).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
    });

    it('reconnects when the SDK replaces its registration method and ignores the previous callback', function () {
        let oldChanged;
        let newChanged;
        window.OneTrust = {OnConsentChanged: function (callback) { oldChanged = callback; }};
        const result = jasmine.createSpy('result');
        subscriptions.push(integration.create().onChange(result));
        window.OneTrust.OnConsentChanged = function (callback) { newChanged = callback; };
        emit();
        result.calls.reset();
        setState(false, false);
        oldChanged();
        expect(result).not.toHaveBeenCalled();
        newChanged();
        expect(result).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
    });

    it('continues notifying other subscribers when a consumer throws', function () {
        spyOn(window.console, 'error');
        let changed;
        window.OneTrust = {OnConsentChanged: function (callback) { changed = callback; }};
        const result = jasmine.createSpy('result');
        subscriptions.push(integration.create().onChange(function () { throw new Error('consumer failed'); }));
        subscriptions.push(integration.create().onChange(result));
        setState(false, false);
        changed();
        expect(result).toHaveBeenCalledOnceWith({functional: false, analytics: false, personalization: false});
    });

    it('handles a synchronous SDK callback during registration without recursive subscriptions', function () {
        window.OneTrust = {OnConsentChanged: jasmine.createSpy('OnConsentChanged').and.callFake(function (callback) {
            callback();
        })};
        const result = jasmine.createSpy('result');
        subscriptions.push(integration.create().onChange(result));
        expect(window.OneTrust.OnConsentChanged).toHaveBeenCalledTimes(1);
        expect(result).toHaveBeenCalledOnceWith({functional: true, analytics: true, personalization: true});
    });

    it('makes observers inactive even if removal of a window event listener fails', function () {
        spyOn(window.console, 'error');
        let changed;
        window.OneTrust = {OnConsentChanged: function (callback) { changed = callback; }};
        const result = jasmine.createSpy('result');
        const stop = integration.create().onChange(result);
        subscriptions.push(stop);
        const remove = window.removeEventListener;
        const retained = [];
        spyOn(window, 'removeEventListener').and.callFake(function (name, callback, options) {
            if (name === 'OneTrustGroupsUpdated') {
                retained.push({name: name, callback: callback});
                throw new Error('event removal failed');
            }
            remove.call(window, name, callback, options);
        });
        try {
            stop();
            changed();
            emit();
            expect(result).not.toHaveBeenCalled();
        } finally {
            retained.forEach(function (entry) { remove.call(window, entry.name, entry.callback); });
        }
    });

});
