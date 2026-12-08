//noinspection JSUnresolvedVariable
/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
//noinspection JSUnresolvedVariable
!function (scope, dependencyScope) {
    "use strict";

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(scope, 'Breinify', true)) {
        return;
    }

    const $ = dependencyScope.jQuery;
    const AttributeCollection = dependencyScope.AttributeCollection;
    const BreinifyUser = dependencyScope.BreinifyUser;
    const BreinifyConfig = dependencyScope.BreinifyConfig;
    const BreinifyUtil = dependencyScope.BreinifyUtil;

    const ATTR_CONFIG = BreinifyConfig.ATTRIBUTES;

    /**
     * As JS does not support data types, implements an overload method. This implementation is inspired by
     * https://github.com/myfingersarebroken/aer
     */
    function Wrapper() {
        this.excludeNullType = function (type) {
            return false;
        };

        this.toString = function (pointer) {
            let output = '';

            let keys = Object.keys(pointer);
            keys.forEach(function (key) {
                output += '[' + key + '] ';
            });

            return output;
        };
    }

    //noinspection JSUnusedGlobalSymbols
    Wrapper.prototype = {
        setExcludeNullType: function (func) {
            if (typeof func === 'function') {
                this.excludeNullType = func;
            }
        },

        overload: function (o, args, context) {
            return this._$overload(o, args, context, this);
        },

        _$overload: function (pointer, args, context, wrapper) {
            let regex = /function\s+(\w+)\s*/;
            let types = [];

            // create a string to identify the structure of the signature
            let containsRegEx = false;
            for (let i = 0; i < args.length; i++) {
                let arg = args[i];

                let type;
                if (typeof arg === 'undefined' || arg === null) {
                    type = '([A-Za-z0-9_\\-]+)';
                    containsRegEx = true;
                } else {

                    let ctor = arg.constructor;
                    let name = 'Object';

                    if (typeof ctor === 'function') {
                        if (ctor.name && typeof ctor.name === 'string' && ctor.name.length > 0) {
                            // preferred: use the constructor's name directly
                            name = ctor.name;
                        } else {
                            // fallback: parse from function source, but guarded
                            try {
                                let match = regex.exec(ctor.toString());
                                if (match && match[1]) {
                                    name = match[1];
                                }
                            } catch (e) {
                                // ignore and keep 'Object'
                            }
                        }
                    } else {
                        // non-function or weird constructor – treat it as a generic Object
                        name = 'Object';
                    }

                    type = name;
                }

                types.push(type);
            }

            // check which one of the functions can be used
            let func = null;
            if (containsRegEx) {
                let typeRegEx = new RegExp('^' + types.toString() + '$', 'i');

                Object.keys(pointer).forEach(function (key) {
                    let matches = typeRegEx.exec(key);
                    if (matches != null) {
                        let exclude = false;
                        for (let i = 1; i < matches.length; i++) {
                            if (wrapper.excludeNullType(matches[i])) {
                                exclude = true;
                                break;
                            }
                        }

                        if (exclude) {
                            // nothing to do
                        } else if (func === null) {
                            func = pointer[key];
                        } else {
                            throw new SyntaxError('Multiple signatures for  (' + types.toString() + ') found in: ' + JSON.stringify(pointer));
                        }
                    }
                });
            } else {
                func = pointer[types.toString()];
            }
            if (typeof func !== 'function') {
                throw new SyntaxError('Invalid signature (' + types.toString() + ') found, use one of: ' + JSON.stringify(pointer));
            }

            return func.apply(context, args);
        }
    };

    const overload = new Wrapper();

    /*
     * The internally used configuration used for all calls.
     */
    let _config = null;

    const _privates = {
        ready: false,

        storeAdditionalData: function (data) {
            let additionalData;
            if (!$.isPlainObject(data)) {
                return;
            } else if ($.isArray(data.results)) {
                additionalData = [];
                for (let i = 0; i < data.results.length; i++) {
                    let result = data.results[i];
                    if ($.isPlainObject(result.additionalData)) {
                        additionalData.push(result.additionalData);
                    }
                }
            } else if ($.isPlainObject(data.additionalData)) {
                additionalData = [data.additionalData];
            } else {
                return;
            }

            // iterate over the additionalData instances and collect the split-test information
            let splitTestData = Breinify.UTL.user.getSplitTestData(false);
            if (!$.isPlainObject(splitTestData)) {
                splitTestData = {};
            }

            // add the new split-test information
            for (let k = 0; k < additionalData.length; k++) {
                let ad = additionalData[k];
                if (!$.isPlainObject(ad) || !$.isPlainObject(ad.splitTestData) ||
                    Breinify.UTL.isEmpty(ad.splitTestData.groupDecision) ||
                    Breinify.UTL.isEmpty(ad.splitTestData.testName)) {
                    continue;
                } else if (!$.isPlainObject(ad.splitTestData)) {
                    continue;
                }

                splitTestData[ad.splitTestData.testName] = $.extend({}, ad.splitTestData, {
                    'lastUpdated': new Date().getTime()
                });
            }

            /*
             * Store the updated information and set it, it can only be modified here -
             * must be initialized we called `getSplitTestData` previously.
             */
            Breinify.UTL.user.updateSplitTestData(splitTestData);
        },

        handleRecommendationResponse: function (meta, data, errorText, callback) {

            // we check for split-tests and store the results in the localStorage
            try {
                this.storeAdditionalData(data);
            } catch (e) {
                // ignore the exception, we still want to handle the response
            }

            /*
             * We also check if the recommendation plugin is loaded, for legacy purposes
             * to send rendered activities for system not yet using the plugin.
             */
            if (meta.isRecommendationPlugin !== false || Breinify.plugins._isAdded('recommendations') !== true) {
                // nothing to do, we have a recommendation call from the plugin (or no plugin available)
            }
            // handle error now, we have a plugin but no call from the plugin
            else if (typeof errorText === 'string') {
                const mappedError = Breinify.plugins.recommendations._mapError(data, errorText);
                Breinify.plugins.recommendations._handleRender(mappedError, {}, null);
            }
            /*
             * There is a plugin available (Breinify.plugins._isAdded('recommendations') === true),
             * and we fired outside the plugin (meta.isRecommendationPlugin === false).
             */
            else {
                const recResults = $.isPlainObject(data) && $.isArray(data.results) ? data.results : [];

                let payload;
                if (!$.isPlainObject(meta.payload)) {
                    payload = [];
                } else if ($.isPlainObject(meta.payload.recommendation)) {
                    payload = [meta.payload.recommendation];
                } else if ($.isArray(meta.payload.recommendations)) {
                    payload = meta.payload.recommendations;
                } else {
                    payload = [];
                }

                const mappedResults = Breinify.plugins.recommendations._mapResults(payload, recResults);
                Object.keys(mappedResults).forEach(key => {
                    Breinify.plugins.recommendations._handleRender(mappedResults[key], {}, null);
                });
            }

            callback(data, errorText);
        },

        determineConsentFeature: function (url, data) {
            const features = BreinifyUtil.consent.features;
            if (data.activity) {
                return features.ACTIVITIES;
            } else if (data.service || data.jobId) {
                return features.MODIFY_CONTENT;
            } else if (url === _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.TEMPORAL_DATA_ENDPOINT)) {
                return features.TEMPORAL_DATA;
            } else {
                return features.RECOMMENDATIONS;
            }
        },

        ajax: function (url, data, success, error) {
            const consent = BreinifyUtil.consent;
            if (data === null) {
                if ($.isFunction(error)) {
                    error(null, 'Consent denied or request could not be created.');
                }
                return;
            }

            const feature = this.determineConsentFeature(url, data);
            const send = function (decision) {
                if (decision !== null && !decision.granted) {
                    if ($.isFunction(error)) {
                        error(consent.createDeniedError(feature), 'Consent denied for ' + feature + '.');
                    }
                    return;
                }
                let request = consent.filterPayload(data, decision);
                if ($.isPlainObject(data.user)) {
                    request.user = consent.filterUser(data.user, decision);
                    request.user = BreinifyUtil.user.sanitize(request.user, decision);
                    if (request.user === null) {
                        if ($.isFunction(error)) {
                            error(null, 'User data sanitizer rejected the request.');
                        }
                        return;
                    }
                }
                if ($.isPlainObject(request.activity)) {
                    request.activity = $.extend({}, request.activity, {
                        tags: BreinifyUtil.dataSanitizer.sanitizeActivityTags(request.activity.tags, decision)
                    });
                    if (request.activity.tags === null) {
                        if ($.isFunction(error)) {
                            error(null, 'Activity data sanitizer rejected the request.');
                        }
                        return;
                    }
                }
                if (decision !== null && request.service) {
                    request.checksum = _privates.createServiceChecksum(request.apiKey, request.service, request.payload);
                }
                _privates.sendAjax(url, request, success, error);
            };
            send(consent.getDecision(feature));
        },

        sendAjax: function (url, data, success, error) {
            $.ajax({

                // set some general stuff regarding communication
                'url': url,
                'type': 'POST',
                'crossDomain': true,

                // send also the credentials
                'xhrFields': {
                    'withCredentials': _config.get(ATTR_CONFIG.AJAX_WITH_CREDENTIALS)
                },

                // set the data
                'dataType': 'json',
                'contentType': 'application/json; charset=utf-8',
                'data': JSON.stringify(data),

                // let's hope it worked
                'success': function (data) {
                    if ($.isFunction(success)) {
                        success(data);
                    }
                },

                // let's ignore any error
                'error': function (jqXHR, text, exception) {
                    if ($.isFunction(error)) {
                        const data = {
                            httpStatus: jqXHR.status || null,
                            statusText: jqXHR.statusText || null,
                            textStatus: text || null,
                            errorThrown: exception || null,
                            responseText: jqXHR.responseText || null,
                            url: jqXHR.responseURL || null,
                            readyState: jqXHR.readyState || null,
                            timestamp: Date.now(),

                            isNetworkError: jqXHR.status === 0,
                            isServerError: jqXHR.status >= 500,
                            isClientError: jqXHR.status >= 400 && jqXHR.status < 500
                        };

                        error(data, text + ' (' + exception + ')');
                    }
                },

                'timeout': _config.get(ATTR_CONFIG.AJAX_TIMEOUT)
            });
        },

        determineSignature: function (message, secret) {

            //noinspection JSUnresolvedFunction
            return CryptoJS.HmacSHA256(message, secret).toString(CryptoJS.enc.Base64);
        },

        generateActivityMessage: function (amount, unixTimestamp, type) {
            return type + unixTimestamp + amount;
        },

        generateRecommendationMessage: function (recommendation, unixTimestamp) {
            return '' + unixTimestamp;
        },

        generateTemporalDataMessage: function (unixTimestamp, localDateTime, timezone) {
            let paraLocalDateTime = typeof localDateTime === 'undefined' || localDateTime === null ? "" : localDateTime;
            let paraTimezone = typeof timezone === 'undefined' || timezone === null ? "" : timezone;

            return unixTimestamp + "-" + paraLocalDateTime + "-" + paraTimezone;
        },

        shortHash: function (input, maxLength) {
            const hash = CryptoJS.SHA256(input).toString(CryptoJS.enc.Base64)
                .replace(/\+/g, '-')
                .replace(/\//g, '_')
                .replace(/=+$/g, '');
            return hash.substring(0, maxLength);
        },

        normalizeServicePayload: function (payload) {
            const normalizedPayload = {};
            $.each(payload, function (key, value) {
                if (value !== null && typeof value !== 'undefined') {
                    normalizedPayload[key] = value;
                }
            });

            return normalizedPayload;
        },

        createServiceChecksum: function (apiKey, serviceName, payload) {
            const prefix = Math.floor(Math.random() * 1000000000).toString();
            const normalizedPayload = this.normalizeServicePayload(payload);
            const payloadKeys = Object.keys(normalizedPayload).sort().join('|');
            const input = [prefix, serviceName, apiKey, payloadKeys].join('|');

            return prefix + '|' + this.shortHash(input, 32);
        },

        createServiceJobState: function (payload) {
            return {
                status: typeof payload.status === 'string' ? payload.status : null,
                jobId: typeof payload.jobId === 'string' ? payload.jobId : null,
                serviceUrl: typeof payload.serviceUrl === 'string' ? payload.serviceUrl : null,
                backOffInMs: $.isNumeric(payload.backOffInMs) ? Number(payload.backOffInMs) : null,
                progress: $.isArray(payload.progress) ? payload.progress : [],
                additionalData: $.isPlainObject(payload.additionalData) ? payload.additionalData : {}
            };
        },

        createServiceProgress: function (payload) {
            return {
                progress: $.isArray(payload.progress) ? payload.progress : [],
                additionalData: $.isPlainObject(payload.additionalData) ? payload.additionalData : {}
            };
        },

        determineServicePollUrl: function (progress) {
            if ($.isPlainObject(progress) && typeof progress.serviceUrl === 'string' && progress.serviceUrl.trim() !== '') {
                return progress.serviceUrl;
            }

            return _config.get(ATTR_CONFIG.SERVICE_URL);
        },

        createServiceClientError: function (message, details) {
            const error = new Error(message);
            if ($.isPlainObject(details)) {
                // jQuery mutates the target object in place, so the returned reference can be ignored here.
                // We use the Error instance as the target to attach structured debugging details onto it.
                $.extend(true, error, details);
            }

            return error;
        },

        createServiceApiError: function (response) {
            if ($.isPlainObject(response)) {
                const error = $.extend(true, {}, response);
                if (typeof error.message !== 'string' && typeof error.payload === 'string') {
                    error.message = error.payload;
                }
                return error;
            } else {
                return this.createServiceClientError('Unexpected service error response.');
            }
        },

        handleServiceResponse: function (url, requestData, servicePayload, callback, response, initialConsent) {
            if (!$.isPlainObject(response)) {
                callback(this.createServiceClientError('Unexpected service response.', {
                    response: response
                }), null, null);
                return;
            } else if (typeof response.responseCode !== 'number') {
                callback(this.createServiceClientError('Service response is missing a valid responseCode.', {
                    response: response
                }), null, null);
                return;
            } else if (response.responseCode !== 200) {
                callback(this.createServiceApiError(response), null, null);
                return;
            } else if (!$.isPlainObject(response.payload)) {
                callback(this.createServiceClientError('Service response is missing a payload.', {
                    response: response
                }), null, null);
                return;
            }

            const payload = response.payload;
            const status = typeof payload.status === 'string' ? payload.status.toUpperCase() : null;
            if (status === 'RUNNING') {
                const jobState = this.createServiceJobState(payload);
                if (BreinifyUtil.isEmpty(jobState.jobId)) {
                    callback(this.createServiceClientError('Service response indicated a running job without a jobId.', {
                        response: response
                    }), null, null);
                    return;
                }

                callback(null, this.createServiceProgress(payload), null);

                const nextRequest = {
                    apiKey: requestData.apiKey,
                    jobId: jobState.jobId,
                    payload: servicePayload
                };
                const backOffInMs = jobState.backOffInMs === null ? 250 : Math.max(0, jobState.backOffInMs);

                setTimeout(function () {
                    _privates.sendServiceRequest(
                        _privates.determineServicePollUrl(jobState) + _config.get(ATTR_CONFIG.SERVICE_ENDPOINT),
                        nextRequest,
                        servicePayload,
                        callback,
                        initialConsent
                    );
                }, backOffInMs);
            } else if (status === 'SUCCEEDED') {
                callback(null, null, payload.response);
            } else if (status === 'FAILED') {
                if (typeof payload.response !== 'undefined') {
                    callback(payload.response, null, null);
                } else {
                    callback(this.createServiceClientError('Service request failed without an error payload.', {
                        response: response
                    }), null, null);
                }
            } else if (typeof payload.response !== 'undefined') {
                callback(null, null, payload.response);
            } else {
                callback(this.createServiceClientError('Unexpected service status received.', {
                    response: response
                }), null, null);
            }
        },

        sendServiceRequest: function (url, requestData, servicePayload, callback, initialConsent) {
            const decision = BreinifyUtil.consent.getDecision('modifyContent');
            initialConsent = typeof initialConsent === 'undefined' ? decision : initialConsent;
            const isRestricted = function () {
                const current = BreinifyUtil.consent.getDecision('modifyContent');
                if (current === null) {
                    return false;
                }
                const previous = initialConsent === null ? {identifiers: true, profile: true} : initialConsent.userData;
                return !current.granted || previous.identifiers && !current.userData.identifiers ||
                    previous.profile && !current.userData.profile;
            };
            if (isRestricted()) {
                callback(BreinifyUtil.consent.createDeniedError('modifyContent'), null, null);
                return;
            }
            this.ajax(url, requestData, function (response) {
                if (isRestricted()) {
                    callback(BreinifyUtil.consent.createDeniedError('modifyContent'), null, null);
                    return;
                }
                _privates.handleServiceResponse(url, requestData, servicePayload, callback, response, initialConsent);
            }, function (errorData, errorText) {
                const error = $.isPlainObject(errorData) ? errorData : {};
                error.message = typeof errorText === 'string' && errorText.trim() !== '' ? errorText : 'Service request failed.';

                callback(error, null, null);
            });
        },

        handleUtmParameters: function () {

            // check if we have a plugin defined
            let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_UTM_MAPPER);
            if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
                mapper = mapper.map;
            }
            // use the configured one
            else {
                mapper = _config.get(ATTR_CONFIG.UTM_MAPPER);
            }

            // make sure we have a mapper
            if (!$.isFunction(mapper)) {
                return;
            }

            // see https://en.wikipedia.org/wiki/UTM_parameters
            let params = BreinifyUtil.loc.params();

            let utmSource = Breinify.UTL.isEmpty(params['utm_source']) ? null : params['utm_source'];
            let utmMedium = Breinify.UTL.isEmpty(params['utm_medium']) ? null : params['utm_medium'];
            let utmCampaign = Breinify.UTL.isEmpty(params['utm_campaign']) ? null : params['utm_campaign'];
            let utmTerm = Breinify.UTL.isEmpty(params['utm_term']) ? null : params['utm_term'];
            let utmContent = Breinify.UTL.isEmpty(params['utm_content']) ? null : params['utm_content'];

            // check if we even have parameters, otherwise return
            if (Breinify.UTL.isEmpty(utmSource) && Breinify.UTL.isEmpty(utmMedium) && Breinify.UTL.isEmpty(utmCampaign) &&
                Breinify.UTL.isEmpty(utmTerm) && Breinify.UTL.isEmpty(utmContent)) {
                return;
            }

            // create the data
            let result = mapper({
                'utmSource': utmSource,
                'utmMedium': utmMedium,
                'utmCampaign': utmCampaign,
                'utmTerm': utmTerm,
                'utmContent': utmContent
            }, Breinify.UTL.user.create());

            // make sure we have a result and send the activity
            if ($.isPlainObject(result) && $.isPlainObject(result.user) && $.isPlainObject(result.utmData)) {
                Breinify.activity(result.user, 'utmData', null, null, result.utmData);
            }
        },

        handleGetParameters: function () {
            let knownParams = {
                'brec': {
                    'activity': {
                        'type': 'clickedRecommendation'
                    }
                },
                'btrk': {
                    'activity': {
                        'type': 'clickedTracking'
                    }
                }
            };

            let params = BreinifyUtil.loc.params();

            // check for known types
            for (let knownParam in knownParams) {

                // skip if there are no own properties
                if (!knownParams.hasOwnProperty(knownParam)) {
                    continue;
                }
                // check if the parameter is set
                else if (!params.hasOwnProperty(knownParam)) {
                    continue;
                }

                // handle the parameter
                _privates.handleGetParameter(knownParam, params[knownParam], knownParams[knownParam]);
            }
        },

        handleGetParameter: function (name, value, overrides) {

            // parse it and make sure it was parseable
            let parsedValue = BreinifyUtil.loc.parseGetParameter(name, value);
            if (parsedValue === null) {
                return;
            }

            // check if we have a plugin defined
            let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_PARAMETER_MAPPER);
            if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
                mapper = mapper.map;
            }
            // use the configured one
            else {
                mapper = _config.get(ATTR_CONFIG.PARAMETERS_MAPPER);
            }

            // define a default mapper (if there isn't one yet)
            if (!$.isFunction(mapper)) {
                mapper = function (data) {
                    return data;
                };
            }

            let combinedValue = mapper($.extend(true, {
                'user': Breinify.UTL.user.create(),
                'activity': {
                    'category': null,
                    'description': null,
                    'tags': {}
                }
            }, parsedValue, overrides));

            // calculate a hash as unique identifier
            let hashId = BreinifyUtil.md5(combinedValue.type + '|' + JSON.stringify(combinedValue.tags));

            // ensure initialization of the storage to keep information about the handling of this activity
            BreinifyUtil.storage.init({});

            // check if the handling already happened to avoid duplicate handling
            let handledData = BreinifyUtil.storage.get('gp-data');
            if ($.isPlainObject(handledData) &&
                $.isPlainObject(handledData[hashId]) &&
                handledData[hashId].handled === true) {
                return;
            } else {
                const addedData = {};
                addedData[hashId] = true;
                handledData = $.extend(true, handledData, addedData);
            }

            BreinifyUtil.storage.update('gp-data', 60, handledData);

            let user = combinedValue.user;
            let activity = combinedValue.activity;
            Breinify.activity(user, activity.type, activity.category, activity.description, activity.tags);
        },

        createUser: function (user, onSuccess, feature) {
            BreinifyUtil.consent.evaluateOperation(feature, function (decision) {
                if (decision !== null && !decision.granted) {
                    onSuccess(null);
                    return;
                }
                new BreinifyUser(BreinifyUtil.user.create(user, decision), function (createdUser) {
                    const current = BreinifyUtil.consent.getDecision(feature);
                    if (current !== null && !current.granted) {
                        onSuccess(null);
                    } else {
                        const filtered = BreinifyUtil.consent.filterUser(createdUser.all(), current);
                        const sanitized = BreinifyUtil.user.sanitize(filtered, current);
                        createdUser._user = sanitized;
                        onSuccess(sanitized === null ? null : createdUser);
                    }
                }, decision);
            });
        },

        triggerEvent: function (eventName, data, origin) {

            // trigger the Breinify ready event on both jQuery instances
            $(document).trigger(eventName, data);
            if (typeof window.$ === 'function' && typeof window.$.fn === 'function' && $ !== window.$) {
                window.$(document).trigger(eventName, data);
            }

            // Trigger a native DOM event.
            if (typeof window.CustomEvent === 'function') {
                const nativeEventName = typeof origin === 'string'
                    ? 'breinify:' + origin + ':' + eventName
                    : 'breinify:' + eventName;

                document.dispatchEvent(new CustomEvent(nativeEventName, {
                    detail: data,
                    bubbles: false,
                    cancelable: false
                }));
            }
        },

        markReady: function () {
            if (this.isReady()) {
                return;
            }

            this.ready = true;
            this.triggerEvent('breinifyReady');
        },

        isReady: function () {
            return this.ready;
        }
    };

    /**
     * The one and only instance of the library.
     */
    const Breinify = {
        version: '{{PROJECT.VERSION}}',
        jQueryVersion: $.fn.jquery
    };

    Breinify.BreinifyConfig = BreinifyConfig;
    Breinify.BreinifyUser = BreinifyUser;
    Breinify.AttributeCollection = AttributeCollection;

    /**
     * Modify the configuration to the specified configuration.
     *
     * @param c the new configuration to be used, can be a plain object,
     * an instance of BreinifyConfig, or null
     */
    Breinify.setConfig = function (c) {

        //noinspection JSUnresolvedFunction
        _config = new BreinifyConfig(c);

        // trigger the Breinify ready event on both jQuery instances
        _privates.markReady();

        // if the parameters should be handled it's done directly after the configuration is set
        if (_config.get(ATTR_CONFIG.HANDLE_PARAMETERS) === true) {
            _privates.handleGetParameters();
        }

        // check if UTM should be handled
        if (_config.get(ATTR_CONFIG.HANDLE_UTM) === true) {
            _privates.handleUtmParameters();
        }

        // initialize util
        BreinifyUtil._init();
    };

    /**
     * Gets the current configuration.
     *
     * @returns {BreinifyConfig} the current configuration
     */
    Breinify.config = function () {

        if (_config === null) {
            //noinspection JSUnresolvedFunction
            _config = new BreinifyConfig();
        }

        return _config.all();
    };

    Breinify.onReady = function (cb) {
        if (_privates.isReady()) {
            setTimeout(function () {
                cb()
            }, 0);
        } else {
            $(document).on('breinifyReady', cb);
        }
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends a recommendation request to the Breinify server.
     *
     * @param user {object} the user-information
     * @param nrOfRecommendations {number|null} the amount of recommendations to get
     * @param category {string|null} contains an optional category for the recommendation
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} unction to be executed after triggering the recommendation request
     */
    Breinify.recommendation = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.RECOMMENDATION_ENDPOINT);

        const wrapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_RECOMMENDATION_REQUEST_WRAPPER);
        const preFunction = $.isPlainObject(wrapper) && $.isFunction(wrapper.pre) ? wrapper.pre : null;
        const postFunction = $.isPlainObject(wrapper) && $.isFunction(wrapper.post) ? wrapper.post : null;

        const recHandler = function (url, data, callback) {
            const meta = {
                payload: data,
                isRecommendationPlugin: false
            };

            // add some infos to the meta instance
            if ($.isPlainObject(data)) {
                // Case 1: recommendation is a single object
                if ($.isPlainObject(data.recommendation)) {
                    meta.isRecommendationPlugin = data.recommendation.recommendationPlugin === true;
                }
                // Case 2: recommendations is an array
                if (meta.isRecommendationPlugin === false && $.isArray(data.recommendations)) {
                    meta.isRecommendationPlugin = data.recommendations.some(rec => rec && rec.recommendationPlugin === true);
                }
            }

            // we utilize an internal callback to do some internal data-handling with the response
            let internalCallback = function (data, errorText) {
                if (postFunction === null) {
                    _privates.handleRecommendationResponse(meta, data, errorText, callback);
                } else {
                    postFunction(data, errorText, function (execute) {
                        if (execute !== false) {
                            _privates.handleRecommendationResponse(meta, data, errorText, callback);
                        }
                    });
                }
            };

            _privates.ajax(url, data, internalCallback, internalCallback);
        };

        overload.overload({
            'Object,Function': function (user, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': 3
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,Function': function (user, nrOfRecommendations, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,String,Function': function (user, nrOfRecommendations, category, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations,
                    'recommendationCategories': [category]
                }, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,Boolean,Function': function (user, nrOfRecommendations, sign, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations
                }, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Number,String,Boolean,Function': function (user, nrOfRecommendations, category, sign, callback) {
                Breinify.recommendationUser(user, {
                    'numRecommendations': nrOfRecommendations,
                    'recommendationCategories': [category]
                }, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Object,Function': function (user, recommendation, callback) {
                Breinify.recommendationUser(user, recommendation, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Array,Function': function (user, recommendation, callback) {
                Breinify.recommendationUser(user, recommendation, false, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Object,Boolean,Function': function (user, recommendation, sign, callback) {
                Breinify.recommendationUser(user, recommendation, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            },
            'Object,Array,Boolean,Function': function (user, recommendation, sign, callback) {
                Breinify.recommendationUser(user, recommendation, sign, function (data) {
                    recHandler(url, data, callback);
                }, preFunction);
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param recommendation the instance of the recommendations settings
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     * @param preFunction {function} a function that is executed before any user and on-ready is resolved, if this method does not return {@code true} the execution is stopped
     */
    Breinify.recommendationUser = function (user, recommendation, sign, onReady, preFunction) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        const onSuccess = function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            sign = typeof sign === 'boolean' ? sign : false;

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const message = _privates.generateRecommendationMessage(recommendation, unixTimestamp);
                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            const data = {
                'user': user.all(),
                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isArray(recommendation)) {
                data.recommendations = recommendation;
            } else {
                data.recommendation = recommendation;
            }

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        };

        if ($.isFunction(preFunction)) {
            preFunction(function (execute) {
                if (execute !== false) {
                    // get the user information if the execution should happen
                    _privates.createUser(user, onSuccess, 'recommendations');
                }
            });
        } else {
            // get the user information
            _privates.createUser(user, onSuccess, 'recommendations');
        }
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends an activity to the Breinify server.
     *
     * @param user {object} the user-information
     * @param type {string|null} the type of activity
     * @param category {string|null} the category (can be null or undefined)
     * @param description {string|null} the description for the activity
     * @param tags {object} added the change to pass in tags
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after triggering the activity
     */
    Breinify.activity = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.ACTIVITY_ENDPOINT);

        overload.overload({
            'Object,String': function (user, type) {
                Breinify.activityUser(user, type, null, null, null, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,Object': function (user, type, tags) {
                Breinify.activityUser(user, type, null, null, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,Object': function (user, type, description, tags) {
                Breinify.activityUser(user, type, null, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,String,Object': function (user, type, category, description, tags) {
                Breinify.activityUser(user, type, category, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data);
                });
            },
            'Object,String,String,String,Object,Function': function (user, type, category, description, tags, callback) {
                Breinify.activityUser(user, type, category, description, tags, null, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,String,String,String,Object,Boolean,Function': function (user, type, category, description, tags, sign, callback) {
                Breinify.activityUser(user, type, category, description, tags, sign, function (data) {
                    if (data !== null) {
                        _privates.triggerEvent('breinifyActivity[' + type + ']', [data]);
                    }
                    _privates.ajax(url, data, callback, callback);
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param type {string|null} the type of activity
     * @param category {string|null} the category (can be null or undefined)
     * @param description {string|null} the description for the activity
     * @param tags {object} added the change to pass in tags
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     */
    Breinify.activityUser = function (user, type, category, description, tags, sign, onReady) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        // get the user information
        _privates.createUser(user, function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            type = typeof type === 'undefined' || type === null ? null : type;
            category = typeof category === 'undefined' || category === null ? _config.get(ATTR_CONFIG.CATEGORY) : category;
            description = typeof description === 'undefined' || description === null ? null : description;
            tags = BreinifyUtil.ensureSimpleObject(tags);
            const decision = BreinifyUtil.consent.getDecision('activities');
            tags = BreinifyUtil.dataSanitizer.sanitizeActivityTags(tags, decision);
            if (tags === null) {
                _onReady(null);
                return;
            }
            sign = typeof sign === 'boolean' ? sign : (sign === null ? !BreinifyUtil.isEmpty(_config.get(ATTR_CONFIG.SECRET)) : false);

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const message = _privates.generateActivityMessage(1, unixTimestamp, type);
                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            let data = {
                'user': user.all(),

                'activity': {
                    'type': type,
                    'category': category,
                    'description': description,
                    'tags': tags
                },

                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        }, 'activities');
    };

    //noinspection JSCommentMatchesSignature,JSValidateJSDoc
    /**
     * Sends an temporalData request to the Breinify backend.
     *
     * @param user {object} the user-information
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after triggering the temporalData request
     */
    Breinify.temporalData = function () {
        const url = _config.get(ATTR_CONFIG.URL) + _config.get(ATTR_CONFIG.TEMPORAL_DATA_ENDPOINT);

        overload.overload({
            'Function': function (callback) {
                Breinify.temporalDataUser({}, false, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Boolean,Function': function (sign, callback) {
                Breinify.temporalDataUser({}, sign, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,Function': function (user, callback) {
                Breinify.temporalDataUser(user, false, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            },
            'Object,Boolean,Function': function (user, sign, callback) {
                Breinify.temporalDataUser(user, sign, function (data) {
                    _privates.ajax(url, data, callback, callback);
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a user instance and executes the specified method.
     *
     * @param user {object} the user-information
     * @param sign {boolean|null} true if a signature should be added (needs the secret to be configured - not recommended in open systems), otherwise false (can be null or undefined)
     * @param onReady {function|null} function to be executed after successful user creation
     */
    Breinify.temporalDataUser = function (user, sign, onReady) {

        const _onReady = function (user) {
            if ($.isFunction(onReady)) {
                onReady(user);
            }
        };

        // get the user information
        _privates.createUser(user, function (user) {

            if (user === null || !user.validate()) {
                _onReady(null);
                return;
            }

            // get some default values for the passed parameters - if not set
            sign = typeof sign === 'boolean' ? sign : false;

            // get the other values needed
            const unixTimestamp = BreinifyUtil.unixTimestamp();
            let signature = null;
            if (sign) {

                // might be a different secret
                const secret = _config.get(ATTR_CONFIG.SECRET);
                if (typeof secret === 'string') {
                    const localDateTime = user.read('localDateTime');
                    const timezone = user.read('timezone');
                    const message = _privates.generateTemporalDataMessage(unixTimestamp, localDateTime, timezone);

                    signature = _privates.determineSignature(message, _config.get(ATTR_CONFIG.SECRET))
                } else {
                    _onReady(null);
                    return;
                }
            }

            // create the data set
            const data = {
                'user': user.all(),
                'apiKey': _config.get(ATTR_CONFIG.API_KEY),
                'signature': signature,
                'unixTimestamp': unixTimestamp
            };

            if ($.isFunction(onReady)) {
                _onReady(data);
            }
        }, 'temporalData');
    };

    /**
     * Sends a service request to the Breinify service gateway.
     *
     * <p>The service token is passed as the first argument. The payload object is forwarded to the gateway under the
     * inner {@code payload} field. The callback receives {@code (error, progress, result)}.</p>
     */
    Breinify.service = function () {
        const url = _config.get(ATTR_CONFIG.SERVICE_URL) + _config.get(ATTR_CONFIG.SERVICE_ENDPOINT);

        overload.overload({
            'String,Object,Function': function (service, payload, callback) {
                Breinify.serviceUser(service, payload, {}, function (data, error) {
                    if (error != null) {
                        callback(error, null, null);
                    } else {
                        _privates.sendServiceRequest(url, data.requestData, data.servicePayload, callback);
                    }
                });
            },
            'String,Object,Object,Function': function (service, payload, user, callback) {
                Breinify.serviceUser(service, payload, user, function (data, error) {
                    if (error != null) {
                        callback(error, null, null);
                    } else {
                        _privates.sendServiceRequest(url, data.requestData, data.servicePayload, callback);
                    }
                });
            }
        }, arguments, this);
    };

    /**
     * Creates a validated service gateway request and enriches the inner payload with the resolved Breinify user.
     *
     * <p>The final service user is merged in the following precedence:
     * {@code createdUser -> passedUser -> payload.user}.</p>
     */
    Breinify.serviceUser = function (service, payload, user, onReady) {

        const _onReady = function (data, error) {
            if ($.isFunction(onReady)) {
                onReady(data, error);
            }
        };

        const serviceName = typeof service === 'string' ? service.trim() : '';
        if (serviceName === '') {
            _onReady(null, _privates.createServiceClientError('The service must be a non-empty string.'));
            return;
        }

        if (!$.isPlainObject(payload)) {
            _onReady(null, _privates.createServiceClientError('The payload must be a plain object.'));
            return;
        }

        const requestPayload = $.extend(true, {}, payload);
        const passedUser = $.isPlainObject(user) ? user : {};
        _privates.createUser(passedUser, function (createdUser) {

            if (createdUser === null || !createdUser.validate()) {
                _onReady(null, _privates.createServiceClientError('Failed to create a valid user for the service request.'));
                return;
            }

            const createdUserData = createdUser.all();
            const payloadUser = $.isPlainObject(requestPayload.user) ? requestPayload.user : {};
            const decision = BreinifyUtil.consent.getDecision('modifyContent');
            requestPayload.user = BreinifyUtil.consent.filterUser(
                $.extend(true, {}, createdUserData, passedUser, payloadUser), decision);
            requestPayload.user = BreinifyUtil.user.sanitize(requestPayload.user, decision);
            if (requestPayload.user === null) {
                _onReady(null, _privates.createServiceClientError('User data sanitizer rejected the service request.'));
                return;
            }

            const apiKey = _config.get(ATTR_CONFIG.API_KEY);
            _onReady({
                servicePayload: requestPayload,
                requestData: {
                    apiKey: apiKey,
                    service: serviceName,
                    payload: requestPayload,
                    checksum: _privates.createServiceChecksum(apiKey, serviceName, requestPayload)
                }
            }, null);
        }, 'modifyContent');
    };

    /*
     * Maps a caught error's first eligible stack frame to source coordinates and submits it to handleError.
     * Use when the caller already classifies execution failures and owns its reporting budget.
     * Returns false when no eligible source exists, the configured mapper declines, or reporting fails.
     * Use reportExecutionError when page-wide deduplication and operational-error filtering are needed.
     */
    Breinify.handleCaughtError = function (error, context) {
        // without a stack we cannot supply genuine source coordinates to the existing error mapper
        if (!error || typeof error.stack !== 'string') return false;

        /*
         * Accept only HTTPS sources on a single Breinify subdomain, including customer and cdns-script hosts.
         * The anchored host and trailing slash reject lookalikes such as breinify.com.example.org.
         * Local files, customer-hosted SDK copies, and unrelated hosts deliberately fall back to the caller's log.
         * A matching frame identifies our execution path; it does not prove the original bug is in our code.
         */
        const sourcePattern = /^https:\/\/[a-z0-9-]+\.breinify\.com\//i;
        const frames = error.stack.split('\n');
        for (let i = 0; i < frames.length; i++) {
            // extract URL:line:column from Chrome-style "at ..." or Firefox-style "function@..." frames
            const frame = frames[i].match(/(https?:\/\/[^\s()]+):(\d+):(\d+)/);

            // skip frames without usable coordinates or outside the allowed Breinify sources
            if (!frame || !sourcePattern.test(frame[1])) continue;
            try {
                /*
                 * Adapt the first eligible frame to the ErrorEvent shape expected by handleError.
                 * Keep the original error/stack and honor the configured mapper's filtering or sampling.
                 * Return immediately even if the mapper declines: at most one activity attempt per call.
                 */
                return Breinify.handleError({
                    message: typeof error.message === 'string' ? error.message : String(error),
                    error: error,
                    filename: frame[1],
                    lineno: Number(frame[2]),
                    colno: Number(frame[3])
                }, sourcePattern, {caught: true}, context);
            } catch (reportingError) {
                // telemetry must not interrupt the error handler or recursively report its own failure
                return false;
            }
        }

        // no attributable source was found; the caller may retain its normal console fallback
        return false;
    };

    const executionReports = {page: null, errors: new WeakSet(), keys: new Set()};

    /*
     * Reports unexpected errors caught while executing application code, callbacks, or snippets.
     * Filters operational failures, retains supported context fields, and limits reporting to 20 distinct
     * attempts per page URL. Repeated catches of the same error object share one attempt.
     * Returns false when an error is filtered, already reported, over budget, or cannot be submitted.
     * Callers must still distinguish execution defects from expected service or validation failures.
     */
    Breinify.reportExecutionError = function (error, context) {
        try {
            // accept real JS errors (including another realm), not rejected response objects or DOMExceptions
            if (Object.prototype.toString.call(error) !== '[object Error]') {
                return false;
            }

            // these explicit operational signals remain diagnostics, not script defects
            if (['AbortError', 'TimeoutError', 'NetworkError', 'SecurityError', 'QuotaExceededError'].includes(error.name) ||
                error.isNetworkError === true || typeof error.httpStatus === 'number' ||
                typeof error.textStatus === 'string' || error.breinifyErrorCategory === 'configuration') {
                return false;
            }

            const tags = {};
            ['plugin', 'phase', 'webExperienceId', 'campaignWebExId', 'module', 'snippetId'].forEach(function (key) {
                if (typeof context?.[key] === 'string') tags[key] = context[key];
            });

            const contextKey = JSON.stringify(tags);
            const reserved = BreinifyUtil.internal.errors.reserveReport(
                executionReports, window.location.href, error, contextKey);
            if (!reserved) return false;

            // consume the attempt even when source attribution or the configured mapper declines reporting
            return Breinify.handleCaughtError(error, tags);
        } catch (reportingError) {
            // telemetry must not change fallback behavior, subscriber delivery, or promise settlement
            return false;
        }
    };

    Breinify.handleError = function (e, scriptSourceRegEx, scriptSettings, context) {

        let mapper = Breinify.plugins._getCustomization(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_ERROR_TAGS_MAPPER);
        if ($.isPlainObject(mapper) && $.isFunction(mapper.map)) {
            mapper = mapper.map;
        } else if (_config === null) {
            return false;
        } else {
            mapper = _config.get(ATTR_CONFIG.ERROR_TAGS_MAPPER);
        }

        if (!$.isFunction(mapper)) {
            return false;
        }

        const tags = mapper(e, scriptSourceRegEx, scriptSettings);
        if (!$.isPlainObject(tags)) {
            return false;
        }

        // send the activity with the error details
        Breinify.activity({}, 'scriptError', $.extend({}, tags, context ? {execution: context} : {}));
        return true;
    };

    // bind the utilities to be available through Breinify
    Breinify.UTL = BreinifyUtil;

    // also set a plug-ins instance, with the needed accessible stuff
    Breinify.plugins = {
        _overload: function () {
            return overload;
        },

        _setConfig: function (name, config) {
            if ($.isPlainObject(this[name])) {
                this[name].setConfig(config);
            } else {
                $(document).on('breinifyPlugInBound[' + name + ']', function (event, name, plugIn) {
                    plugIn.setConfig(config);
                });
            }
        },

        _addCustomization: function (name, customization) {

            let customizations = this[BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN];
            if (!$.isPlainObject(customizations)) {
                customizations = this._add(BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN, {});
            }

            // add the customization if there isn't one
            if (typeof customizations[name] === 'undefined') {
                customizations[name] = customization;
            }
        },

        _triggerEvent: function (pluginName, eventName, data) {
            _privates.triggerEvent(eventName, data, pluginName);
        },

        _getCustomization: function (name) {
            let customerPlugIn = this[BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN];
            if (!$.isPlainObject(customerPlugIn)) {
                return null;
            }

            const plugIn = customerPlugIn[name];
            if (!$.isPlainObject(plugIn)) {
                return null;
            }

            return plugIn;
        },

        _isAdded: function (name) {
            return $.isPlainObject(this[name]);
        },

        _add: function (name, plugIn, def) {

            // make sure we don't have a plugin loaded already
            if (this._isAdded(name)) {
                return this[name];
            }

            let defConfig = $.isPlainObject(def) ? def : {};

            this[name] = $.extend({
                config: defConfig,
                _setupDeferred: false,
                _setupDone: false,

                setConfig: function (key, value) {
                    if ($.isPlainObject(key) && (typeof value === 'undefined' || value == null)) {
                        this.config = $.extend(this.config, key);
                    } else if (typeof key === 'string') {
                        this.config[key] = value;
                    } else {
                        // ignore
                    }

                    if (this._setupDeferred === true && this._setupDone === false && $.isFunction(this.setup)) {
                        this.setup();
                        _privates.triggerEvent('breinifyPlugInSetup[' + name + ']', [name, this]);
                        this._setupDone = true;
                    }

                    // trigger an onConfigChange
                    if (typeof this['_onConfigChange'] === 'function') {
                        this['_onConfigChange']();
                    }
                },

                getConfig: function (key, def) {
                    let current = this.config[key];
                    if (typeof current === 'undefined') {
                        return typeof def === 'undefined' ? null : def;
                    } else {
                        return current;
                    }
                }
            }, plugIn);

            const enhancedPlugIn = this[name];

            /*
             * Trigger some events for the plugin life-cycle:
             * 1. bound - the plugin is actually bound to the `plugins` instance
             * 2. setup - the plugin is set up (setup method executed); only triggered if setup method is available
             * 3. added - the plugin is successfully added to the Breinify library stack
             */
            _privates.triggerEvent('breinifyPlugInBound[' + name + ']', [name, enhancedPlugIn]);

            // if there is a setup we set up the plug-in now and trigger the event
            if ($.isFunction(enhancedPlugIn.setup)) {

                // check if a deferred setup is requested, which means we wait until the configuration is changed
                let defer = false;
                if ($.isFunction(enhancedPlugIn.deferSetup)) {
                    defer = enhancedPlugIn.deferSetup() === true;
                }

                if (defer === true) {
                    enhancedPlugIn._setupDeferred = true;
                    enhancedPlugIn._setupDone = false;
                } else {
                    enhancedPlugIn.setup();
                    _privates.triggerEvent('breinifyPlugInSetup[' + name + ']', [name, enhancedPlugIn]);
                    enhancedPlugIn._setupDone = true;
                }
            } else {
                enhancedPlugIn._setupDone = true;
            }

            _privates.triggerEvent('breinifyPlugInAdded[' + name + ']', [name, enhancedPlugIn]);
            return enhancedPlugIn;
        }
    };

    //noinspection JSUnresolvedFunction
    misc.export(scope, 'Breinify', Breinify, true);
}(window, dependencyScope);
