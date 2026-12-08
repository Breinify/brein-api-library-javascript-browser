"use strict";

describe('Customer data sanitization', function () {
    const consent = Breinify.UTL.consent;
    const key = Breinify.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER;
    let customization;
    let previous;
    let previousUrl;

    function provide(permissions) {
        consent.configure({provider: {evaluate: function (callback) { callback(permissions); }}});
    }

    function user() {
        return {additional: {location: {latitude: 1, longitude: 1}}};
    }

    function activity(callback, supplied, tags) {
        Breinify.activityUser(supplied || user(), 'pageVisit', null, null, tags || {}, false, callback);
    }

    function cleanUrl(value) {
        return typeof value === 'string' ? value.split(/[?#]/)[0] : null;
    }

    function cleanHistory(history) {
        ['entryUrl', 'entryReferrer', 'lastUrl'].forEach(function (field) {
            history[field] = cleanUrl(history[field]);
        });
        return history;
    }

    beforeEach(function () {
        previousUrl = window.location.href;
        Breinify.setConfig({apiKey: '0000-0000-0000-0000-0000-0000-0000-0000', validate: false, handleReferrer: true});
        provide({functional: true, analytics: true, personalization: true});
        previous = Breinify.plugins._getCustomization(key);
        const name = Breinify.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN;
        if (Breinify.plugins[name]) {
            delete Breinify.plugins[name][key];
        }
        customization = {};
        Breinify.plugins._addCustomization(key, customization);
        Breinify.UTL.user.referrerDataResolved = false;
        window.sessionStorage.removeItem('x-breinify-rfr');
    });

    afterEach(function () {
        const name = Breinify.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN;
        delete Breinify.plugins[name][key];
        if (previous !== null) {
            Breinify.plugins[name][key] = previous;
        }
        window.history.replaceState({}, '', previousUrl);
        window.sessionStorage.removeItem('x-breinify-rfr');
        Breinify.UTL.user.referrerDataResolved = false;
    });

    it('preserves existing behavior when no sanitizer method is registered', function (done) {
        activity(function (data) {
            expect(data.user.additional.url).toBe(window.location.href);
            expect(data.activity.tags.pageUrl).toBe('https://example.com/?token=original');
            done();
        }, user(), {pageUrl: 'https://example.com/?token=original'});
    });

    it('receives defaults and supplied fields on the final user without mutating the caller', function (done) {
        const supplied = user();
        supplied.email = 'original@example.com';
        customization.sanitizeUser = jasmine.createSpy('sanitizeUser').and.callFake(function (value) {
            expect(value.additional.url).toBe(window.location.href);
            expect(value.additional.userAgent).toBe(navigator.userAgent);
            delete value.additional.url;
            delete value.email;
            value.additional.customerFlag = 'sanitized';
            return value;
        });
        activity(function (data) {
            expect(customization.sanitizeUser).toHaveBeenCalledTimes(1);
            expect(data.user.additional.url).toBeUndefined();
            expect(data.user.email).toBeUndefined();
            expect(data.user.additional.customerFlag).toBe('sanitized');
            expect(supplied.email).toBe('original@example.com');
            done();
        }, supplied);
    });

    [undefined, null, false, 'invalid', [], Promise.resolve({})].forEach(function (invalid, index) {
        it('rejects invalid sanitizer output ' + index + ' without restoring raw data', function (done) {
            customization.sanitizeUser = function () { return invalid; };
            activity(function (data) {
                expect(data).toBeNull();
                done();
            });
        });
    });

    it('rejects exceptions without logging the sensitive input or exception', function (done) {
        const log = spyOn(window.console, 'error');
        customization.sanitizeUser = function () { throw new Error('private token'); };
        activity(function (data) {
            expect(data).toBeNull();
            expect(log).not.toHaveBeenCalled();
            done();
        });
    });

    it('does not let a sanitizer reintroduce fields prohibited by consent', function (done) {
        provide({functional: false, analytics: false, personalization: false});
        customization.sanitizeUser = function (value) {
            value.email = 'not-permitted@example.com';
            value.additional = {url: 'https://example.com/private', identifiers: {browserId: 'persistent'}};
            return value;
        };
        Breinify.recommendationUser({}, {numRecommendations: 1}, false, function (data) {
            expect(data.user.email).toBeUndefined();
            expect(data.user.additional.url).toBeUndefined();
            expect(data.user.additional.identifiers.browserId).not.toBe('persistent');
            done();
        });
    });

    it('sanitizes the service user after merging payload overrides', function (done) {
        customization.sanitizeUser = function (value) {
            delete value.email;
            if (value.additional) {
                delete value.additional.url;
            }
            return value;
        };
        Breinify.serviceUser('test', {user: {email: 'payload@example.com', additional: {url: 'private'}}},
            user(), function (data, error) {
                expect(error).toBeNull();
                expect(data.servicePayload.user.email).toBeUndefined();
                expect(data.servicePayload.user.additional.url).toBeUndefined();
                done();
            });
    });

    it('cleans legacy history before storage and keeps navigation distance stable on the same page', function () {
        window.history.replaceState({}, '', '/item?gclid=private');
        customization.sanitizeReferrerHistory = cleanHistory;
        const legacy = {sessionId: 'session', entryUrl: 'https://example.com/start?token=private',
            entryReferrer: 'https://referrer.example/?email=private', lastUrl: window.location.href, distance: 2};
        window.sessionStorage.setItem('x-breinify-rfr', JSON.stringify(legacy));
        const first = Breinify.UTL.user.getReferrerData('session');
        const second = Breinify.UTL.user.getReferrerData('session');
        expect(first.distance).toBe(2);
        expect(second).toEqual(first);
        expect(first.entryUrl).toBe('https://example.com/start');
        expect(window.sessionStorage.getItem('x-breinify-rfr')).not.toContain('private');
        expect(Breinify.UTL.user.referrerUrl).not.toContain('gclid');
        window.history.replaceState({}, '', '/next?gclid=private');
        expect(Breinify.UTL.user.getReferrerData('session').distance).toBe(3);
    });

    it('clears existing referrer storage when the history sanitizer rejects it', function () {
        window.sessionStorage.setItem('x-breinify-rfr', 'raw-private-data');
        customization.sanitizeReferrerHistory = function () { return null; };
        expect(Breinify.UTL.user.getReferrerData('session')).toBeNull();
        expect(window.sessionStorage.getItem('x-breinify-rfr')).toBeNull();
    });

    it('uses current consent when the public user sanitizer is called without a decision', function () {
        customization.sanitizeUser = function (value) {
            delete value.email;
            return value;
        };
        expect(Breinify.UTL.user.sanitize({email: 'private@example.com', sessionId: 'keep'})).toEqual({
            sessionId: 'keep', additional: {identifiers: {}}
        });
    });

    it('cleans available history stores even when another store is blocked', function () {
        window.sessionStorage.setItem('x-breinify-rfr', 'raw-private-data');
        customization.sanitizeReferrerHistory = function () { return null; };
        const remove = Breinify.UTL.storage.removeItem;
        spyOn(Breinify.UTL.storage, 'removeItem').and.callFake(function (type, name) {
            if (type === 'local') {
                throw new Error('blocked storage');
            }
            return remove.call(Breinify.UTL.storage, type, name);
        });
        expect(Breinify.UTL.user.getReferrerData('session')).toBeNull();
        expect(window.sessionStorage.getItem('x-breinify-rfr')).toBeNull();
    });

    it('sanitizes explicit activity URLs and the user before delayed storage', function () {
        customization.sanitizeUser = function (value) {
            if (value.additional) {
                value.additional.url = cleanUrl(value.additional.url);
            }
            return value;
        };
        customization.sanitizeActivityTags = function (tags) {
            tags.pageUrl = cleanUrl(tags.pageUrl);
            return tags;
        };
        const activities = Breinify.plugins.activities;
        const id = activities.scheduleDelayedActivity({additional: {url: 'https://example.com/?token=private'}},
            'pageVisit', {pageUrl: 'https://example.com/page?email=private'}, 60000, null, 'sanitizer-test');
        try {
            expect(id).toBe('sanitizer-test');
            const stored = activities.readDelayedActivityData(id);
            expect(stored.user.additional.url).toBe('https://example.com/');
            expect(stored.tags.pageUrl).toBe('https://example.com/page');
        } finally {
            activities.removeDelayedActivityData('sanitizer-test');
        }
    });

    it('does not queue an activity rejected by its sanitizer', function () {
        customization.sanitizeActivityTags = function () { throw new Error('private'); };
        const id = Breinify.plugins.activities.scheduleDelayedActivity({}, 'pageVisit', {}, 60000, null, 'rejected');
        expect(id).toBeNull();
        expect(Breinify.plugins.activities.readDelayedActivityData('rejected')).toBeNull();
    });
});
