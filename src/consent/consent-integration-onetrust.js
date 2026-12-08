"use strict";

(function (scope) {
    const consent = scope.Breinify && scope.Breinify.UTL && scope.Breinify.UTL.consent;
    if (!consent || !consent.integrations || consent.integrations.onetrust) {
        return;
    }

    const _private = {
        defaults: {
            functional: ['C0003'],
            analytics: ['C0002'],
            personalization: ['C0003']
        },

        sdkListeners: [],
        sdkSubscriptions: new WeakMap(),
        sdkTimer: null,

        connectSdk: function () {
            let entry = null;
            try {
                const api = scope.OneTrust;
                const register = api && api.OnConsentChanged;
                if (typeof register !== 'function') {
                    return false;
                }
                const previous = this.sdkSubscriptions.get(api);
                if (previous && previous.active && previous.register === register) {
                    return true;
                }

                /*
                 * OneTrust documents no unsubscribe method. Share one callback per SDK across providers,
                 * and forward only to active observers so reconfiguration does not accumulate callbacks.
                 * https://developer.onetrust.com/onetrust/docs/javascript-api#onconsentchanged-callback
                 */
                entry = {register: register, active: true};
                this.sdkSubscriptions.set(api, entry);
                register.call(api, function () {
                    try {
                        if (entry.active && scope.OneTrust === api &&
                            _private.sdkSubscriptions.get(api) === entry) {
                            _private.publishSdk();
                        }
                    } catch (error) {
                        _private.logError('OneTrust consent callback failed.', error);
                    }
                });
                return true;
            } catch (error) {
                // a partially registered callback must become inert before registration is retried
                if (entry !== null) {
                    entry.active = false;
                }
                this.logError('OneTrust consent subscription failed.', error);
                return false;
            }
        },

        logError: function (message, error) {
            try {
                scope.console.error(message, error);
            } catch (ignored) {
                // diagnostics must not interrupt independent consent notification paths
            }
        },

        publishSdk: function () {
            this.sdkListeners.slice().forEach(function (callback) {
                if (_private.sdkListeners.indexOf(callback) !== -1) {
                    try {
                        callback();
                    } catch (error) {
                        _private.logError('OneTrust consent observer failed.', error);
                    }
                }
            });
        },

        observeSdk: function () {
            if (this.sdkListeners.length === 0) {
                return;
            } else if (this.connectSdk()) {
                this.stopSdkTimer();
            } else if (this.sdkTimer === null) {
                // keep watching late GTM loads even after an operation's consent timeout
                this.sdkTimer = scope.setTimeout(function () {
                    _private.sdkTimer = null;
                    _private.observeSdk();
                    if (_private.sdkTimer === null) {
                        _private.publishSdk();
                    }
                }, 250);
            }
        },

        stopSdkTimer: function () {
            if (this.sdkTimer !== null) {
                scope.clearTimeout(this.sdkTimer);
                this.sdkTimer = null;
            }
        },

        snapshot: function (mappings) {
            const value = scope.OnetrustActiveGroups;
            if (typeof value !== 'string') {
                return null;
            }
            const groups = value.split(',').map(function (group) { return group.trim(); }).filter(Boolean);
            const result = {};
            Object.keys(mappings).forEach(function (level) {
                result[level] = mappings[level].every(function (group) { return groups.indexOf(group) !== -1; });
            });
            return result;
        }
    };

    consent.integrations.onetrust = {
        create: function (settings) {
            const mappings = consent.utils.mappings(settings, _private.defaults);
            let observing = false;

            function stop() {
                if (observing) {
                    observing = false;
                    const index = _private.sdkListeners.indexOf(publish);
                    if (index !== -1) {
                        _private.sdkListeners.splice(index, 1);
                    }
                    if (_private.sdkListeners.length === 0) {
                        _private.stopSdkTimer();
                    }
                    ['OneTrustGroupsUpdated', 'OTConsentApplied'].forEach(function (event) {
                        try {
                            scope.removeEventListener(event, publish);
                        } catch (error) {
                            _private.logError('OneTrust consent event cleanup failed.', error);
                        }
                    });
                }
            }

            const observer = consent.utils.createObserver(stop);

            function publish() {
                if (!observing) {
                    return;
                }
                _private.observeSdk();
                let snapshot;
                try {
                    snapshot = _private.snapshot(mappings);
                } catch (error) {
                    _private.logError('OneTrust consent read failed.', error);
                    return;
                }
                observer.publish(snapshot);
                if (observer.isIdle()) {
                    stop();
                }
            }

            function observe() {
                if (!observing) {
                    /*
                     * These window events can be observed before OneTrust loads. Read its active groups
                     * again for each event and evaluation; do not replace the customer's OptanonWrapper.
                     * https://developer.onetrust.com/onetrust/docs/javascript-events-guide
                     */
                    observing = true;
                    _private.sdkListeners.push(publish);
                    ['OneTrustGroupsUpdated', 'OTConsentApplied'].forEach(function (event) {
                        try {
                            scope.addEventListener(event, publish);
                        } catch (error) {
                            _private.logError('OneTrust consent event subscription failed.', error);
                        }
                    });
                }
                _private.observeSdk();
            }

            return {
                getSettings: function () {
                    return {provider: 'onetrust', mappings: consent.utils.mappings(undefined, mappings)};
                },

                evaluate: function (callback) {
                    if (observing) {
                        _private.observeSdk();
                    }
                    const snapshot = _private.snapshot(mappings);
                    if (snapshot !== null) {
                        callback(snapshot);
                    } else {
                        observer.wait(callback);
                        observe();
                    }
                },

                onChange: function (callback) {
                    const unsubscribe = observer.subscribe(callback);
                    observe();
                    return unsubscribe;
                }
            };
        }
    };
})(window);
