// noinspection JSUnusedGlobalSymbols,JSUnresolvedReference

/**
 * The method has two scopes, the global scope (typically window),
 * and the dependency scope. Within the dependency scope all the
 * dependencies are bound.
 */
!function (scope, dependencyScope) {
    "use strict";

    //noinspection JSUnresolvedVariable
    const misc = dependencyScope.misc;
    if (misc.check(window, 'BreinifyUtil', true)) {
        return;
    }

    const _private = {
        storage: {
            handles: {},
            preferences: {},
            memoryEntries: new Map(),
            identifierStorage: null,

            memory: {
                get length() {
                    return _private.storage.memoryEntries.size;
                },

                key: function (index) {
                    const keys = Array.from(_private.storage.memoryEntries.keys());
                    return typeof keys[index] === 'string' ? keys[index] : null;
                },

                getItem: function (name) {
                    const entries = _private.storage.memoryEntries;
                    const key = String(name);
                    return entries.has(key) ? entries.get(key) : null;
                },

                setItem: function (name, value) {
                    _private.storage.memoryEntries.set(String(name), String(value));
                },

                removeItem: function (name) {
                    _private.storage.memoryEntries.delete(String(name));
                },

                clear: function () {
                    _private.storage.memoryEntries.clear();
                }
            },

            /**
             * Selects one available backend for an explicit preference order, without reading or writing entries.
             * Equal orders reuse the selection for this library instance; operation failures never select again.
             */
            select: function (type) {
                if (!Array.isArray(type)) {
                    if (type !== 'local' && type !== 'session' && type !== 'memory') {
                        throw new TypeError('Unknown storage type: ' + type);
                    }
                    return type;
                } else if (type.length === 0) {
                    throw new TypeError('Storage preferences must not be empty.');
                }

                for (let i = 0; i < type.length; i++) {
                    const candidate = type[i];
                    if (candidate !== 'local' && candidate !== 'session' && candidate !== 'memory') {
                        throw new TypeError('Unknown storage type: ' + candidate);
                    }
                }

                const key = type.join('|');
                if (Object.prototype.hasOwnProperty.call(this.preferences, key)) {
                    return this.preferences[key];
                }

                let unavailable;
                for (let i = 0; i < type.length; i++) {
                    const candidate = type[i];
                    try {
                        this.resolve(candidate);
                        this.preferences[key] = candidate;
                        return candidate;
                    } catch (error) {
                        unavailable = error;
                    }
                }
                throw unavailable;
            },

            resolve: function (type) {
                type = this.select(type);
                let store;
                if (type === 'local') {
                    store = window.localStorage;
                } else if (type === 'session') {
                    store = window.sessionStorage;
                } else if (type === 'memory') {
                    store = this.memory;
                } else {
                    throw new TypeError('Unknown storage type: ' + type);
                }

                if (store == null || typeof store.getItem !== 'function' ||
                    typeof store.setItem !== 'function' || typeof store.removeItem !== 'function' ||
                    typeof store.key !== 'function' || typeof store.length !== 'number') {
                    throw new Error('Storage is unavailable: ' + type);
                }
                return store;
            },

            getIdentifierStorage: function () {
                if (this.identifierStorage === null) {
                    const localAvailable = BreinifyUtil.storage.isAvailable('local');
                    const sessionAvailable = BreinifyUtil.storage.isAvailable('session');
                    this.identifierStorage = localAvailable && sessionAvailable
                        ? anonymousIdStorage.browserStorage : anonymousIdStorage.cookieStorage;
                }
                return this.identifierStorage;
            }
        },

        consent: {
            levels: Object.freeze({
                CONTENT: 'content',
                FUNCTIONAL: 'functional',
                ANALYTICS: 'analytics',
                PERSONALIZATION: 'personalization'
            }),
            features: Object.freeze({
                RECOMMENDATIONS: 'recommendations',
                MODIFY_CONTENT: 'modifyContent',
                TEMPORAL_DATA: 'temporalData',
                ACTIVITIES: 'activities',
                DELAYED_ACTIVITIES: 'delayedActivities',
                CONTENT_STORAGE: 'contentStorage',
                CONTINUITY_STORAGE: 'continuityStorage',
                PRESENTATION_STORAGE: 'presentationStorage',
                IDENTIFIER_STORAGE: 'identifierStorage',
                PROFILE_STORAGE: 'profileStorage',
                SPLIT_TEST_STORAGE: 'splitTestStorage',
                CONTENT_TOKENS: 'contentTokens',
                PREFERENCE_MANAGEMENT: 'preferenceManagement'
            }),
            // standalone defaults; generated scripts supply their complete backend-owned definitions
            definitions: {
                recommendations: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['content']}
                    ]
                },
                modifyContent: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                temporalData: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: null, profile: 'personalization'},
                    dependencies: [
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                activities: {
                    type: 'operation',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                delayedActivities: {
                    type: 'operation',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: [
                        {feature: 'continuityStorage', required: true, requires: []},
                        {feature: 'identifierStorage', required: false, requires: ['analytics']},
                        {feature: 'profileStorage', required: false, requires: ['personalization']},
                        {feature: 'splitTestStorage', required: false, requires: ['personalization']}
                    ]
                },
                contentTokens: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                preferenceManagement: {
                    type: 'operation',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                identifierStorage: {
                    type: 'storage',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: null},
                    dependencies: []
                },
                profileStorage: {
                    type: 'storage',
                    requires: 'personalization',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                splitTestStorage: {
                    type: 'storage',
                    requires: 'analytics',
                    userData: {identifiers: 'analytics', profile: 'personalization'},
                    dependencies: []
                },
                contentStorage: {
                    type: 'storage',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                continuityStorage: {
                    type: 'storage',
                    requires: 'content',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                },
                presentationStorage: {
                    type: 'storage',
                    requires: 'functional',
                    userData: {identifiers: null, profile: null},
                    dependencies: []
                }
            },
            injectedDefinitions: null,
            getDefinitions: function () {
                return this.injectedDefinitions || this.definitions;
            },

            parseDefinitions: function (value) {
                if (typeof value === 'undefined') {
                    return null;
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent definitions must be a complete plain object.');
                }
                const consent = this;
                const known = Object.keys(this.definitions);
                if (Object.keys(value).length !== known.length || known.some(function (feature) {
                    return !Object.prototype.hasOwnProperty.call(value, feature);
                })) {
                    throw new RangeError('Consent definitions must contain every registered feature and storage purpose.');
                }
                const result = {};
                known.forEach(function (feature) {
                    const definition = value[feature];
                    if (!$.isPlainObject(definition) || Object.keys(definition).some(function (key) {
                        return ['type', 'requires', 'userData', 'dependencies'].indexOf(key) === -1;
                    }) || definition.type !== consent.definitions[feature].type ||
                        typeof definition.requires !== 'string' || !$.isPlainObject(definition.userData) ||
                        Object.keys(definition.userData).some(function (key) {
                            return key !== 'identifiers' && key !== 'profile';
                        }) || !Array.isArray(definition.dependencies)) {
                        throw new TypeError('Invalid consent definition: ' + feature);
                    }
                    consent.parseRequirement(definition.requires);
                    const userData = {};
                    ['identifiers', 'profile'].forEach(function (key) {
                        const level = definition.userData[key];
                        if (level != null) {
                            if (typeof level !== 'string') {
                                throw new TypeError('A consent data requirement must be a level or null.');
                            }
                            consent.parseRequirement(level);
                        }
                        userData[key] = level == null ? null : level;
                    });
                    const targets = [];
                    const dependencies = definition.dependencies.map(function (dependency) {
                        if (definition.type === 'storage' || !$.isPlainObject(dependency) ||
                            Object.keys(dependency).some(function (key) {
                                return ['feature', 'required', 'requires'].indexOf(key) === -1;
                            }) || !Object.prototype.hasOwnProperty.call(consent.definitions, dependency.feature) ||
                            consent.definitions[dependency.feature].type !== 'storage' ||
                            typeof dependency.required !== 'boolean' || !Array.isArray(dependency.requires) ||
                            targets.indexOf(dependency.feature) !== -1) {
                            throw new TypeError('Invalid consent storage dependency: ' + feature);
                        }
                        targets.push(dependency.feature);
                        const requires = dependency.requires.length === 0 ? [] : consent.parseRequirement(dependency.requires);
                        return {feature: dependency.feature, required: dependency.required, requires: requires};
                    });
                    result[feature] = {type: definition.type, requires: definition.requires,
                        userData: userData, dependencies: dependencies};
                });
                return result;
            },

            featureRules: Object.freeze({}),
            storageRequirement: Object.freeze(['content']),
            dataRules: {},
            denied: Object.freeze({}),
            configured: false,
            provider: null,
            timeoutInMs: 2500,
            generation: 0,
            revision: 0,
            pending: null,
            current: null,
            unsubscribe: null,
            listeners: [],

            refreshing: false,
            publishing: false,
            storageFeatures: {},

            storageFeature: function (name) {
                const key = String(name);
                const featurePurpose = /^breinify::featureStorage::purpose::([^:]+)::feature::/.exec(key);
                if (featurePurpose !== null && this.isStoragePurpose(featurePurpose[1])) {
                    return featurePurpose[1];
                } else if (Object.prototype.hasOwnProperty.call(this.storageFeatures, key)) {
                    return this.storageFeatures[key];
                } else if (key.indexOf('breinify-content-') === 0) {
                    return 'contentStorage';
                } else if ((/^x-breinify-(bid|uuid)$/.test(key) || key.indexOf('br-storage-test-') === 0)) {
                    return 'identifierStorage';
                } else if (key === 'x-breinify-delayed' || key.indexOf('breinify-sa-data-') === 0) {
                    return 'continuityStorage';
                } else if (key === 'breinify-split-test-data' || key.indexOf('br-ctd-') === 0) {
                    return 'splitTestStorage';
                } else if (/^(br-wed-|br::wemc::|breinify::dev-studio::)/.test(key)) {
                    return 'presentationStorage';
                } else {
                    // unclassified values may contain customer profile information
                    return 'profileStorage';
                }
            },

            snapshot: function (feature, refresh) {
                this.validateFeature(feature);
                if (!this.configured) {
                    return null;
                }
                if (refresh !== false && !this.refreshing && !this.publishing) {
                    this.refreshing = true;
                    try {
                        this.readPermissions(function () {});
                    } finally {
                        this.refreshing = false;
                    }
                }
                return this.createDecision(feature, this.current || this.denied, this.featureRules[feature],
                    this.storageRequirement, this.generation);
            },

            isStoragePurpose: function (feature) {
                return typeof feature === 'string' && Object.prototype.hasOwnProperty.call(this.getDefinitions(), feature) &&
                    this.getDefinitions()[feature].type === 'storage';
            },

            // diagnostic dependencies only; request and storage enforcement retain their separate decisions
            inspectStorage: function (feature, decision) {
                const consent = this;
                const definition = this.getDefinitions()[feature];
                const dependencies = [];
                const add = function (purpose, required, permitted) {
                    const storageDecision = consent.snapshot(purpose, false);
                    dependencies.push({
                        feature: purpose,
                        required: required,
                        read: decision === null ? null : permitted && storageDecision.storage.read,
                        write: decision === null ? null : permitted && storageDecision.storage.write
                    });
                };
                if (definition.type === 'storage') {
                    add(feature, true, decision !== null && decision.granted);
                }
                definition.dependencies.forEach(function (dependency) {
                    const allowed = decision !== null && decision.granted && dependency.requires.every(function (level) {
                        return consent.permits(consent.current || consent.denied, level);
                    });
                    add(dependency.feature, dependency.required, allowed);
                });
                return dependencies;
            },

            storageAllowed: function (name, mode, refresh) {
                // developer activation flags are outside consent management, including global storage restrictions
                if (name === 'breinify' || name === 'previewIds') {
                    return true;
                }
                const key = String(name);
                const feature = key === 'x-breinify-delayed' || key.indexOf('breinify-sa-data-') === 0
                    ? 'delayedActivities' : this.storageFeature(key);
                const decision = this.snapshot(feature, refresh);
                return decision === null || decision.storage[mode] === true;
            },

            clearRestrictedData: function () {
                const consent = this;
                const user = BreinifyUtil.user;
                if (!consent.storageAllowed('x-breinify-bid', 'read', false)) {
                    user.browserId = null;
                    user.sessionId = null;
                    _private.storage.identifierStorage = null;
                }
                if (!consent.storageAllowed('x-breinify-rfr', 'read', false)) {
                    user.referrerData = null;
                    user.referrerDataResolved = false;
                }
                if (!consent.storageAllowed('breinify-split-test-data', 'read', false)) {
                    user.splitTestData = null;
                }
                ['local', 'session', 'memory'].forEach(function (type) {
                    try {
                        const store = _private.storage.resolve(type);
                        const keys = [];
                        for (let i = 0; i < store.length; i++) {
                            keys.push(store.key(i));
                        }
                        keys.forEach(function (key) {
                            const owned = /^(x-breinify-|breinify-|breinify::|br-wed-|br-ctd-|br::wemc::)/.test(key) ||
                                Object.prototype.hasOwnProperty.call(consent.storageFeatures, key);
                            if (owned && !consent.storageAllowed(key, 'read', false)) {
                                store.removeItem(key);
                            }
                        });
                    } catch (error) {
                        // inaccessible storage remains unreadable; do not replace it with another store
                    }
                });
                ['x-breinify-bid', 'x-breinify-uuid', 'x-breinify-rfr', 'x-breinify-delayed'].forEach(function (key) {
                    if (!consent.storageAllowed(key, 'read', false)) {
                        BreinifyUtil.cookie.reset(key);
                        BreinifyUtil.cookie.reset(key, BreinifyUtil.cookie.domain());
                    }
                });
            },

            validateFeature: function (feature) {
                if (typeof feature !== 'string') {
                    throw new TypeError('Consent evaluation requires a registered feature.');
                } else if (!Object.prototype.hasOwnProperty.call(this.getDefinitions(), feature)) {
                    throw new RangeError('Unknown consent feature: ' + feature);
                }
            },

            parseRequirement: function (value) {
                const levels = this.levels;
                const entries = Array.isArray(value) ? value.slice() : [value];
                if (entries.length === 0) {
                    throw new RangeError('A consent requirement must contain at least one level.');
                }
                for (let i = 0; i < entries.length; i++) {
                    const entry = entries[i];
                    if (typeof entry !== 'string') {
                        throw new TypeError('Consent requirements must contain level names.');
                    } else if (!Object.keys(levels).some(function (key) { return levels[key] === entry; })) {
                        throw new RangeError('Unknown consent level: ' + entry);
                    }
                }
                return Object.freeze(entries);
            },

            parseFeatureRules: function (value, definitions) {
                if (typeof value === 'undefined') {
                    return Object.freeze({});
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent features must be a plain object.');
                }
                const result = {};
                const consent = this;
                Object.keys(value).forEach(function (feature) {
                    consent.validateFeature(feature);
                    const rule = value[feature];
                    if (!$.isPlainObject(rule) || Object.keys(rule).some(function (key) {
                        return key !== 'requires' && key !== 'enabled';
                    }) || (typeof rule.enabled !== 'undefined' && typeof rule.enabled !== 'boolean')) {
                        throw new TypeError('A feature rule supports requires and a boolean enabled flag.');
                    }
                    const requirement = typeof rule.requires === 'undefined'
                        ? (definitions || consent.getDefinitions())[feature].requires : rule.requires;
                    result[feature] = Object.freeze({
                        enabled: rule.enabled !== false,
                        requires: consent.parseRequirement(requirement)
                    });
                });
                return Object.freeze(result);
            },

            dataFieldAliases: {
                sessionId: ['sessionId', 'sessionIds'],
                userId: ['userId', 'userIds'],
                email: ['email', 'emails']
            },

            normalizeDataPath: function (path) {
                const parts = path.split('.');
                const aliases = this.dataFieldAliases;
                Object.keys(aliases).some(function (field) {
                    if (aliases[field].indexOf(parts[0]) === -1) {
                        return false;
                    }
                    parts[0] = field;
                    return true;
                });
                return parts.join('.');
            },

            expandDataPaths: function (paths) {
                const consent = this;
                const result = [];
                paths.forEach(function (path) {
                    const parts = consent.normalizeDataPath(path).split('.');
                    const aliases = Object.prototype.hasOwnProperty.call(consent.dataFieldAliases, parts[0])
                        ? consent.dataFieldAliases[parts[0]] : [parts[0]];
                    aliases.forEach(function (alias) {
                        const expanded = [alias].concat(parts.slice(1)).join('.');
                        if (result.indexOf(expanded) === -1) {
                            result.push(expanded);
                        }
                    });
                });
                return result;
            },

            parseDataRules: function (value) {
                if (typeof value === 'undefined') {
                    return {};
                } else if (!$.isPlainObject(value)) {
                    throw new TypeError('Consent data rules must be a plain object.');
                }
                const result = {};
                const paths = [];
                const consent = this;
                Object.keys(value).forEach(function (id) {
                    const rule = value[id];
                    if (id === '__proto__' || id === 'constructor' || id === 'prototype' || id.trim() === '' ||
                        !$.isPlainObject(rule) || Object.keys(rule).some(function (key) {
                            return key !== 'path' && key !== 'requires';
                        })) {
                        throw new TypeError('A consent data rule supports path and requires.');
                    }
                    const path = rule.path;
                    if (typeof path !== 'string' || !/^[a-zA-Z_$][\w$]*(\.[a-zA-Z_$][\w$]*)*$/.test(path) ||
                        path.split('.').some(function (part) {
                            return part === '__proto__' || part === 'prototype' || part === 'constructor';
                        })) {
                        throw new TypeError('Consent data rules require explicit, safe user field paths.');
                    }
                    const normalizedPath = consent.normalizeDataPath(path);
                    if (paths.some(function (other) {
                        return normalizedPath === other || normalizedPath.indexOf(other + '.') === 0 ||
                            other.indexOf(normalizedPath + '.') === 0;
                    })) {
                        throw new RangeError('Conflicting consent data path: ' + path);
                    }
                    paths.push(normalizedPath);
                    result[id] = {
                        path: path,
                        requires: rule.requires == null || Array.isArray(rule.requires) && rule.requires.length === 0
                            ? [] : consent.parseRequirement(rule.requires)
                    };
                });
                return result;
            },

            dataPermissions: function (permissions, activeGeneration) {
                const allowedFields = [];
                const deniedFields = [];
                const consent = this;
                Object.keys(this.dataRules).forEach(function (id) {
                    const rule = consent.dataRules[id];
                    const allowed = activeGeneration === consent.generation && rule.requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                    (allowed ? allowedFields : deniedFields).push(rule.path);
                });
                return {allowedFields: this.expandDataPaths(allowedFields), deniedFields: this.expandDataPaths(deniedFields)};
            },

            removeDeniedUserFields: function (user, fields) {
                this.expandDataPaths(fields).forEach(function (field) {
                    const parts = field.split('.');
                    let target = user;
                    for (let i = 0; i < parts.length - 1; i++) {
                        if (!$.isPlainObject(target) || !Object.prototype.hasOwnProperty.call(target, parts[i])) {
                            return;
                        }
                        target = target[parts[i]];
                    }
                    if ($.isPlainObject(target)) {
                        delete target[parts[parts.length - 1]];
                    }
                });
                return user;
            },

            copyAllowedUserFields: function (user, fields) {
                const result = {};
                this.expandDataPaths(fields).forEach(function (field) {
                    const parts = field.split('.');
                    let value = user;
                    for (let i = 0; i < parts.length; i++) {
                        if (!$.isPlainObject(value) || !Object.prototype.hasOwnProperty.call(value, parts[i])) {
                            return;
                        }
                        // do not invoke getters that may collect unrelated data
                        const property = Object.getOwnPropertyDescriptor(value, parts[i]);
                        if (!Object.prototype.hasOwnProperty.call(property, 'value')) {
                            return;
                        }
                        value = property.value;
                    }
                    // plural user attributes hold string arrays, never arbitrary object subtrees
                    if (Array.isArray(value) && ['sessionIds', 'userIds', 'emails'].indexOf(field) !== -1 &&
                        value.every(function (entry) { return typeof entry === 'string'; })) {
                        value = value.slice();
                    } else if (value !== null && typeof value !== 'string' && typeof value !== 'boolean' &&
                        (typeof value !== 'number' || !Number.isFinite(value))) {
                        return;
                    }
                    let target = result;
                    for (let i = 0; i < parts.length - 1; i++) {
                        const part = parts[i];
                        if (!$.isPlainObject(target[part])) {
                            target[part] = {};
                        }
                        target = target[part];
                    }
                    target[parts[parts.length - 1]] = value;
                });
                return result;
            },

            parseStorageRequirement: function (value) {
                if (typeof value === 'undefined') {
                    return this.parseRequirement(this.levels.CONTENT);
                } else if (!$.isPlainObject(value) || Object.keys(value).some(function (key) { return key !== 'requires'; })) {
                    throw new TypeError('Consent storage settings support only requires.');
                }
                return this.parseRequirement(typeof value.requires === 'undefined' ? this.levels.CONTENT : value.requires);
            },

            permits: function (permissions, level) {
                if (level === this.levels.CONTENT) {
                    return true;
                } else if (!Object.prototype.hasOwnProperty.call(permissions, level) || permissions[level] !== true) {
                    return false;
                } else {
                    return level !== this.levels.PERSONALIZATION ||
                        Object.prototype.hasOwnProperty.call(permissions, this.levels.ANALYTICS) &&
                        permissions[this.levels.ANALYTICS] === true;
                }
            },

            createDecision: function (feature, permissions, rule, storageRequirement, activeGeneration) {
                const consent = this;
                const definition = this.getDefinitions()[feature];
                const requires = rule === undefined ? [definition.requires] : rule.requires;
                let granted = activeGeneration === this.generation && (rule === undefined || rule.enabled) &&
                    this.permits(permissions, definition.requires) && requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                const required = definition.dependencies.filter(function (dependency) { return dependency.required; });
                let storageGranted = (definition.type === 'storage' || required.length > 0) &&
                    storageRequirement.every(function (level) { return consent.permits(permissions, level); });
                required.forEach(function (dependency) {
                    const storageDecision = consent.createDecision(dependency.feature, permissions,
                        consent.featureRules[dependency.feature], storageRequirement, activeGeneration);
                    storageGranted = storageGranted && storageDecision.storage.read && dependency.requires.every(function (level) {
                        return consent.permits(permissions, level);
                    });
                });
                if ((definition.type === 'storage' || required.length > 0) && !storageGranted) {
                    granted = false;
                }
                const profile = granted && definition.userData.profile !== null &&
                    this.permits(permissions, definition.userData.profile);
                const identifiers = granted && definition.userData.identifiers !== null &&
                    this.permits(permissions, definition.userData.identifiers);
                const fields = definition.userData.profile === null
                    ? {allowedFields: [], deniedFields: []} : this.dataPermissions(permissions, activeGeneration);
                return Object.freeze({
                    feature: feature,
                    granted: granted,
                    userData: Object.freeze({
                        identifiers: identifiers,
                        profile: profile,
                        allowedFields: fields.allowedFields,
                        deniedFields: fields.deniedFields
                    }),
                    storage: Object.freeze({read: granted && storageGranted, write: granted && storageGranted})
                });
            },

            readPermissions: function (callback) {
                const consent = _private.consent;
                if (typeof callback !== 'function') {
                    throw new TypeError('Consent evaluation requires a callback.');
                } else if (!consent.configured) {
                    consent.invoke(callback, consent.denied);
                    return;
                } else if (consent.pending !== null) {
                    consent.pending.callbacks.push(callback);
                    return;
                }

                const activeGeneration = consent.generation;
                const activeRevision = ++consent.revision;
                const request = {callbacks: [callback], timer: null};
                consent.pending = request;
                request.timer = scope.setTimeout(function () {
                    if (consent.pending === request) {
                        consent.complete(consent.denied);
                    }
                }, consent.timeoutInMs);

                if (consent.provider !== null) {
                    try {
                        consent.provider.evaluate(function (value) {
                            if (activeGeneration !== consent.generation || activeRevision !== consent.revision) {
                                return;
                            }
                            const snapshot = consent.normalize(value);
                            if (snapshot !== null) {
                                consent.revision++;
                                consent.complete(snapshot);
                            }
                        });
                    } catch (error) {
                        // an unavailable provider follows the same timeout as unknown consent
                        scope.console.error('Breinify consent evaluation failed.', error);
                    }
                }
            },

            invoke: function (callback, value) {
                try {
                    callback(value);
                } catch (error) {
                    // consent errors must not generate tracking activities
                    scope.console.error('Breinify consent callback failed.', error);
                }
            },

            normalize: function (value) {
                if (!$.isPlainObject(value)) {
                    return null;
                }

                const result = {};
                const keys = Object.keys(value);
                for (let i = 0; i < keys.length; i++) {
                    const key = keys[i];
                    if (typeof value[key] !== 'boolean') {
                        return null;
                    }
                    const granted = key === this.levels.PERSONALIZATION
                        ? value[key] && Object.prototype.hasOwnProperty.call(value, this.levels.ANALYTICS) &&
                            value[this.levels.ANALYTICS] === true
                        : value[key];
                    Object.defineProperty(result, key, {value: granted, enumerable: true});
                }
                return Object.freeze(result);
            },

            publish: function (value) {
                const consent = _private.consent;
                const keys = Object.keys(value);
                const previous = consent.current;
                const unchanged = previous !== null && keys.length === Object.keys(previous).length &&
                    keys.every(function (key) {
                        return Object.prototype.hasOwnProperty.call(previous, key) && previous[key] === value[key];
                    });
                if (unchanged) {
                    return;
                }

                consent.current = value;
                consent.clearRestrictedData();
                const activeGeneration = consent.generation;
                const activeRevision = consent.revision;
                consent.publishing = true;
                try {
                    consent.listeners.slice().forEach(function (listener) {
                        if (activeGeneration === consent.generation && activeRevision === consent.revision) {
                            consent.invoke(listener, value);
                        }
                    });
                } finally {
                    consent.publishing = false;
                }
            },

            complete: function (value, notify) {
                const consent = _private.consent;
                const request = consent.pending;
                consent.pending = null;
                if (request !== null) {
                    scope.clearTimeout(request.timer);
                }

                const activeGeneration = consent.generation;
                const activeRevision = consent.revision;
                if (notify !== false) {
                    consent.publish(value);
                }
                if (request !== null) {
                    request.callbacks.forEach(function (callback) {
                        const unchanged = activeGeneration === consent.generation && activeRevision === consent.revision;
                        consent.invoke(callback, unchanged ? value : consent.denied);
                    });
                }
            }
        },

        /**
         * Validates only the options owned by a formatter; never mutates the caller's options.
         */
        validateFormatOptions: function (formatter, options) {
            let allowed;
            if (formatter === 'number' || formatter === 'percent') {
                allowed = ['locale', 'decimalPlaces'];
            } else if (formatter === 'currency') {
                allowed = ['locale', 'decimalPlaces', 'currency'];
            } else if (formatter === 'upper' || formatter === 'lower') {
                allowed = ['locale'];
            } else if (formatter === 'join') {
                allowed = ['separator'];
            } else {
                throw new RangeError('Unknown value formatter: ' + formatter);
            }

            if (!$.isPlainObject(options)) {
                throw new TypeError('Formatting options must be a plain object.');
            }
            Object.keys(options).forEach(function (key) {
                if (allowed.indexOf(key) === -1) {
                    throw new RangeError('Unsupported option for ' + formatter + ': ' + key);
                }
            });

            if (typeof options.locale !== 'undefined') {
                const locale = BreinifyUtil.isNonEmptyString(options.locale);
                if (locale === null || locale !== options.locale) {
                    throw new TypeError('Formatting locale must be a nonempty language tag without surrounding spaces.');
                }
                // validate locale syntax even for missing values and string formatters
                new Intl.NumberFormat(locale);
            }

            if (typeof options.decimalPlaces !== 'undefined') {
                const places = options.decimalPlaces;
                if (typeof places !== 'number' || !Number.isInteger(places) || places < 0 || places > 20) {
                    throw new RangeError('decimalPlaces must be an integer between 0 and 20.');
                }
            }
            if (formatter === 'currency' &&
                (typeof options.currency !== 'string' || !/^[A-Za-z]{3}$/.test(options.currency))) {
                throw new TypeError('Currency formatting requires an explicit three-letter currency code.');
            } else if (formatter === 'join' && typeof options.separator !== 'string') {
                throw new TypeError('Joining values requires an explicit string separator.');
            }
        },

        /**
         * Formats finite numeric values without coercing strings, booleans, or absent values into numbers.
         */
        formatNumericValue: function (value, formatter, options) {
            if (typeof value !== 'number' || !Number.isFinite(value)) {
                throw new TypeError('Numeric formatting requires a finite number.');
            }

            const settings = {style: formatter === 'number' ? 'decimal' : formatter};
            if (formatter === 'currency') {
                settings.currency = options.currency.toUpperCase();
            }
            if (typeof options.decimalPlaces !== 'undefined') {
                settings.minimumFractionDigits = options.decimalPlaces;
                settings.maximumFractionDigits = options.decimalPlaces;
            } else if (formatter === 'number') {
                settings.minimumFractionDigits = 0;
                settings.maximumFractionDigits = 3;
            } else if (formatter === 'percent') {
                settings.minimumFractionDigits = 0;
                settings.maximumFractionDigits = 0;
            }

            // omitted currency precision uses the currency's Intl minor-unit defaults
            const numberFormat = new Intl.NumberFormat(options.locale, settings);
            return numberFormat.format(value);
        },

        /**
         * Joins only scalar values; objects, missing entries, and nested arrays are not silently stringified.
         */
        formatJoinedValue: function (value, separator) {
            if (!Array.isArray(value)) {
                throw new TypeError('Joining values requires an array.');
            }
            for (let i = 0; i < value.length; i++) {
                const entry = value[i];
                const scalar = typeof entry === 'string' || typeof entry === 'boolean' ||
                    typeof entry === 'number' && Number.isFinite(entry);
                if (!Object.prototype.hasOwnProperty.call(value, i) || !scalar) {
                    throw new TypeError('Joined arrays must contain only strings, booleans, or finite numbers.');
                }
            }
            return value.join(separator);
        },

        parseNumber: function (value) {
            if (/^[-+]?(?:\d+(?:\.\d+)?|Infinity)$/.test(value)) {
                return Number(value);
            } else {
                return NaN;
            }
        },

        parseBoolean: function (value) {
            return (/^true$/i).test(value);
        },

        append: function (str, val) {
            if (typeof val === 'string') {
                return str === null ? val : str + val;
            } else if ($.isArray(val)) {
                if (val.length === 0) {
                    return str;
                } else {
                    return val.join('');
                }
            } else {
                return str;
            }
        },

        isNodeType: function (el, nodeTypes) {
            if (el == null) {
                return false;
            }

            const types = Array.isArray(nodeTypes) ? nodeTypes : [nodeTypes];

            // resolve nodes to check
            let nodes;
            try {
                if (el.jquery) {
                    if (el.length === 0) {
                        return false;
                    }

                    nodes = el.get(); // all elements
                } else {
                    nodes = [el];
                }
            } catch (e) {
                return false;
            }

            // ALL nodes must match
            for (let i = 0; i < nodes.length; i++) {
                const node = nodes[i];

                let nodeType;
                try {
                    nodeType = node.nodeType;
                } catch (e) {
                    return false;
                }

                if (typeof nodeType !== 'number' || types.indexOf(nodeType) === -1) {
                    return false;
                }
            }

            return true;
        },

        determineText: function (el, onlyInline) {
            onlyInline = typeof onlyInline === 'boolean' ? onlyInline : false;

            let content = null;
            if (this.isNodeType(el, 1)) {
                let $el = $(el);
                let display = $el.css('display');

                if ($el.is('br')) {
                    content = this.append(content, '\n');
                } else if ($el.is('input')) {
                    let type = $el.attr('type');
                    type = typeof type === 'string' ? type.toLowerCase() : null;

                    if ('radio' === type) {
                        if (el.checked) {
                            content = this.append(content, $el.val());
                        }
                    } else if ('checkbox' === type) {
                        if (el.checked) {
                            content = this.append(content, $el.val());
                        }
                    } else {
                        // text, password
                        content = this.append(content, $el.val());
                    }
                } else if ($el.contents().length === 0) {
                    // do nothing
                } else if (display.indexOf('inline') > -1) {
                    content = this.append(content, BreinifyUtil.texts($el, true));
                } else if (!onlyInline) {
                    content = this.append(content, BreinifyUtil.texts($el, true));
                    content = this.append(content, '\n');
                }
            } else if (this.isNodeType(el, 3)) {
                content = this.append(content, el.nodeValue);
            }

            return content;
        },

        isDomEl: function (el) {
            return _private.isNodeType(el, 1);
        },

        clickObserver: {
            clickObservers: {},
            defaultSettings: {
                allowMultiFire: false,
                useCapture: false
            },

            _delegatedRegistry: {},

            _addDelegatedEvent(type, selector, data, handler, useCapture) {
                const key = `${type}_${selector}_${useCapture === true ? "capture" : "bubble"}`;
                if (this._delegatedRegistry[key]) return;

                if (!Event.prototype.composedPath) {
                    Event.prototype.composedPath = function () {
                        let path = [], el = this.target;
                        while (el) {
                            path.push(el);
                            el = el.parentNode || el.host;
                        }
                        path.push(document, window);
                        return path;
                    };
                }

                const listener = (event) => {
                    const match = event.composedPath?.().find(el => el.matches?.(selector));
                    if (match) {
                        event.data = $.extend(true, {
                            actualTarget: match,
                            selector: selector
                        }, data);

                        handler.call(match, event);
                    }
                };

                this._delegatedRegistry[key] = listener;
                document.addEventListener(type, listener, useCapture === true);
            },

            add: function (selector, name, settings, callback) {
                const _self = this;

                // we allow only three parameters, so adapt with default settings
                if ($.isFunction(settings)) {
                    callback = settings;
                    settings = $.extend(true, {}, this.defaultSettings);
                } else if (!$.isPlainObject(settings)) {
                    settings = $.extend(true, {}, this.defaultSettings);
                } else {
                    settings = $.extend(true, {}, this.defaultSettings, settings);
                }

                if (typeof settings.allowMultiFire !== 'boolean') {
                    settings.allowMultiFire = false;
                }
                if (typeof settings.useCapture !== 'boolean') {
                    settings.useCapture = false;
                }

                let existingClickObserver = this.clickObservers[selector];
                if ($.isPlainObject(existingClickObserver)) {

                    // Note: any existing callback would be overridden
                    existingClickObserver.callbacks[name] = callback;
                    return;
                }

                // create the new click observer
                existingClickObserver = {
                    callbacks: {}
                };
                this.clickObservers[selector] = existingClickObserver;

                // create a handler for this selector
                existingClickObserver.callbacks[name] = callback;
                existingClickObserver.handler = function (event) {
                    let clickObserver = _self.clickObservers[event.data.selector];
                    if (!$.isPlainObject(clickObserver) || !$.isPlainObject(clickObserver.callbacks)) {
                        return;
                    }

                    const el = this;
                    $.each(clickObserver.callbacks, function (name, callback) {
                        if (!$.isFunction(callback)) {
                            return;
                        } else if (!$.isPlainObject(event.data)) {
                            return;
                        }

                        /*
                         * If we change the event data at this point (the first time), we have to clone the
                         * object, otherwise we modify the initial object defined within the .on event
                         * definition
                         */
                        if (!$.isPlainObject(event.brDataTriggered)) {
                            event.brDataTriggered = {};
                            event.brDataTriggered[name] = [new Date().getTime()];
                        } else if (settings.allowMultiFire === false) {
                            // it was already fired, so return
                            return;
                        } else {
                            event.brDataTriggered[name].push(new Date().getTime());
                        }

                        callback.call(el, event, {
                            triggered: event.brDataTriggered[name],
                            selector: selector,
                            name: name
                        });
                    });
                };

                // and bind it
                // $(document).on('click', selector, {selector: selector}, existingClickObserver.handler);
                this._addDelegatedEvent('click', selector, {selector}, existingClickObserver.handler, settings.useCapture === true);
            }
        },

        domObserver: {
            isInitialized: false,
            mutationObserver: null,
            modifications: {},

            init: function () {
                const _self = this;

                this.mutationObserver = new MutationObserver(function (mutations) {
                    for (let i = 0; i < mutations.length; i++) {
                        const nodesAdded = mutations[i].addedNodes;

                        for (let k = 0; k < nodesAdded.length; k++) {
                            const nodeAdded = nodesAdded[k];
                            if (!_private.isNodeType(nodeAdded, 1)) {
                                continue;
                            }

                            _self.checkModifications($(nodeAdded));
                        }
                    }
                });
                this.mutationObserver.observe(document, {
                    childList: true,
                    subtree: true
                });

                // if we have the html already, let's check the modifications
                let $html = $('html');
                if ($html.length > 0) {
                    this.checkModifications($html);
                }

                this.isInitialized = true;
            },

            addModification: function (name, modification) {

                /**
                 * A modification should have the following structure:
                 * {
                 *     'selector': '.fp-create-account-label',
                 *     'preCondition': function ($el) {
                 *         return window.location.hash.match(/#!\/login(?:$|\?)/) !== null &&
                 *             $el.closest('#account').length > 0;
                 *     },
                 *     'modifier': function ($el) {
                 *         $el.css('borderBottom', 'unset');
                 *         $el.after('<div><img src="https://www.bevmo.com/wp-content/uploads/003630_ClubBev_874x96_2A.png"></div>');
                 *         return true;
                 *     },
                 * }
                 */
                if (typeof name === 'string' && name.trim() !== '' &&
                    $.isPlainObject(modification) && typeof modification.selector === 'string' && modification.selector.trim() !== '') {
                    this.modifications[name] = modification;

                    // if the system is already initialized we trigger a check for this modification
                    if (this.isInitialized === true) {
                        this.checkModification($('body'), name, modification);
                    }
                }
            },

            checkModifications: function ($modifiedNode) {
                const _self = this;
                $.each(this.modifications, function (name, modification) {
                    _self.checkModification($modifiedNode, name, modification);
                });
            },

            checkModification: function ($modifiedNode, name, modification) {

                let $els = $modifiedNode
                    .find(modification.selector)
                    .addBack(modification.selector);

                if ($els.length === 0) {
                    return;
                } else if ($.isFunction(modification.preCondition) && !modification.preCondition($els)) {
                    return;
                } else if (!$.isFunction(modification.modifier)) {
                    return;
                }

                // get the current applied modifiers
                let appliedModifier = $els.attr('data-applied-modifier');
                appliedModifier = typeof appliedModifier === 'string' ? JSON.parse(appliedModifier) : [];
                if ($.inArray(name, appliedModifier) !== -1) {
                    return;
                }

                if (modification.modifier($els) === true) {
                    appliedModifier.push(name);
                    $els.attr('data-applied-modifier', JSON.stringify(appliedModifier));
                }
            },

            parseClasses: function (classes) {
                let classList = classes.split(/\s+/);

                let normalizedClasses = [];
                for (let i = 0; i < classList.length; i++) {
                    let classEntry = classList[i].trim();
                    if (classEntry === '') {
                        continue;
                    } else if ($.inArray(classEntry, normalizedClasses) > -1) {
                        continue;
                    }

                    normalizedClasses.push(classEntry);
                }

                return normalizedClasses;
            },

            diffClasses: function (cl1, cl2) {

                let diff = [];
                for (let i = 0; i < cl1.length; i++) {
                    if ($.inArray(cl1[i], cl2) > -1) {
                        continue;
                    }

                    diff.push(cl1[i]);
                }

                return diff;
            },

            addClassChangeObserver: function ($el, callback) {
                const _self = this;

                $el.each(function () {

                    new MutationObserver(function (mutations) {

                        for (let i = 0; i < mutations.length; i++) {
                            let mutation = mutations[i];
                            let newClasses = _self.parseClasses(mutation.target.className);
                            let oldClasses = _self.parseClasses(mutation.oldValue);

                            let addedClasses = _self.diffClasses(newClasses, oldClasses);
                            let removedClasses = _self.diffClasses(oldClasses, newClasses);

                            callback(null, {
                                el: $(mutation.target),
                                modified: true,
                                addedClasses: addedClasses,
                                removedClasses: removedClasses
                            });
                        }
                    }).observe(this, {
                        attributes: true,
                        attributeOldValue: true,
                        attributeFilter: ['class']
                    });

                    // we extract the info once all as added classes
                    callback(null, {
                        el: $(this),
                        modified: false,
                        addedClasses: _self.parseClasses(this.className),
                        removedClasses: []
                    });
                });
            }
        }
    };

    const BreinifyUtil = {

        /**
         * Core consent lifecycle, available before setConfig and utility initialization.
         * See documentation/consent.md for the provider and consumer contracts.
         */
        consent: {
            levels: _private.consent.levels,
            features: _private.consent.features,
            definitionVersion: 1,
            integrations: {},

            // shared adapter mechanics; CMP readiness, reads and event wiring stay in each integration
            utils: {
                mappings: function (settings, defaults) {
                    if (typeof settings !== 'undefined' &&
                        (!settings || typeof settings !== 'object' || Array.isArray(settings))) {
                        throw new TypeError('Consent mappings must be an object.');
                    }
                    const result = {};
                    Object.keys(settings || {}).forEach(function (level) {
                        if (!Object.prototype.hasOwnProperty.call(defaults, level)) {
                            throw new RangeError('Unknown consent mapping level: ' + level);
                        }
                    });
                    Object.keys(defaults).forEach(function (level) {
                        const value = settings && Object.prototype.hasOwnProperty.call(settings, level)
                            ? settings[level] : defaults[level];
                        const purposes = Array.isArray(value) ? value.slice() : [value];
                        if (purposes.length === 0 || purposes.some(function (purpose) {
                            return typeof purpose !== 'string' || purpose.trim() === '';
                        })) {
                            throw new TypeError('Consent mappings require one or more purpose names.');
                        }
                        result[level] = purposes;
                    });
                    return result;
                },

                createObserver: function (onEmpty) {
                    const state = {listeners: [], pending: null};
                    return {
                        hasListeners: function () {
                            return state.listeners.length > 0;
                        },

                        isIdle: function () {
                            return state.listeners.length === 0 && state.pending === null;
                        },

                        wait: function (callback) {
                            // the core combines concurrent operations; keep only its latest pending query
                            state.pending = callback;
                        },

                        subscribe: function (callback) {
                            const entry = {callback: callback};
                            state.listeners.push(entry);
                            return function () {
                                const index = state.listeners.indexOf(entry);
                                if (index === -1) {
                                    return;
                                }
                                state.listeners.splice(index, 1);
                                if (state.listeners.length === 0) {
                                    state.pending = null;
                                    onEmpty();
                                }
                            };
                        },

                        publish: function (snapshot) {
                            if (snapshot === null) {
                                return;
                            }
                            const callback = state.pending;
                            state.pending = null;
                            state.listeners.slice().forEach(function (entry) {
                                if (state.listeners.indexOf(entry) !== -1) {
                                    _private.consent.invoke(entry.callback, Object.assign({}, snapshot));
                                }
                            });
                            if (typeof callback === 'function') {
                                _private.consent.invoke(callback, Object.assign({}, snapshot));
                            }
                            // callbacks may have started another evaluation; callers check isIdle before cleanup
                        }
                    };
                }
            },

            /**
             * Installs a provider and starts the initial consent evaluation.
             */
            configure: function (settings) {
                const consent = _private.consent;
                if (!$.isPlainObject(settings)) {
                    throw new TypeError('Consent settings must be a plain object.');
                }

                const wait = typeof settings.timeoutInMs === 'undefined' ? 2500 : settings.timeoutInMs;
                const nextProvider = settings.provider;
                if (typeof wait !== 'number' || !Number.isFinite(wait) || wait < 0 || wait > 2147483647) {
                    throw new RangeError('Consent timeoutInMs must be between 0 and 2147483647.');
                } else if (nextProvider != null && (typeof nextProvider.evaluate !== 'function' ||
                    (typeof nextProvider.onChange !== 'undefined' && typeof nextProvider.onChange !== 'function'))) {
                    throw new TypeError('A consent provider needs evaluate and an optional onChange function.');
                }

                const nextDefinitions = consent.parseDefinitions(settings.definitions);
                const nextFeatureRules = consent.parseFeatureRules(settings.features, nextDefinitions || consent.definitions);
                const nextStorageRequirement = consent.parseStorageRequirement(settings.storage);
                const nextDataRules = consent.parseDataRules(settings.data);

                consent.generation++;
                consent.revision++;
                consent.configured = false;
                consent.provider = null;
                const previousUnsubscribe = consent.unsubscribe;
                consent.unsubscribe = null;
                if (typeof previousUnsubscribe === 'function') {
                    consent.invoke(previousUnsubscribe);
                }
                consent.complete(consent.denied, consent.current !== null);
                consent.current = null;

                consent.provider = nextProvider || null;
                consent.timeoutInMs = wait;
                consent.injectedDefinitions = nextDefinitions;
                consent.featureRules = nextFeatureRules;
                consent.storageRequirement = nextStorageRequirement;
                consent.dataRules = nextDataRules;
                consent.configured = settings.enabled !== false;
                if (!consent.configured) {
                    return;
                }

                const activeGeneration = consent.generation;
                if (consent.provider !== null && typeof consent.provider.onChange === 'function') {
                    try {
                        consent.unsubscribe = consent.provider.onChange(function (value) {
                            if (activeGeneration !== consent.generation) {
                                return;
                            }
                            const snapshot = consent.normalize(value);
                            if (snapshot !== null) {
                                consent.revision++;
                                consent.complete(snapshot);
                            }
                        });
                    } catch (error) {
                        scope.console.error('Breinify consent observer failed.', error);
                    }
                }
                consent.readPermissions(function () {});
            },

            isEnabled: function () {
                return _private.consent.configured;
            },

            /**
             * Returns diagnostic copies without refreshing the CMP or accessing user data and storage.
             */
            inspect: function () {
                const consent = _private.consent;
                const permissions = consent.current || consent.denied;
                const levels = {};
                Object.keys(consent.levels).forEach(function (key) {
                    const level = consent.levels[key];
                    levels[level] = consent.permits(permissions, level);
                });
                const provider = consent.provider;
                const providerSettings = provider && typeof provider.getSettings === 'function'
                    ? provider.getSettings() : {provider: provider === null ? null : 'custom'};
                const features = Object.keys(consent.getDefinitions()).map(function (feature) {
                    const definition = consent.getDefinitions()[feature];
                    const rule = consent.featureRules[feature];
                    const decision = consent.configured ? consent.snapshot(feature, false) : null;
                    return {
                        feature: feature,
                        requires: [definition.requires].concat(rule ? rule.requires : [])
                            .filter(function (level, index, values) { return values.indexOf(level) === index; }),
                        storageDependencies: consent.inspectStorage(feature, decision),
                        decision: decision === null ? null : {
                            feature: decision.feature,
                            granted: decision.granted,
                            userData: decision.userData
                        }
                    };
                });
                return $.extend(true, {}, {
                    enabled: consent.configured,
                    definitions: consent.getDefinitions(),
                    definitionSource: consent.injectedDefinitions === null ? 'standalone' : 'injected',
                    status: !consent.configured ? 'disabled' : consent.current === null ? 'waiting'
                        : consent.current === consent.denied ? 'timeout' : 'known',
                    pending: consent.pending !== null,
                    settings: {
                        provider: providerSettings.provider,
                        mappings: providerSettings.mappings || {},
                        timeoutInMs: consent.timeoutInMs,
                        features: consent.featureRules,
                        storage: {requires: consent.storageRequirement},
                        data: consent.dataRules
                    },
                    permissions: permissions,
                    levels: levels,
                    features: features
                });
            },

            /**
             * Synchronous consumers use the latest provider snapshot, denying unknown permissions.
             * Operations that can wait must use evaluateOperation instead.
             */
            getDecision: function (feature) {
                return _private.consent.snapshot(feature);
            },

            /**
             * A null decision preserves legacy behavior when consent was not enabled.
             */
            evaluateOperation: function (feature, callback) {
                _private.consent.validateFeature(feature);
                if (this.isEnabled()) {
                    this.evaluate(feature, callback);
                } else {
                    callback(null);
                }
            },

            /**
             * Customer collectors consult the operation's user-data permissions before reading a field.
             * Null permissions preserve legacy collection when consent is disabled.
             */
            isFieldAllowed: function (path, permissions) {
                if (typeof path !== 'string' || path === '') {
                    return false;
                } else if (permissions === null) {
                    return true;
                } else if (!$.isPlainObject(permissions)) {
                    return false;
                }
                const consent = _private.consent;
                path = consent.normalizeDataPath(path);
                const denied = permissions.deniedFields || [];
                if (denied.some(function (field) {
                    const normalized = consent.normalizeDataPath(field);
                    return path === normalized || path.indexOf(normalized + '.') === 0;
                })) {
                    return false;
                } else if ((permissions.allowedFields || []).some(function (field) {
                    return consent.normalizeDataPath(field) === path;
                })) {
                    return true;
                } else if (path === 'sessionId' || path === 'additional.identifiers.browserId') {
                    return permissions.identifiers === true;
                } else if (/^(additional\.(identifiers|splitTests|journey))(\.|$)/.test(path)) {
                    return permissions.profile === true && permissions.identifiers === true;
                } else {
                    return permissions.profile === true;
                }
            },

            createDeniedError: function (feature) {
                const error = new Error('Consent denied for ' + feature + '.');
                error.code = 'CONSENT_DENIED';
                return error;
            },

            /**
             * Returns a copy containing only permitted user fields. Unlinked requests get fresh IDs.
             */
            filterUser: function (user, decision) {
                const value = $.isPlainObject(user) ? user : {};
                if (decision === null) {
                    return $.extend(true, {}, value);
                }
                const ids = decision.userData.identifiers;
                const profile = decision.userData.profile;
                const allowed = _private.consent.copyAllowedUserFields(value, decision.userData.allowedFields || []);
                const result = profile ? $.extend(true, {}, value) : {};
                if (ids) {
                    if (typeof value.sessionId === 'string') {
                        result.sessionId = value.sessionId;
                    }
                    if (Array.isArray(value.sessionIds) && value.sessionIds.every(function (id) {
                        return typeof id === 'string';
                    })) {
                        result.sessionIds = value.sessionIds.slice();
                    }
                    const browserId = value.additional && value.additional.identifiers &&
                        value.additional.identifiers.browserId;
                    result.additional = $.extend(true, {}, result.additional, {
                        identifiers: typeof browserId === 'string' ? {browserId: browserId} : {}
                    });
                } else {
                    delete result.sessionIds;
                    result.sessionId = BreinifyUtil.uuid();
                    result.additional = $.extend(true, {}, result.additional);
                    // replace, rather than merge, identifier aliases supplied by integrations
                    result.additional.identifiers = {browserId: BreinifyUtil.uuid()};
                    delete result.additional.splitTests;
                    delete result.additional.journey;
                }
                return _private.consent.removeDeniedUserFields($.extend(true, result, allowed),
                    decision.userData.deniedFields || []);
            },

            /**
             * Strips recognized identity fields from content payloads, including nested user overrides.
             * Preference-management payloads are explicit visitor instructions and are not enriched.
             */
            filterPayload: function (payload, decision) {
                if (decision === null || decision.feature === this.features.PREFERENCE_MANAGEMENT) {
                    return $.extend(true, {}, payload);
                }
                const consent = this;
                const identity = /^(browserId|sessionId|sessionIds|deviceId|userId|userIds|email|emails|md5Email|phone|firstName|lastName|dateOfBirth|twitterId|ipAddress|location|latitude|longitude|identifiers|profile|journey|splitTests|msid|markerSessionId|userAgent|referrer)$/i;
                const visit = function (value) {
                    if (Array.isArray(value)) {
                        return value.map(visit);
                    } else if (!$.isPlainObject(value)) {
                        return value;
                    }
                    const result = {};
                    Object.keys(value).forEach(function (key) {
                        if (key === 'user') {
                            result[key] = consent.filterUser(value[key], decision);
                        } else if (/^(browserId|sessionId)$/i.test(key)) {
                            result[key] = decision.userData.identifiers ? value[key] : BreinifyUtil.uuid();
                        } else if (/^sessionIds$/i.test(key)) {
                            if (consent.isFieldAllowed('sessionIds', decision.userData) && Array.isArray(value[key]) &&
                                value[key].every(function (id) { return typeof id === 'string'; })) {
                                result[key] = value[key].slice();
                            }
                        } else if (identity.test(key) && !decision.userData.profile) {
                            // content context survives; recognized personal data does not
                        } else {
                            result[key] = visit(value[key]);
                        }
                    });
                    return result;
                };
                return visit(payload);
            },

            /**
             * Evaluates a registered feature; concurrent callers share the pending permission query.
             */
            evaluate: function (feature, callback) {
                const consent = _private.consent;
                consent.validateFeature(feature);
                if (typeof callback !== 'function') {
                    throw new TypeError('Consent evaluation requires a callback.');
                }
                const activeGeneration = consent.generation;
                const rule = consent.featureRules[feature];
                const storageRequirement = consent.storageRequirement;
                consent.readPermissions(function (permissions) {
                    const decision = consent.createDecision(feature, permissions, rule, storageRequirement, activeGeneration);
                    callback(decision);
                });
            },

            /**
             * Evaluates a registered feature and supplies the decision to the matching callback.
             */
            isGranted: function (feature, onGranted, onDenied) {
                _private.consent.validateFeature(feature);
                if (typeof onGranted !== 'function') {
                    throw new TypeError('A consent check requires an onGranted callback.');
                } else if (typeof onDenied !== 'undefined' && typeof onDenied !== 'function') {
                    throw new TypeError('The onDenied callback must be a function when supplied.');
                }

                this.evaluate(feature, function (decision) {
                    if (decision.granted) {
                        onGranted(decision);
                    } else if (typeof onDenied === 'function') {
                        onDenied(decision);
                    }
                });
            },

            /**
             * Observes permission changes and returns an unsubscribe function.
             */
            onChange: function (listener) {
                const consent = _private.consent;
                if (typeof listener !== 'function') {
                    throw new TypeError('A consent observer must be a function.');
                }
                const subscription = function (value) {
                    listener(value);
                };
                consent.listeners.push(subscription);
                return function () {
                    const index = consent.listeners.indexOf(subscription);
                    if (index !== -1) {
                        consent.listeners.splice(index, 1);
                    }
                };
            }
        },

        _init: function () {
            _private.domObserver.init();
        },

        cookies: {
            sessionId: 'x-breinify-uuid',
            browserId: 'x-breinify-bid',
            referrerKey: 'x-breinify-rfr',
            delayedActivities: 'x-breinify-delayed'
        },

        constants: {
            errors: {
                prefix: {
                    validation: '[VALIDATION] ',
                    api: '[API] ',
                    assets: '[ASSETS] '
                }
            }
        },

        out: {
            console: window.console,
            supportsLogging: typeof window.console === 'object' && typeof window.console.log === 'function',
            supportsGroup: typeof window.console === 'object' && typeof window.console.log === 'function',

            normalizeErrorMessage(error) {

                if (error == null) {
                    return 'Unknown error';
                }
                // Native Error or subclass
                else if (error instanceof Error) {
                    return error.stack || error.message || error.toString();
                }
                // Plain string
                else if (typeof error === 'string') {
                    return error;
                }
                // Objects with a message
                else if (typeof error === 'object' && typeof error.message === 'string') {
                    try {
                        return JSON.stringify(error);
                    } catch (e) {
                        return error.message;
                    }
                }
                // Anything else (number, boolean, symbol, etc.)
                else {
                    try {
                        return JSON.stringify(error);
                    } catch (e) {
                        return String(error);
                    }
                }
            },

            log: function (logLevel, message) {

                if (!BreinifyUtil.internal.isDevMode()) {
                    // do nothing, we are not in dev mode
                    return;
                }

                // determine if we have passed parameters with the message, or we should check the unknowns
                let params;
                if (typeof message === 'string') {
                    params = [].slice.call(arguments, 1);
                } else {
                    params = message;
                }

                params[0] = '[Breinify] ' + params[0];

                if (!this.supportsLogging) {
                    // do nothing, we cannot do anything
                } else if (logLevel === 'error') {
                    if (typeof this.console.error === 'function') {
                        this.console.error.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'warn') {
                    if (typeof this.console.warn === 'function') {
                        this.console.warn.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'info') {
                    if (typeof this.console.info === 'function') {
                        this.console.info.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'debug') {
                    if (typeof this.console.debug === 'function') {
                        this.console.debug.apply(this.console, params);
                    } else {
                        this.log('trace', '[' + logLevel + '] ' + message, params);
                    }
                } else if (logLevel === 'trace') {
                    this.console.log.apply(this.console, params);
                }
            },

            error: function (message) {
                this.log('error', arguments);
            },

            warn: function (message) {
                this.log('warn', arguments);
            },

            info: function (message) {
                this.log('info', arguments);
            },

            debug: function (message) {
                this.log('debug', arguments);
            },

            trace: function (message) {
                this.log('trace', arguments);
            }
        },

        dataSanitizer: {
            /**
             * Applies an optional customer sanitizer to a copy of the completed data object.
             * Missing methods preserve existing behavior. Invalid results and exceptions reject the data.
             */
            apply: function (method, value) {
                try {
                    const customization = scope.Breinify.plugins._getCustomization(
                        dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER);
                    if (customization === null || typeof customization[method] === 'undefined') {
                        return value;
                    } else if (typeof customization[method] !== 'function' || !$.isPlainObject(value)) {
                        return null;
                    }
                    const copy = $.extend(true, {}, value);
                    const result = customization[method](copy);
                    return $.isPlainObject(result) ? result : null;
                } catch (error) {
                    // never fall back to unsanitized data or log potentially sensitive exception details
                    return null;
                }
            },

            hasReferrerSanitizer: function () {
                try {
                    const customization = scope.Breinify.plugins._getCustomization(
                        dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_DATA_SANITIZER);
                    return customization !== null && typeof customization.sanitizeReferrerHistory !== 'undefined';
                } catch (error) {
                    return true;
                }
            },

            sanitizeActivityTags: function (tags, decision) {
                const sanitized = this.apply('sanitizeActivityTags', tags);
                return sanitized === null ? null : BreinifyUtil.consent.filterPayload(sanitized, decision);
            },

            sanitizeReferrerHistory: function (history) {
                return this.apply('sanitizeReferrerHistory', history);
            }
        },

        loc: {

            createGetParameter: function (value) {
                try {
                    value = btoa(JSON.stringify(value));

                    return '.' + value
                        .replace(/\+/g, '~')
                        .replace(/\//g, '-')
                        .replace(/=/g, '_');
                } catch (e) {
                    return null;
                }
            },

            parseGetParameter: function (name, value) {

                let base64;
                if (typeof value !== 'string') {
                    return null;
                } else if (value.charAt(0) === '.') {
                    base64 = value.substr(1)
                        .replace(/~/g, '+')
                        .replace(/-/g, '/')
                        .replace(/_/g, '=');
                } else {
                    base64 = decodeURIComponent(value);
                }

                try {
                    return JSON.parse(atob(base64));
                } catch (e) {
                    return null;
                }
            },

            params: function (paramListSeparator, paramSeparator, paramSplit, url) {
                const currentQuery = typeof url !== 'string' &&
                    (typeof paramListSeparator !== 'string' || paramListSeparator === '?') &&
                    (typeof paramSeparator !== 'string' || paramSeparator === '&') &&
                    (typeof paramSplit !== 'string' || paramSplit === '=');
                if (currentQuery) {
                    try {
                        const urlSearchParams = new URLSearchParams(window.location.search);
                        const result = {};
                        urlSearchParams.forEach(function (value, key) {
                            result[key] = value;
                        });
                        return result;
                    } catch (e) {
                        // use the legacy parser when URLSearchParams is unavailable
                    }
                }

                // explicit URLs and custom separators must not be replaced with the current page query
                // if the url is not passed in we use a special decoding for HTML entities
                // to avoid this, just pass in the url
                if (typeof url !== 'string') {
                    let decoder = document.createElement('textarea');
                    decoder.innerHTML = this.url();
                    url = decoder.value;
                }

                paramListSeparator = typeof paramListSeparator === 'string' ? paramListSeparator : '?';
                paramSeparator = typeof paramSeparator === 'string' ? paramSeparator : '&';
                paramSplit = typeof paramSplit === 'string' ? paramSplit : '=';

                let paramListSeparatorPos = url.indexOf(paramListSeparator);
                if (paramListSeparatorPos < 0) {
                    return {};
                }

                let paramsUrl = url.substring(paramListSeparatorPos + 1);
                let paramStrs = paramsUrl.split(paramSeparator);
                if (paramStrs.length === 0) {
                    return {};
                }

                let result = {};
                for (let i = 0; i < paramStrs.length; i++) {
                    let paramStr = paramStrs[i];
                    let paramVals = paramStr.split(paramSplit);

                    let paramName = decodeURIComponent(paramVals[0]);

                    if (paramVals.length === 2) {
                        result[paramName] = decodeURIComponent(paramVals[1]);
                    } else {
                        result[paramName] = null;
                    }
                }

                return result;
            },

            hasParam: function (param, paramListSeparator, paramSeparator, paramSplit, url) {
                let params = this.params(paramListSeparator, paramSeparator, paramSplit, url);

                return this.isParam(param, params);
            },

            isParam: function (param, params) {
                return $.isPlainObject(params) && params !== null && params.hasOwnProperty(param) && typeof params[param] === 'string';
            },

            paramIs: function (expected, param, paramListSeparator, paramSeparator, paramSplit, url) {
                let parsedParam = this.parsedParam(typeof expected, param, paramListSeparator, paramSeparator, paramSplit, url);
                return parsedParam === expected;
            },

            parsedParam: function (expectedType, param, paramListSeparator, paramSeparator, paramSplit, url) {
                let value = this.param(param, paramListSeparator, paramSeparator, paramSplit, url);

                if (value === null) {
                    return null;
                } else {
                    let parsed;
                    if (expectedType === 'string') {
                        parsed = value;
                    } else if (expectedType === 'number') {
                        parsed = _private.parseNumber(value);
                    } else if (expectedType === 'boolean') {
                        parsed = _private.parseBoolean(value);
                    } else if (expectedType === 'json') {
                        try {
                            parsed = JSON.parse(value);
                        } catch (e) {
                            return null;
                        }
                    } else {
                        return null;
                    }

                    return parsed;
                }
            },

            param: function (param, paramListSeparator, paramSeparator, paramSplit, url) {
                let params = this.params(paramListSeparator, paramSeparator, paramSplit, url);

                if (this.isParam(param, params)) {
                    return params[param];
                } else {
                    return null;
                }
            },

            url: function () {
                return window.location.href;
            },

            extract: function (url) {
                let urlRegEx = /^(?:(https?):\/)?\/?(?:([\-\w]+):([\-\w]+)@)?([^:\/\s]+)(?::(\d+))?((?:\/[\-\w]+)*\/(?:[\w()\-.]+[^#?\s]?)?)?((?:.*)?(?:#[\w\-]+)?)$/g;
                let match = urlRegEx.exec(url);

                if (match === null) {
                    return null;
                } else {
                    return {
                        full: match[0] === '' || typeof match[0] === 'undefined' ? null : match[0],
                        protocol: match[1] === '' || typeof match[1] === 'undefined' ? null : match[1],
                        username: match[2] === '' || typeof match[2] === 'undefined' ? null : match[2],
                        password: match[3] === '' || typeof match[3] === 'undefined' ? null : match[3],
                        domain: match[4] === '' || typeof match[4] === 'undefined' ? null : match[4],
                        port: match[5] === '' || typeof match[5] === 'undefined' ? null : parseInt(match[5], 10),
                        path: match[6] === '' || typeof match[6] === 'undefined' ? null : match[6],
                        parameters: match[7] === '' || typeof match[7] === 'undefined' ? null : match[7]
                    }
                }
            },

            matches: function (regEx) {
                regEx = typeof regEx === 'string' ? new RegExp(regEx) : regEx;

                return this.url().match(regEx);
            }
        },

        cookie: {
            cookieDomain: null,

            /**
             * Gets all the cookies currently defined and accessible or an empty object if there aren't any.
             * @returns {object} the found cookies
             */
            all: function () {
                let strCookie = document.cookie;

                let result = {};
                if ('' !== strCookie.trim()) {
                    let cookies = strCookie.split(';');

                    for (let i = 0; i < cookies.length; i++) {
                        let cookie = cookies[i];

                        while (cookie.charAt(0) === ' ') {
                            cookie = cookie.substring(1);
                        }

                        let sepPosition = cookie.indexOf('=');
                        if (sepPosition < 0) {
                            result[cookie] = null;
                        } else {
                            let name = cookie.substring(0, sepPosition);
                            result[name] = cookie.substring(sepPosition + 1, cookie.length);
                        }
                    }
                }

                Object.keys(result).forEach(function (name) {
                    if (!_private.consent.storageAllowed(name, 'read')) {
                        delete result[name];
                    }
                });
                return result;
            },

            reset: function (name, specDomain) {
                this.set(name, '', -1, false, specDomain);
                this.set(name, '', -1, true, specDomain);
            },

            setJson: function (name, json, expiresInDays, global, specDomain, httpsOnly) {
                if ($.isPlainObject(json)) {
                    try {
                        let strJson = JSON.stringify(json);

                        // the stringified JSON may contain invalid characters, so lets replace these
                        let replacedJson = strJson.replace(/[\u00A0-\u2666]/g, function (c) {
                            return '&#' + c.charCodeAt(0) + ';';
                        });

                        // finally let's encode it to a base64 encoded string
                        let encJson = btoa(replacedJson);
                        this.set(name, encJson, expiresInDays, global, specDomain, httpsOnly);
                    } catch (e) {
                        this.reset(name, specDomain);
                    }
                } else {
                    this.reset(name, specDomain);
                }
            },

            getJson: function (name) {
                if (this.check(name)) {
                    try {
                        return JSON.parse(atob(this.get(name)));
                    } catch (e) {
                        return null;
                    }
                } else {
                    return null;
                }
            },

            set: function (name, value, expiresInDays, global, specDomain, httpsOnly, specSamesite) {
                if (!(expiresInDays < 0) && !_private.consent.storageAllowed(name, 'write')) {
                    return;
                }

                let expires;
                if (typeof expiresInDays === 'number') {
                    let d = new Date();
                    d.setTime(d.getTime() + (expiresInDays * 24 * 60 * 60 * 1000));
                    expires = '; expires=' + d.toUTCString();
                } else {
                    expires = '';
                }

                let domain;
                if (typeof specDomain === 'string') {
                    domain = '; domain=' + specDomain;
                } else {
                    domain = '';
                }

                let secure;
                if (httpsOnly === false) {
                    secure = '';
                } else if (httpsOnly === true || scope.Breinify.config()['cookieHttpsOnly'] === true) {
                    secure = '; secure';
                } else {
                    secure = '';
                }

                let samesite;
                if (typeof specSamesite === 'string' && specSamesite.trim() !== '') {
                    samesite = specSamesite;
                } else {
                    samesite = scope.Breinify.config()['cookieSameSite'];
                }
                if (typeof samesite === 'string' && samesite.trim() !== '') {
                    samesite = '; samesite=' + samesite;
                } else {
                    samesite = '';
                }

                let path = global === true ? '; path=/' : '';
                document.cookie = name + '=' + value + expires + domain + path + secure + samesite;
            },

            get: function (name) {
                if (!_private.consent.storageAllowed(name, 'read')) {
                    return null;
                }
                let cookies = this.all();

                if (cookies.hasOwnProperty(name)) {
                    return cookies[name];
                } else {
                    return null;
                }
            },

            check: function (cookie) {
                return this.get(cookie) !== null;
            },

            domain: function () {

                if (this.cookieDomain !== null) {
                    return this.cookieDomain;
                }

                // check if one is configured
                let configuredDomain = scope.Breinify.config()['cookieDomain'];
                if (typeof configuredDomain === 'string' && configuredDomain.trim() !== '') {
                    this.cookieDomain = '.' + configuredDomain;
                    return this.cookieDomain;
                }

                let url = BreinifyUtil.loc.extract(BreinifyUtil.loc.url());

                let domParts = url !== null && typeof url.domain === 'string' ? url.domain.split('.') : [];
                let domPartsLen = domParts.length;

                // local domain
                if (domPartsLen === 0) {
                    this.cookieDomain = null;
                }
                // any domain like localhost or just a server's name
                else if (domPartsLen === 1) {
                    if (domParts[0] === 'localhost') {
                        return null;
                    } else {
                        this.cookieDomain = '.' + domParts[0];
                    }
                }
                    // even if this is the most common case it gets tricky (because of all the co.uk)
                // we have two or more parts (so keep the last two), i.e., .[toplevel].[ending]
                else {
                    let possibleEnding = domParts[domPartsLen - 2] + '.' + domParts[domPartsLen - 1];

                    // there are possible domain-endings with larger 6, but honestly when this is the case
                    // use the configuration (cookieDomain)
                    if (domPartsLen === 2 || possibleEnding.length > 6) {
                        this.cookieDomain = '.' + possibleEnding;
                    } else {
                        this.cookieDomain = '.' + domParts[domPartsLen - 3] + '.' + possibleEnding;
                    }
                }

                // there are some special domains to handle
                // 1. .pantheonsite.io: https://pantheon.io/docs/cookies#setting-cookies-for-platform-domains
                if ('.pantheonsite.io' === this.cookieDomain) {
                    if (domPartsLen >= 3) {
                        this.cookieDomain = '.' + domParts[domPartsLen - 3] + this.cookieDomain;
                    }
                }

                return this.cookieDomain;
            }
        },

        internal: {
            errors: {
                /*
                 * Reserves one of at most 20 reporting attempts for the supplied state and page key.
                 * Repeated errors are identified by context, message, and first stack frame. A state with an
                 * errors WeakSet also deduplicates the same error object across different execution boundaries.
                 * Use separate states for independent budgets. A changed page key resets the supplied state.
                 * Reserve before mapping or sending so declined and failed reports also consume an attempt.
                 * Returns false for a duplicate or exhausted budget; it does not suppress execution itself.
                 */
                reserveReport: function (state, page, error, contextKey) {
                    if (state.page !== page) {
                        state.page = page;
                        state.keys.clear();
                        if (state.errors) state.errors = new WeakSet();
                    }
                    if (state.keys.size >= 20 || state.errors?.has(error)) return false;

                    const stack = error?.stack;
                    const origin = typeof stack === 'string'
                        ? stack.split('\n', 2).join('\n') : String(error);
                    const key = contextKey + ':' + origin;
                    // remember duplicates too, so an outer catch cannot report them under a different context
                    if (state.errors) state.errors.add(error);
                    if (state.keys.has(key)) return false;

                    state.keys.add(key);
                    return true;
                },

                /*
                 * Calls the execution-error reporter from a catch handler while preserving normal recovery.
                 * Use only for unexpected execution failures; expected service and validation failures belong
                 * to the caller's normal error handling. Returns false if reporting is unavailable or throws.
                 */
                reportExecutionError: function (error, context) {
                    try {
                        if (typeof scope.Breinify?.reportExecutionError !== 'function') return false;
                        return scope.Breinify.reportExecutionError(error, context);
                    } catch (reportingError) {
                        return false;
                    }
                }
            },
            isDevMode: function () {

                // we just assume that there is a variable set in the sessionStorage in Dev-Mode
                try {
                    return BreinifyUtil.storage.getItem('session', 'breinify') === 'true';
                } catch (e) {
                    return false;
                }
            },

            segment: function (apiToken, payload, cb, timeout) {

                this.token(apiToken, payload, function (error, data) {
                    if (error != null) {
                        cb(error);
                    } else if (typeof data.group !== 'string' || data.group.trim() === '') {
                        cb(new Error('Unexpected group information.'));
                    } else {
                        cb(null, {
                            group: data.group,
                            attachedData: $.isPlainObject(data.attachedData) ? data.attachedData : {}
                        });
                    }
                }, timeout);
            },

            token: function (apiToken, payload, cb, timeout, feature) {
                const consent = BreinifyUtil.consent;
                feature = typeof feature === 'string' ? feature : consent.features.CONTENT_TOKENS;
                consent.evaluateOperation(feature, function (decision) {
                    if (decision !== null && !decision.granted) {
                        cb(consent.createDeniedError(feature));
                        return;
                    }
                    BreinifyUtil.internal._token(apiToken, consent.filterPayload(payload, decision), cb, timeout);
                });
            },

            _token: function (apiToken, payload, cb, timeout) {
                $.ajax({
                    'url': 'https://api.breinify.com/res/' + apiToken,
                    'type': 'GET',
                    'crossDomain': true,
                    'data': payload,
                    'success': function (data) {

                        if (!$.isPlainObject(data)) {
                            cb(new Error('Unexpected data response.'));
                        } else if (typeof data.responseCode !== 'number' || data.responseCode !== 200) {
                            cb(new Error('Failed response (code: ' + data.responseCode + '): ' + JSON.stringify(data)));
                        } else if (!$.isPlainObject(data.payload)) {
                            cb(new Error('Unexpected payload.'));
                        } else {
                            cb(null, data.payload);
                        }
                    },
                    'error': function (jqXHR, text) {

                        let err;
                        try {
                            err = new Error(text + ' (status: ' + jqXHR.status + ', error: ' + jqXHR.statusText + ', details: ' + jqXHR.responseText + ')');
                        } catch (e) {
                            err = e;
                        }

                        cb(err);
                    },
                    'timeout': typeof timeout === 'number' ? timeout : 15000
                });
            },

            cbCollector: function (collection) {
                return $.extend({
                    _expectedCounter: null,
                    _errorCounter: 0,
                    _resultCounter: 0,
                    _errors: {},
                    _results: {},
                    _callback: function (errors, results) {
                    },
                    _check: function () {
                        if (this._expectedCounter === null) {
                            this._expectedCounter = 0;
                            for (let key in this) {
                                if (key.indexOf('_') !== 0 && this.hasOwnProperty(key)) {
                                    this._expectedCounter++;
                                }
                            }
                        }

                        // check if we are done
                        if (this._errorCounter + this._resultCounter === this._expectedCounter) {
                            this._callback(this._errorCounter > 0 ? this._errors : null, this._resultCounter > 0 ? this._results : {});
                        }
                    },
                    _set: function (property, error, data) {
                        if (error === null) {
                            this._results[property] = data;
                            this._resultCounter++;
                        } else {
                            this._errors[property] = error;
                            this._errorCounter++;
                        }

                        this._check();
                    }
                }, collection);
            },

            runExternaljQuery: function (plugin, func) {
                const _self = this;

                let executed = false;
                if ($.isFunction(window.$)) {
                    if (plugin === 'jquery') {
                        func();
                        executed = true;
                    } else if ($.isFunction(window.$.fn[plugin])) {
                        func();
                        executed = true;
                    }
                }

                if (executed === false) {
                    setTimeout(function () {
                        _self.runExternaljQuery(plugin, func);
                    }, 25);
                }
            }
        },

        dom: {

            isNodeType: function (el, nodeTypes) {
                return _private.isNodeType(el, nodeTypes);
            },

            getTagName: function ($el) {
                let tagName = $el === null ? null : BreinifyUtil.isNonEmptyString($el.prop('tagName'));
                return tagName === null ? 'no tag' : tagName.toLowerCase();
            },

            determineElementType: function ($el, mapper) {
                const tagName = this.getTagName($el);

                // apply any mapper first if one is specified
                if ($.isFunction(mapper)) {
                    const elementType = BreinifyUtil.isNonEmptyString(mapper(tagName, $el));
                    if (elementType !== null) {
                        return elementType;
                    }
                }

                switch (tagName) {
                    case 'a':
                        return 'anchor (' + tagName + ')';
                    case 'img':
                        return 'image (' + tagName + ')';
                    case 'div':
                        return 'block (' + tagName + ')';
                    case 'span':
                        return 'inline (' + tagName + ')';
                    default:
                        return 'miscellaneous (' + tagName + ')';
                }
            },

            addModification: function (modificationId, modification) {
                _private.domObserver.addModification(modificationId, modification);
            },

            removeModification: function (modificationId) {
                delete _private.domObserver.modifications[modificationId];
            },

            addClassChangeObserver: function ($el, callback) {
                _private.domObserver.addClassChangeObserver($el, callback);
            },

            addClickObserver: function (selector, name, settings, callback) {
                _private.clickObserver.add(selector, name, settings, callback);
            },

            attachByOperation: function (operation, $anchor, $el) {
                operation = BreinifyUtil.isNonEmptyString(operation);
                if (operation === null) {
                    return false;
                } else if (!($anchor instanceof $) || $anchor.length === 0) {
                    return false;
                } else {
                    operation = operation.trim().toLowerCase()
                }

                // determine the operation
                if (operation === 'replace') {
                    operation = 'replaceWith';
                } else if ($.inArray(operation, ['before', 'after', 'prepend', 'append']) === -1) {
                    return false;
                } else {
                    // we have an operation which is valid and does not need renaming
                }

                // if we made it here, we have a valid operator and can execute it on the anchor, if available
                if ($.isFunction($anchor[operation])) {
                    $anchor[operation]($el);
                    return true;
                } else {
                    return false;
                }
            },

            /**
             * Applies content at an anchor using the standard DOM operation
             * vocabulary. This extends {@link #attachByOperation} with the
             * `replaceContent` operation and the choice between HTML and text
             * content, while keeping all structural operations in one place.
             *
             * Supported operations:
             * - replace
             * - replaceContent
             * - before
             * - after
             * - prepend
             * - append
             *
             * @param {string} operation the operation to apply
             * @param {jQuery} $anchor the single anchor element
             * @param {string|Node|jQuery} content the content to apply
             * @param {boolean} allowHtml true to interpret string content as HTML
             * @returns {boolean} true if the operation was applied
             */
            applyContentByOperation: function (operation, $anchor, content, allowHtml) {
                operation = BreinifyUtil.isNonEmptyString(operation);
                if (operation === null || !($anchor instanceof $) || $anchor.length !== 1 ||
                    content === null || typeof content === "undefined") {
                    return false;
                }

                operation = operation.trim().toLowerCase();
                const isNode = typeof content === "object" &&
                    typeof content.nodeType === "number";
                const anchor = $anchor.get(0);
                const insertHtml = function (position) {
                    if (BreinifyUtil.dom.isNodeType(anchor, 1) !== true ||
                        typeof anchor.insertAdjacentHTML !== "function") {
                        return false;
                    }

                    anchor.insertAdjacentHTML(position, String(content));
                    return true;
                };
                try {
                    if (operation === "replacecontent") {
                        if (isNode || content instanceof $) {
                            return false;
                        } else if (BreinifyUtil.dom.isNodeType(anchor, 1) !== true) {
                            return false;
                        } else if (allowHtml === true) {
                            anchor.innerHTML = String(content);
                        } else {
                            anchor.textContent = String(content);
                        }

                        return true;
                    }

                    if (isNode || content instanceof $) {
                        return this.attachByOperation(operation, $anchor, content);
                    } else if (allowHtml === true) {
                        if (operation === "replace") {
                            if (!anchor.parentNode || insertHtml("beforebegin") !== true) {
                                return false;
                            }

                            anchor.parentNode.removeChild(anchor);
                            return true;
                        } else if (operation === "before") {
                            return insertHtml("beforebegin");
                        } else if (operation === "after") {
                            return insertHtml("afterend");
                        } else if (operation === "prepend") {
                            return insertHtml("afterbegin");
                        } else if (operation === "append") {
                            return insertHtml("beforeend");
                        }

                        return false;
                    } else if (typeof document !== "object" ||
                        typeof document.createTextNode !== "function") {
                        return false;
                    }

                    return this.attachByOperation(
                        operation,
                        $anchor,
                        document.createTextNode(String(content))
                    );
                } catch (e) {
                    return false;
                }
            }
        },

        user: {
            /**
             * Sanitizes the final assembled user and reapplies the operation's consent restrictions.
             */
            sanitize: function (user, decision) {
                decision = typeof decision === 'undefined'
                    ? BreinifyUtil.consent.getDecision('activities') : decision;
                const sanitized = BreinifyUtil.dataSanitizer.apply('sanitizeUser', user);
                return sanitized === null ? null : BreinifyUtil.consent.filterUser(sanitized, decision);
            },

            browserId: null,
            sessionId: null,
            splitTestData: null,
            referrerData: null,
            referrerDataResolved: false,
            referrerSessionId: null,
            referrerUrl: null,

            /**
             * Use when only the activity's splitTest label is needed; use applySplitTestTags for all attribution tags.
             * The backend requires "test name (instance)": omitting the instance can exclude valid clicks from metrics.
             * Always pass the assignment that rendered the experience, not a newer stored assignment.
             * Does not read storage or change the assignment. Returns null without a test name,
             * or the bare name without an instance, matching legacy activity-tag behavior.
             * Backend instance attribution requires a nonempty selectedInstance.
             *
             * @param assignment the splitTestData object containing testName and selectedInstance
             * @returns {string|null} the test name followed by the assigned instance in parentheses
             */
            createSplitTestActivityTag: function (assignment) {
                if (!$.isPlainObject(assignment)) {
                    return null;
                }

                const test = BreinifyUtil.isNonEmptyString(assignment.testName);
                const instance = BreinifyUtil.isNonEmptyString(assignment.selectedInstance);
                return test === null ? null : test + (instance === null ? '' : ' (' + instance + ')');
            },

            /**
             * Sets splitTest, group and groupType together, preserving unrelated tags and returning the same object.
             * Pass response.splitTestData or explicit testName, selectedInstance, groupDecision and isControlGroup values
             * in an assignment object. The legacy isControl flag is supported when isControlGroup is absent.
             * Missing or invalid assignments leave tags unchanged unless a defaults object is supplied.
             * Inactive assignments use the default group; named groups are never assumed to be controls.
             * Neither the assignment nor stored user data is modified.
             *
             * @param tags the activity tags object to update
             * @param assignment the explicit assignment snapshot, or null when no assignment exists
             * @param defaults optional defaultGroup, defaultControlGroup, defaultTestGroup and their group-type values
             * @returns {Object} the supplied tags object
             */
            applySplitTestTags: function (tags, assignment, defaults) {
                if (!$.isPlainObject(tags)) {
                    throw new TypeError('Activity tags must be a plain object.');
                }

                const data = $.isPlainObject(assignment) ? assignment : null;
                if (data === null && !$.isPlainObject(defaults)) {
                    return tags;
                }

                const settings = $.extend({}, {
                    defaultGroup: null,
                    defaultControlGroup: null,
                    defaultTestGroup: null,
                    defaultGroupType: 'none',
                    controlGroupType: 'control',
                    testGroupType: 'test'
                }, $.isPlainObject(defaults) ? defaults : {});

                tags.splitTest = this.createSplitTestActivityTag(data);
                if (data === null || data.active === false) {
                    tags.group = settings.defaultGroup;
                    tags.groupType = settings.defaultGroupType;
                } else {
                    const isControl = typeof data.isControlGroup === 'boolean' ? data.isControlGroup : data.isControl === true;
                    const group = BreinifyUtil.isNonEmptyString(data.groupDecision);
                    tags.group = group === null ? (isControl ? settings.defaultControlGroup : settings.defaultTestGroup) : group;
                    tags.groupType = isControl ? settings.controlGroupType : settings.testGroupType;
                }

                return tags;
            },

            /**
             * Returns current assignments, removing expired entries from memory and storage on every read.
             * Preview assignments also honor expiresAt (epoch milliseconds); reads never extend their lifetime.
             */
            getSplitTestData: function () {
                if (!$.isPlainObject(this.splitTestData)) {
                    BreinifyUtil.storage.init({});
                    this.splitTestData = BreinifyUtil.storage.get(BreinifyUtil.storage.splitTestDataInstanceName);
                    if (!$.isPlainObject(this.splitTestData)) {
                        this.splitTestData = {};
                    }
                }

                // check each read without renewing assignment timestamps, including while the tab stays open
                const now = Date.now();
                const testExpiration = now - (24 * 60 * 60 * 1000);
                let deletedInformation = false;
                for (let key in this.splitTestData) {
                    if (!this.splitTestData.hasOwnProperty(key)) {
                        continue;
                    }

                    const assignment = this.splitTestData[key];
                    const lastUpdated = $.isPlainObject(assignment) ? assignment.lastUpdated : null;
                    const previewExpired = $.isPlainObject(assignment) && assignment.preview === true &&
                        (!Number.isFinite(assignment.expiresAt) || assignment.expiresAt <= now);
                    if (!Number.isFinite(lastUpdated) || lastUpdated < testExpiration || previewExpired) {
                        delete this.splitTestData[key];
                        deletedInformation = true;
                    }
                }

                if (deletedInformation === true) {
                    this.updateSplitTestData(this.splitTestData);
                }

                return this.splitTestData;
            },

            /**
             * This method is used to replace the split-test information of the named split-test. The data looks like:
             * <pre>
             * {
             *   "lastUpdated": <unixTimestamp>, // not needed, will be set by method
             *   "testName": "myTestName",       // not needed, will be set by method
             *   "groupDecision": "Breinify",
             *   "selectedInstance": "theInstance",
             *   "usedEnforcedGroup": false
             * }
             * </pre>
             * Preview assignments additionally include preview: true and expiresAt in epoch milliseconds.
             * The caller supplies their expiry when recording a new assignment, not when inspecting it.
             *
             * @param name the name of the test to replace the data for
             * @param splitTestData the data to replace with
             */
            replaceSplitTestData: function (name, splitTestData) {

                // we allow to pass in the split-test name with the splitTestData
                if ($.isPlainObject(name) && (typeof splitTestData === 'undefined' || splitTestData === null)) {
                    splitTestData = name;
                    name = splitTestData.testName;
                }

                // check if we have valid information at this point
                if (typeof name !== 'string' || !$.isPlainObject(splitTestData)) {
                    return;
                }

                // get the currently stored data, and remove the split-test that is updated
                let currentData = this.getSplitTestData();
                currentData = $.isPlainObject(currentData) ? currentData : {};
                delete currentData[name];

                // if there is no data we just remove the split-test information completely, which already happened
                const newSplitTestData = {};
                if ($.isPlainObject(splitTestData)) {

                    // add the data for the new split-test in as an object with the name of the split-test
                    newSplitTestData[name] = $.extend(true, {}, splitTestData, {
                        testName: name,
                        lastUpdated: new Date().getTime()
                    });
                }

                this.updateSplitTestData($.extend(true, newSplitTestData, currentData));
            },

            /**
             * This method is used to override <b>ALL</b> split-test data with the one provided.
             */
            updateSplitTestData: function (splitTestData) {
                try {
                    BreinifyUtil.storage.update(BreinifyUtil.storage.splitTestDataInstanceName, 30 * 24 * 60, splitTestData);
                    this.splitTestData = splitTestData;
                } catch (e) {
                    // ignore if storage issues arise
                }
            },

            determineApiVersion: function () {
                if ($.isPlainObject(scope.Breinify) &&
                    $.isPlainObject(scope.Breinify.plugins) &&
                    $.isPlainObject(scope.Breinify.plugins.api) &&
                    typeof scope.Breinify.plugins.api.version === 'string' &&
                    scope.Breinify.plugins.api.version.trim() !== '') {
                    return scope.Breinify.plugins.api.version.trim();
                } else {
                    return 'n/a';
                }
            },

            create: function (user, decision) {
                decision = typeof decision === 'undefined'
                    ? BreinifyUtil.consent.getDecision('activities') : decision;
                if (decision !== null && !decision.userData.profile) {
                    const identifiers = decision.userData.identifiers ? {
                        sessionId: this.getSessionId(),
                        additional: {identifiers: {browserId: this.getBrowserId()}}
                    } : {};
                    const fields = decision.userData.allowedFields || [];
                    let allowedUser = {};
                    if (fields.length > 0) {
                        const createUser = scope.Breinify.config()['createUser'];
                        if ($.isFunction(createUser)) {
                            allowedUser = _private.consent.copyAllowedUserFields(createUser(decision.userData), fields);
                        }
                        const lookup = scope.Breinify.plugins._getCustomization(
                            dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_USER_LOOKUP);
                        if (lookup !== null && $.isFunction(lookup.get)) {
                            const lookupUser = _private.consent.copyAllowedUserFields(lookup.get(decision.userData), fields);
                            allowedUser = $.extend(true, {}, allowedUser, lookupUser);
                        }
                        const providedUser = _private.consent.copyAllowedUserFields(user, fields);
                        allowedUser = $.extend(true, {}, allowedUser, providedUser);
                    }
                    const suppliedIds = decision.userData.identifiers
                        ? _private.consent.copyAllowedUserFields(user, ['sessionId', 'additional.identifiers.browserId']) : {};
                    return BreinifyUtil.consent.filterUser($.extend(true, {}, identifiers, suppliedIds, allowedUser), decision);
                }
                const sessionId = decision === null || decision.userData.identifiers ? this.getSessionId() : null;

                let splitTestData;
                try {
                    splitTestData = this.getSplitTestData();
                } catch (e) {
                    splitTestData = null;
                }
                splitTestData = $.isEmptyObject(splitTestData) ? null : splitTestData;

                let referrerData;
                try {
                    referrerData = this.getReferrerData(sessionId);
                } catch (e) {
                    referrerData = null;
                }

                // get the default user
                let defaultUser = {
                    'sessionId': sessionId,
                    'additional': {
                        'apiVersion': this.determineApiVersion(),
                        'splitTests': splitTestData,
                        'journey': referrerData,
                        'identifiers': {
                            'browserId': decision === null || decision.userData.identifiers ? this.getBrowserId() : null
                        }
                    }
                };

                // check for any markers
                let markerSessionId = this.getMarkerSessionId();
                if (markerSessionId !== null) {
                    defaultUser.sessionIds = [markerSessionId];
                }

                // get the create user from the configuration
                let createUser = scope.Breinify.config()['createUser'];
                let createdUser;
                if ($.isFunction(createUser)) {
                    createdUser = decision === null ? createUser() : createUser(decision.userData);
                    createdUser = $.isPlainObject(createdUser) ? createdUser : {};
                } else {
                    createdUser = {};
                }

                // check if we have a Breinify userLookup module
                let userLookUpPlugIn = scope.Breinify.plugins._getCustomization(dependencyScope.BreinifyConfig.CONSTANTS.CUSTOMER_PLUGIN_USER_LOOKUP);
                let userLookupResult;
                if (userLookUpPlugIn === null || !$.isFunction(userLookUpPlugIn.get)) {
                    userLookupResult = {};
                } else {
                    userLookupResult = decision === null ? userLookUpPlugIn.get() : userLookUpPlugIn.get(decision.userData);
                    userLookupResult = $.isPlainObject(userLookupResult) ? userLookupResult : {};
                }

                return BreinifyUtil.consent.filterUser(
                    $.extend(true, {}, createdUser, defaultUser, userLookupResult, user), decision);
            },

            /**
             * Returns the session-entry referrer information for the current page.
             *
             * The entry URL and referrer remain unchanged for the lifetime of the
             * session. The distance increases whenever a different page URL is observed
             * and does not increase when multiple requests create a user while the URL
             * remains unchanged.
             *
             * @param {string} sessionId current Breinify session identifier
             * @returns {Object|null}
             */
            getReferrerData: function (sessionId) {
                if (!_private.consent.storageAllowed('x-breinify-rfr', 'read') ||
                    scope.Breinify.config()['handleReferrer'] !== true) {
                    return null;
                }

                const referrerKey = BreinifyUtil.cookies.referrerKey;
                const currentReferrer = BreinifyUtil.isNonEmptyString(document.referrer);
                const currentHistory = BreinifyUtil.dataSanitizer.sanitizeReferrerHistory({
                    sessionId: sessionId,
                    entryUrl: window.location.href,
                    entryReferrer: currentReferrer,
                    lastUrl: window.location.href,
                    distance: 0
                });
                if (currentHistory === null) {
                    this.referrerData = null;
                    this.referrerDataResolved = false;
                    this.referrerUrl = null;
                    ['local', 'session', 'memory'].forEach(function (type) {
                        try {
                            BreinifyUtil.storage.removeItem(type, referrerKey);
                        } catch (error) {
                            // an unavailable store must not prevent cleanup of the other stores
                        }
                    });
                    try {
                        BreinifyUtil.cookie.reset(referrerKey);
                    } catch (error) {
                        // blocked cookies must not restore rejected history
                    }
                    return null;
                }
                const currentUrl = currentHistory.lastUrl;
                if (!BreinifyUtil.dataSanitizer.hasReferrerSanitizer() && this.referrerDataResolved === true &&
                    this.referrerSessionId === sessionId && this.referrerUrl === currentUrl) {
                    return this.referrerData;
                }

                let storedReferrerData = null;
                let storedValue = null;
                if (_private.storage.getIdentifierStorage().check(referrerKey, true)) {
                    storedValue = BreinifyUtil.isNonEmptyString(_private.storage.getIdentifierStorage().get(referrerKey, true));
                    if (storedValue !== null) {
                        try {
                            const parsed = JSON.parse(storedValue);
                            storedReferrerData = BreinifyUtil.dataSanitizer.sanitizeReferrerHistory(parsed);
                        } catch (error) {
                            storedReferrerData = null;
                        }
                    }
                }

                /*
                 * Sanitize saved history before reusing it, including records written before this
                 * customization was registered. Compare sanitized URLs to avoid counting a stripped
                 * tracking parameter as a new page on every request.
                 */
                if (!$.isPlainObject(storedReferrerData) || storedReferrerData.sessionId !== sessionId ||
                    BreinifyUtil.isNonEmptyString(storedReferrerData.entryUrl) === null ||
                    BreinifyUtil.isNonEmptyString(storedReferrerData.lastUrl) === null ||
                    (storedReferrerData.entryReferrer !== null &&
                        BreinifyUtil.isNonEmptyString(storedReferrerData.entryReferrer) === null) ||
                    !Number.isInteger(storedReferrerData.distance) || storedReferrerData.distance < 0) {
                    storedReferrerData = currentHistory;
                } else if (storedReferrerData.lastUrl !== currentUrl) {
                    storedReferrerData.lastUrl = currentUrl;
                    storedReferrerData.distance++;
                }

                const sanitizedJson = JSON.stringify(storedReferrerData);
                if (storedValue !== sanitizedJson) {
                    const domain = BreinifyUtil.cookie.domain();
                    _private.storage.getIdentifierStorage().set(referrerKey, sanitizedJson, null, true, domain);
                }
                this.referrerData = {
                    entryUrl: storedReferrerData.entryUrl,
                    entryReferrer: storedReferrerData.entryReferrer,
                    distance: storedReferrerData.distance
                };
                this.referrerDataResolved = true;
                this.referrerSessionId = sessionId;
                this.referrerUrl = currentUrl;
                return this.referrerData;
            },

            getBrowserId: function () {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                let cookie = BreinifyUtil.cookies.browserId;
                if (this.browserId !== null) {
                    // nothing to do
                } else if (_private.storage.getIdentifierStorage().check(cookie, false)) {
                    this.browserId = _private.storage.getIdentifierStorage().get(cookie, false);
                } else {
                    this.browserId = BreinifyUtil.uuid();
                    _private.storage.getIdentifierStorage().set(cookie, this.browserId, 10 * 365, true, BreinifyUtil.cookie.domain());
                }

                return this.browserId;
            },

            getSessionId: function () {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                let cookie = BreinifyUtil.cookies.sessionId;

                if (this.sessionId !== null) {
                    // nothing to do
                } else if (_private.storage.getIdentifierStorage().check(cookie, true)) {
                    this.sessionId = _private.storage.getIdentifierStorage().get(cookie, true);
                } else {
                    this.resetSessionId(false);
                }

                return this.sessionId;
            },

            getMarkerSessionId: function () {
                const decision = BreinifyUtil.consent.getDecision('activities');
                if (decision !== null && !decision.userData.profile) {
                    return null;
                }

                let markerSessionId = BreinifyUtil.loc.param('br-msid');
                if (typeof markerSessionId === 'string' && markerSessionId.trim() !== '') {
                    return markerSessionId;
                } else {
                    return null;
                }
            },

            resetSessionId: function (reset) {
                if (!_private.consent.storageAllowed('x-breinify-bid', 'read')) {
                    this.browserId = null;
                    this.sessionId = null;
                    return BreinifyUtil.uuid();
                }
                if (reset === true || BreinifyUtil.isEmpty(this.sessionId)) {
                    this.sessionId = BreinifyUtil.uuid();
                }

                let cookie = BreinifyUtil.cookies.sessionId;
                _private.storage.getIdentifierStorage().set(cookie, this.sessionId, null, true, BreinifyUtil.cookie.domain());

                return this.sessionId;
            }
        },

        google: {
            checkAgainDurationInMs: 100,
            checkMaxDurationInMs: 10000,
            _initialPush: null,
            dataLayerEventListener: {},

            addDataLayerEventListener: function (name, listener, replayExisting, checkTime) {
                const _self = this;

                // check if we have a dataLayer available
                if (!$.isArray(window.dataLayer) || !$.isFunction(window.dataLayer.push)) {
                    checkTime = typeof checkTime === 'number' ? checkTime : 0;

                    // we are done and give up
                    if (checkTime > _self.checkMaxDurationInMs) {
                        return;
                    }

                    // if we do not have it yet, we try again in a bit
                    setTimeout(function () {
                        _self.addDataLayerEventListener(name, listener, replayExisting, checkTime + _self.checkAgainDurationInMs);
                    }, _self.checkAgainDurationInMs);

                    return;
                }

                // override the existing listener (next event will be sent to this name)
                _self.dataLayerEventListener[name] = listener;

                // we added the listener but existing events are not pushed, so let's do it, if requested
                if (replayExisting === true) {
                    for (let i = 0; i < window.dataLayer.length; i++) {
                        let oldEvent = window.dataLayer[i];
                        _self._handleEvent(name, listener, oldEvent);
                    }
                }

                // if we already are initialized we can stop, the listener will be handled in the loop
                if (_self._initialPush !== null) {
                    return;
                }

                // keep the original push function
                _self._initialPush = window.dataLayer.push;

                // set a proxy push method
                window.dataLayer.push = function (event) {

                    // trigger the current implementation
                    try {
                        _self._initialPush.call(window.dataLayer, event);
                    } catch (e) {
                        // we ignore any error on the inital push
                    }

                    // trigger the event listeners
                    for (let name in _self.dataLayerEventListener) {
                        if (!_self.dataLayerEventListener.hasOwnProperty(name)) {
                            continue;
                        }

                        // trigger the listening
                        let instance = _self.dataLayerEventListener[name];
                        _self._handleEvent(name, instance, event);
                    }
                };
            },

            _handleEvent: function (name, instance, event) {

                try {
                    if ($.isFunction(instance)) {
                        instance.call(event, name, event);
                    } else if ($.isPlainObject(instance) && $.isFunction(instance.handle)) {
                        if (!$.isFunction(instance.filter) || instance.filter.call(event, name, event) === true) {
                            instance.handle.call(event, name, event);
                        }
                    }
                } catch (e) {
                    console.error('failed to handle event: ' + event, e);
                }
            }
        },

        events: {
            observerInterval: null,
            observables: {},

            click: function (selector, func, onlyOnce) {
                if ($.isFunction(func)) {
                    onlyOnce = typeof onlyOnce === 'boolean' ? onlyOnce : false;

                    if (onlyOnce) {
                        $(selector).one('click', func);
                    } else {
                        $(selector).click(func);
                    }
                }
            },

            pageloaded: function (func) {
                if ($.isFunction(func)) {
                    $(document).ready(func);
                }
            },

            observeDomChange: function (selector, callback) {
                const _self = this;

                let id = BreinifyUtil.uuid();
                this.observables[id] = {
                    selector: selector,
                    callback: typeof callback === 'function' ? callback : null
                };

                if (this.observerInterval === null) {
                    this.observerInterval = setInterval(function () {
                        $.each(_self.observables, function (elId, elParams) {
                            let elSelector = elParams.selector;
                            let elCallback = elParams.callback;

                            $(elSelector).each(function () {
                                let $el = $(this);

                                if ($el.attr('data-brnfy-observation-triggered') !== 'true') {
                                    $el.attr('data-brnfy-observation-triggered', 'true');

                                    if (elCallback !== null) {
                                        elCallback($el);
                                    }
                                }
                            });
                        });
                    }, 50);
                }

                return id;
            },

            removeAllDomObserver: function () {
                this.observables = {};
                clearInterval(this.observerInterval);
                this.observerInterval = null;
            },

            removeDomObserver: function (id) {
                delete this.observables[id];

                // if empty let's clean up
                if ($.isEmptyObject(this.observables)) {
                    clearInterval(this.observerInterval);
                    this.observerInterval = null;
                }
            }
        },

        select: function (cssSelector, childSelector, directChild) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);
            directChild = typeof directChild === 'boolean' ? directChild : false;

            if (directChild) {
                return $el.children(childSelector);
            } else {
                return $el.find(childSelector);
            }
        },

        texts: function (cssSelector, excludeChildren) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);
            excludeChildren = typeof excludeChildren === 'boolean' ? excludeChildren : true;

            let result = [];
            if ($el.length !== 0) {

                $el.each(function () {
                    let content = null;
                    let contentEls = $(this).contents();

                    if (contentEls.length === 0) {
                        content = _private.append(content, _private.determineText(this, excludeChildren));
                    } else {
                        contentEls.each(function () {
                            content = _private.append(content, _private.determineText(this, excludeChildren));
                        });
                    }

                    if (typeof content === 'string') {

                        // remove any multiple spaces
                        content = content.replace(/ ( )+/g, ' ');
                        // remove whitespaces at the start or the end of a line
                        content = content.replace(/(^ +)|( +$)/gm, '');
                        // remove any multiple newlines
                        content = content.replace(/\n(\n)+/g, '\n');
                        content = content.trim();

                        // add the modified result
                        result.push(content);
                    }
                });
            }

            return result;
        },

        text: function (cssSelector, excludeChildren) {
            let texts = this.texts(cssSelector, excludeChildren);
            if (texts.length === 0) {
                return '';
            } else {
                return texts.join('');
            }
        },

        setText: function (cssSelector, text) {
            let $el = cssSelector instanceof $ ? cssSelector : $(cssSelector);

            if ($el.is('input')) {
                $el.val(text);
            } else {
                $el.text(text);
            }
        },

        /**
         * Creates an MD5 hash for general-purpose uses such as activity deduplication.
         * MD5 email is no longer a supported user identifier.
         *
         * @param value the value to be hashed
         * @returns {string|null} the hashed value, or null if the value was null
         */
        md5: function (value) {
            if (value === null) {
                return null;
            }

            //noinspection JSUnresolvedVariable,JSUnresolvedFunction
            return CryptoJS.MD5(value).toString();
        },

        /**
         * Generates a uuid, thanks to
         * http://stackoverflow.com/questions/105034/create-guid-uuid-in-javascript
         *
         * @returns {string} a generated UUID
         */
        uuid: function () {
            return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                let r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
                return v.toString(16);
            });
        },

        /**
         * Checks if the passed value is empty, i.e., is an empty string (trimmed), an empty object, undefined or null.
         * @param val {*} the value to be checked
         * @returns {boolean} true if the value is empty, otherwise false
         */
        isEmpty: function (val) {
            if (val === null) {
                return true;
            }

            let type = typeof val;
            if ('undefined' === type) {
                return true;
            } else if ('object' === type && $.isEmptyObject(val)) {
                return true;
            } else {
                return 'string' === type && '' === val.trim();
            }
        },

        /**
         * Removes quotes from a string, e.g., "Test" => Test
         * @param str the string to remove the quotes from
         * @param {boolean} inclSingle can be true if also single quotes like ' should be removed, be careful something like "Test' would end up to be Test
         * @returns {*} if the passed value is not a string, this value will be returned, otherwise the trimmed str, without any surrounding quotes will be returned
         */
        trimQuotes: function (str, inclSingle) {
            if (str === null || typeof str !== 'string') {
                return str;
            }

            let quotes = inclSingle === true ? '["\']' : '["]';
            let regEx = '^' + quotes + '(.*)' + quotes + '$';
            return str.replace(new RegExp(regEx), '$1');
        },

        ensureSimpleObject: function (obj) {
            if (obj == null) {
                return {};
            } else if (!$.isPlainObject(obj)) {
                return {};
            }

            let cleanedObj = {};
            $.each(obj, function (key, value) {
                let type = typeof value;

                if (value === null || type === 'boolean' || type === 'string' || type === 'number') {
                    cleanedObj[key] = value;
                } else if ($.isArray(value)) {

                    let globalArrType = null;
                    let cleanedArr = [];
                    for (let i = 0; i < value.length; i++) {
                        let arrValue = value[i];
                        let arrType = typeof arrValue;

                        if (
                            // we have a null value
                            arrValue === null ||
                            // or we have an invalid value
                            (arrType !== 'boolean' && arrType !== 'string' && arrType !== 'number') ||
                            // or we have a type that does not match
                            (globalArrType !== null && globalArrType !== arrType)
                        ) {

                            // replace or use the existing null
                            cleanedArr.push(null);
                        } else {

                            // otherwise we have a valid value
                            globalArrType = arrType;
                            cleanedArr.push(arrValue);
                        }
                    }

                    cleanedObj[key] = cleanedArr;
                } else {
                    cleanedObj[key] = null;
                }
            });

            return cleanedObj;
        },

        isSimpleObject: function (obj) {
            if (obj == null) {
                return true;
            } else if (!$.isPlainObject(obj)) {
                return false;
            }

            // check the values of the object
            let result = true;
            $.each(obj, function (key, value) {
                let type = typeof value;
                if (value === null || type === 'boolean' || type === 'string' || type === 'number') {
                    return true;
                } else if ($.isArray(value)) {

                    let globalArrayType = null;
                    $.each(value, function (idx, arrayValue) {
                        let arrayType = typeof arrayValue;

                        if (arrayValue === null) {
                            return true;
                        } else if (arrayType !== 'boolean' && arrayType !== 'string' && arrayType !== 'number') {
                            result = false;
                        } else if (globalArrayType === null) {
                            globalArrayType = arrayType;
                        } else if (globalArrayType !== arrayType) {
                            result = false;
                        }
                        return result;
                    });
                } else {
                    result = false;
                }

                return result;
            });

            return result;
        },

        /**
         * Method to create a valid current unix timestamp.
         * @returns {number} the current unix timestamp (based on the system time)
         */
        unixTimestamp: function () {
            return Math.floor(new Date().getTime() / 1000);
        },

        /**
         * Method to get the current timezone of the user.
         *
         * @returns {string|null} the current timezone or null if it cannot be determined
         */
        timezone: function () {
            try {
                const intlTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
                if (typeof intlTimezone === 'string' && intlTimezone.trim() !== '') {
                    return intlTimezone;
                }
            } catch (e) {
                // ignore and try fallback
            }

            try {
                const timezone = jstz();
                return timezone && typeof timezone.timezone_name === 'string' && timezone.timezone_name.trim() !== '' ? timezone.timezone_name : null;
            } catch (e) {
                return null;
            }
        },

        /**
         * Gets the local date and time of the user. The method is based on the toString method of the Date instance.
         * @returns {string} the current local date and time
         */
        localDateTime: function () {
            return new Date().toString();
        },

        /**
         * Method wrapping up the toLocaleString functionality from JavaScript utilizing by default and fallback the
         * `UTC` timezone.
         * @param date {Date} the date to format
         * @param additional additional parameters passed to the toLocaleString method
         * @returns {string} by default a formatted MM/dd/yyyy is returned, which can be modified by the passed
         * additional parameters
         */
        localString: function (date, additional) {
            let defaultPayload = {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour12: false,
                timeZone: 'UTC'
            };

            // some browser don't support other timeZones
            try {
                return date.toLocaleString('en-US', $.extend(defaultPayload, additional));
            } catch (e) {
                return date.toLocaleString('en-US', defaultPayload);
            }
        },

        deleteNullProperties: function (input) {
            if (!$.isPlainObject(input)) {
                return input;
            }

            for (let property in input) {
                if (input.hasOwnProperty(property)) {
                    if (input[property] === null) {
                        delete input[property];
                    } else if ($.isPlainObject(input[property])) {
                        this.deleteNullProperties(input[property]);
                        if ($.isEmptyObject(input[property])) {
                            delete input[property];
                        }
                    } else {
                        // nothing to do
                    }
                }
            }
        },

        getNestedByPath: function (obj, path) {
            let paths = typeof path === 'string' ? path.split('.') : [];
            for (let pos = 0; pos < paths.length; pos++) {
                if (!$.isPlainObject(obj) || obj === null || typeof obj === 'undefined') {
                    return null;
                }

                let property = paths[pos];
                if (!obj.hasOwnProperty(property)) {
                    return null;
                } else {
                    obj = obj[property];
                }
            }

            if (typeof obj === 'undefined') {
                return null;
            } else {
                return obj;
            }
        },

        getNested: function (obj /*, level1, level2, ... levelN*/) {
            for (let pos = 1; pos < arguments.length; pos++) {
                if (!$.isPlainObject(obj) || obj === null || typeof obj === 'undefined') {
                    return null;
                }

                let property = arguments[pos];
                if (!obj.hasOwnProperty(property)) {
                    return null;
                } else {
                    obj = obj[property];
                }
            }

            if (typeof obj === 'undefined') {
                return null;
            } else {
                return obj;
            }
        },

        endsWith: function (str, suffix) {
            if (str === null && suffix === null) {
                return true;
            } else if (typeof str === 'undefined' && typeof suffix === 'undefined') {
                return true;
            } else if (typeof str !== 'string' || typeof suffix !== 'string') {
                return false;
            } else {
                return str.indexOf(suffix, str.length - suffix.length) !== -1;
            }
        },

        bindjQueryPlugins: function (plugins, jQuery) {
            if (!$.isPlainObject(plugins)) {
                return;
            } else if (typeof jQuery === 'undefined') {
                jQuery = $;
            }

            // first we take the windows jQuery
            let wndjQuery = window.jQuery;
            window.jQuery = jQuery;

            $.each(plugins, function (key, plugin) {
                if ($.isFunction(plugin)) {

                    // the https://learn.jquery.com/plugins/basic-plugin-creation/ indicates that jQuery should
                    // be the expected parameter
                    plugin(jQuery);
                } else {
                    console.error('Unable to load plugin: ' + key);
                }
            });

            window.jQuery = wndjQuery;
        },

        capitalize: function (str) {
            return this.firstLetter(str, false);
        },

        lowerize: function (str) {
            return this.firstLetter(str, true);
        },

        firstLetter: function (str, toLowerCase) {
            if (typeof str !== 'string') {
                return str;
            } else if (str.length === 0) {
                return '';
            } else if (str.length === 1) {
                return toLowerCase === true ? str.toLowerCase() : str.toUpperCase();
            } else {
                let firstLetter = str.charAt(0);
                return (toLowerCase === true ? firstLetter.toLowerCase() : firstLetter.toUpperCase()) + str.substring(1, str.length);
            }
        },

        toNumber: function (value) {
            if (typeof value === 'string') {
                return _private.parseNumber(value);
            } else if (typeof value === 'number') {
                return value;
            } else {
                return NaN;
            }
        },

        isNonEmptyString: function (value) {
            return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
        },

        toPrice: function (price) {
            const nrPrice = this.toNumber(price);
            return typeof nrPrice !== 'number' || isNaN(nrPrice) ? null : +(nrPrice.toFixed(2));
        },

        /**
         * Formats an integer duration using the flat settings supported by the SpEL duration formatter.
         * Defaults: hours through seconds, d/h/min/s/ms labels, a space between components, omitted zero
         * components, and en_US locale. Labels are literal suffixes, including any leading spaces.
         * Optional labelDay/Hour/Minute/Second/Millisecond suffixes apply to components of magnitude one;
         * omitted or null singular labels fall back to the existing plural-named labels.
         * Input units range from days through nanoseconds; output bounds range from days through milliseconds.
         * Remainders below the smallest unit are truncated toward zero. Zero uses the smallest unit;
         * negative values use one leading minus sign unless truncation produces zero.
         * Returns null for invalid inputs/settings or unsafe integer conversion. Does not mutate settings.
         *
         * @param {number} value A safe integer in the supplied unit.
         * @param {string} unit A case-insensitive plural unit name, e.g. minutes.
         * @param {Object} [settings] Flat overrides; null uses defaults. Null/empty locale uses the browser locale.
         * @returns {string|null} Plain text, without HTML or recipe-specific zero handling.
         */
        formatDuration: function (value, unit, settings) {
            if (!Number.isSafeInteger(value) || typeof unit !== 'string' ||
                (settings != null && !$.isPlainObject(settings))) {
                return null;
            }

            const cfg = Object.assign({
                largestUnit: 'hours',
                smallestUnit: 'seconds',
                labelDays: 'd',
                labelHours: 'h',
                labelMinutes: 'min',
                labelSeconds: 's',
                labelMilliseconds: 'ms',
                unitSeparator: ' ',
                omitZeroUnits: true,
                locale: 'en_US'
            }, settings);
            const units = ['days', 'hours', 'minutes', 'seconds', 'milliseconds', 'microseconds', 'nanoseconds'];
            const factors = [86400000000000, 3600000000000, 60000000000, 1000000000, 1000000, 1000, 1];
            const labels = [cfg.labelDays, cfg.labelHours, cfg.labelMinutes, cfg.labelSeconds, cfg.labelMilliseconds];
            const singularLabels = [cfg.labelDay, cfg.labelHour, cfg.labelMinute, cfg.labelSecond, cfg.labelMillisecond];
            const input = units.indexOf(unit.trim().toLowerCase());
            const first = typeof cfg.largestUnit === 'string' ? units.indexOf(cfg.largestUnit.trim().toLowerCase()) : -1;
            const last = typeof cfg.smallestUnit === 'string' ? units.indexOf(cfg.smallestUnit.trim().toLowerCase()) : -1;
            if (input < 0 || first < 0 || last < first || last > 4 ||
                typeof cfg.unitSeparator !== 'string' || typeof cfg.omitZeroUnits !== 'boolean') {
                return null;
            }
            for (let i = first; i <= last; i++) {
                if (typeof labels[i] !== 'string' ||
                    (singularLabels[i] != null && typeof singularLabels[i] !== 'string')) {
                    return null;
                }
            }

            let locale;
            if (cfg.locale !== null && cfg.locale !== '') {
                if (typeof cfg.locale !== 'string') {
                    return null;
                }
                locale = cfg.locale.replace(/_/g, '-');
            }
            let numberFormat;
            try {
                numberFormat = new Intl.NumberFormat(locale, {maximumFractionDigits: 0});
            } catch (e) {
                return null;
            }

            // convert directly to the smallest output unit to avoid unnecessary intermediate overflow
            const magnitude = Math.abs(value);
            let remaining;
            if (input <= last) {
                remaining = magnitude * (factors[input] / factors[last]);
            } else {
                const divisor = factors[last] / factors[input];
                remaining = (magnitude - magnitude % divisor) / divisor;
            }
            if (!Number.isSafeInteger(remaining)) {
                return null;
            }
            const negative = value < 0 && remaining > 0;
            const parts = [];
            for (let i = first; i <= last; i++) {
                const factor = factors[i] / factors[last];
                const remainder = remaining % factor;
                const amount = (remaining - remainder) / factor;
                remaining = remainder;
                if (amount > 0 || !cfg.omitZeroUnits || (i === last && parts.length === 0)) {
                    const label = amount === 1 && singularLabels[i] != null ? singularLabels[i] : labels[i];
                    parts.push(numberFormat.format(amount) + label);
                }
            }
            return (negative ? '-' : '') + parts.join(cfg.unitSeparator);
        },

        /**
         * Formats a typed value as plain text, independently of any placeholder or rendering plugin.
         * Supports number, percent, currency, upper, lower, and join. Options are formatter-specific:
         * locale, decimalPlaces (0-20), currency (explicit three-letter code), or separator (explicit string).
         * Valid options with a null/undefined value return null. Invalid inputs/options throw TypeError or
         * RangeError. No coercion, HTML escaping, token parsing, or mutation of the input is performed.
         *
         * @param {*} value The original typed value.
         * @param {string} formatter The formatter name.
         * @param {Object} [options] Formatting options; omitted locale uses the browser's default locale.
         * @returns {string|null} Plain text, or null for an absent value.
         */
        formatValue: function (value, formatter, options) {
            if (typeof formatter !== 'string') {
                throw new TypeError('The value formatter must be a string.');
            }
            const settings = typeof options === 'undefined' ? {} : options;
            _private.validateFormatOptions(formatter, settings);

            if (value === null || typeof value === 'undefined') {
                return null;
            } else if (formatter === 'number' || formatter === 'percent' || formatter === 'currency') {
                return _private.formatNumericValue(value, formatter, settings);
            } else if (formatter === 'join') {
                return _private.formatJoinedValue(value, settings.separator);
            } else if (typeof value !== 'string') {
                throw new TypeError('Case formatting requires a string.');
            } else if (formatter === 'upper') {
                return value.toLocaleUpperCase(settings.locale);
            } else {
                return value.toLocaleLowerCase(settings.locale);
            }
        },

        /**
         * Safe, own-property-only placeholder resolution. Rendering is plain text and never evaluates code.
         * Unqualified tokens such as the recommendation renderer's %%name%% are deliberately left untouched.
         */
        placeholders: {
            /**
             * Copies and freezes JSON-shaped data so later observations cannot change an execution's values.
             */
            snapshot: function (value, depth) {
                depth = depth || 0;
                if (depth > 16) throw new Error('Placeholder data exceeds the supported nesting depth.');
                if (value === null || typeof value === 'string' || typeof value === 'boolean' ||
                    typeof value === 'number' && Number.isFinite(value)) return value;
                const array = Array.isArray(value);
                if (!array && !$.isPlainObject(value)) throw new Error('Placeholder data must be JSON-shaped.');
                const copy = array ? [] : Object.create(null);
                Object.keys(value).forEach(function (key) {
                    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                        throw new Error('Forbidden placeholder property.');
                    }
                    copy[key] = this.snapshot(value[key], depth + 1);
                }, this);
                return Object.freeze(copy);
            },

            has: function (text) {
                return typeof text === 'string' && /%%\s*[A-Za-z_$][\w$]*\./.test(text);
            },

            read: function (context, path) {
                if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z0-9_$]+)+$/.test(path)) {
                    throw new Error('Invalid placeholder path: ' + path);
                }
                const parts = path.split('.');
                let value = context;
                for (let i = 0; i < parts.length; i++) {
                    const key = parts[i];
                    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
                        throw new Error('Forbidden placeholder path: ' + path);
                    } else if (value === null || typeof value !== 'object' ||
                        !Object.prototype.hasOwnProperty.call(value, key)) {
                        return undefined;
                    }
                    value = value[key];
                }
                return value;
            },

            /**
             * Parses a single formatter without expression evaluation or implicit coercion of its arguments.
             */
            format: function (value, expression) {
                const match = /^(number|percent)(?::([0-9]+))?$/.exec(expression);
                if (match) {
                    const options = match[2] === undefined ? {} : {decimalPlaces: Number(match[2])};
                    return BreinifyUtil.formatValue(value, match[1], options);
                }
                const currency = /^currency:([A-Za-z]{3})(?::([0-9]+))?$/.exec(expression);
                if (currency) {
                    const options = {currency: currency[1]};
                    if (currency[2] !== undefined) options.decimalPlaces = Number(currency[2]);
                    return BreinifyUtil.formatValue(value, 'currency', options);
                } else if (expression === 'upper' || expression === 'lower') {
                    return BreinifyUtil.formatValue(value, expression);
                } else if (expression.indexOf('join:') === 0) {
                    const separator = JSON.parse(expression.substring(5));
                    return BreinifyUtil.formatValue(value, 'join', {separator: separator});
                }
                throw new Error('Invalid placeholder formatter: ' + expression);
            },

            render: function (text, context) {
                if (!this.has(text)) return text;
                const rendered = text.replace(/%%([\s\S]*?)%%/g, function (token, expression) {
                    if (!/^\s*[A-Za-z_$][\w$]*\./.test(expression)) return token;
                    const separator = expression.indexOf('|');
                    const path = (separator === -1 ? expression : expression.substring(0, separator)).trim();
                    const value = this.read(context, path);
                    if (value === null || value === undefined) {
                        const error = new Error('Unavailable placeholder: ' + path);
                        error.placeholderPath = path;
                        throw error;
                    }
                    if (separator !== -1) {
                        return this.format(value, expression.substring(separator + 1).trim());
                    } else if (typeof value === 'string' || typeof value === 'boolean' ||
                        typeof value === 'number' && Number.isFinite(value)) {
                        return String(value);
                    }
                    throw new Error('Placeholder requires an explicit formatter: ' + path);
                }.bind(this));
                // do not inspect replacement values: they may themselves legitimately contain token-like text
                if (/%%\s*[A-Za-z_$][\w$]*\.[^%]*$/.test(text)) {
                    throw new Error('Unterminated placeholder.');
                }
                return rendered;
            }
        },

        formatPrice: function (price, settings) {
            settings = !$.isPlainObject(settings) ? {} : settings;
            settings.locales = typeof settings.locales === 'string' ? settings.locales : 'en-US';
            settings.symbol = typeof settings.symbol === 'string' ? settings.symbol : '$';
            settings.symbolPosition = typeof settings.symbolPosition === 'string' ? settings.symbolPosition : 'prefix';

            let value;
            try {
                if (price === null) {
                    return null;
                } else if (typeof price === 'number') {
                    value = price;
                } else if (/\d+(?:\.\d+)?/.test(price)) {
                    value = parseFloat(price);
                } else {
                    value = Number(price);
                    if (isNaN(value)) {
                        return null;
                    }
                }

                value = value.toLocaleString(settings.locales, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                });
            } catch (e) {
                value = this.toPrice(price);
            }

            if (settings.symbolPosition === 'prefix') {
                return settings.symbol + value;
            } else if (settings.symbolPosition === 'suffix') {
                return value + settings.symbol;
            } else {
                return value;
            }
        },

        toInteger: function (integer) {
            const nrInteger = this.toNumber(integer);
            return typeof nrInteger !== 'number' || isNaN(nrInteger) ? null : +(nrInteger.toFixed(0));
        },

        extend: function () {
            for (let i = 1; i < arguments.length; i++) {
                for (let key in arguments[i]) {
                    if (arguments[i].hasOwnProperty(key)) {
                        let val = arguments[i][key];
                        if (val === null || typeof val === 'undefined') {
                            // do nothing
                        } else if ($.isPlainObject(val)) {
                            arguments[0][key] = this.extend({}, arguments[0][key], val);
                        } else {
                            arguments[0][key] = val;
                        }
                    }
                }
            }
            return arguments[0];
        },

        /**
         * Checks if two objects/variables are equal. The equality is a deep comparison and
         * assumes that arrays do not have to be equally sorted (i.e., [1, 2, 3] == [2, 1, 3]).
         *
         * @param o1 the first object
         * @param o2 the second object
         * @returns {boolean} returns true if o1 == o2, otherwise false
         */
        equals: function (o1, o2) {

            // check if they are the same reference, both undefined, or both null
            if (o1 === o2) {
                return true;
            } else if ($.isArray(o1) && $.isArray(o2)) {
                if (o1.length !== o2.length) {
                    return false;
                }

                // create a copy of obj2 to avoid modifying the original
                const obj2Copy = [...o2];

                // iterate over the arrays to search for an equal entry
                for (let i = 0; i < o1.length; i++) {
                    const obj1 = o1[i];

                    let index = -1;
                    for (let k = 0; k < obj2Copy.length; k++) {
                        const obj2 = obj2Copy[k];
                        if (this.equals(obj1, obj2)) {
                            index = k;
                        }
                    }

                    // if we could not find the item, the arrays are not equal
                    if (index === -1) {
                        return false;
                    } else {
                        // remove the found element from p2Copy
                        obj2Copy.splice(index, 1);
                    }
                }

                // if we reached this point, the obj2Copy must be empty and the arrays are equal
                return obj2Copy.length === 0;
            } else if ($.isPlainObject(o1) && $.isPlainObject(o2)) {
                const keys1 = Object.keys(o1);
                const keys2 = Object.keys(o2);
                if (keys1.length !== keys2.length) {
                    return false;
                }

                // recursively check each key-value pair
                for (const key of keys1) {
                    if ($.inArray(key, keys2) === -1 || !this.equals(o1[key], o2[key])) {
                        return false;
                    }
                }

                return true;
            } else {
                return false;
            }
        },

        storage: {
            isPurpose: function (feature) {
                return _private.consent.isStoragePurpose(feature);
            },

            register: function (name, feature) {
                _private.consent.validateFeature(feature);
                _private.consent.storageFeatures[String(name)] = feature;
            },

            isAllowed: function (name, mode) {
                return _private.consent.storageAllowed(name, mode === 'write' ? 'write' : 'read');
            },

            splitTestDataInstanceName: 'split-test-data',
            instance: null,

            /**
             * Returns a synchronous storage handle whose operations use the shared access methods.
             * Accepts one type or an ordered preference of local, session, and memory backends.
             * Preferences select one available backend; later operation failures are propagated without fallback.
             */
            getStorage: function (type) {
                const state = _private.storage;
                type = state.select(type);
                state.resolve(type);
                if (!Object.prototype.hasOwnProperty.call(state.handles, type)) {
                    state.handles[type] = {
                        get length() {
                            return BreinifyUtil.storage.keys(type).length;
                        },
                        key: function (index) {
                            return BreinifyUtil.storage.keys(type)[index] || null;
                        },
                        getItem: function (name) {
                            return BreinifyUtil.storage.getItem(type, name);
                        },
                        setItem: function (name, value) {
                            BreinifyUtil.storage.setItem(type, name, value);
                        },
                        getJson: function (name, fallback) {
                            return arguments.length >= 2
                                ? BreinifyUtil.storage.getJson(type, name, fallback)
                                : BreinifyUtil.storage.getJson(type, name);
                        },
                        setJson: function (name, value) {
                            BreinifyUtil.storage.setJson(type, name, value);
                        },
                        removeItem: function (name) {
                            BreinifyUtil.storage.removeItem(type, name);
                        },
                        clear: function () {
                            const store = state.resolve(type);
                            store.clear();
                        }
                    };
                }
                return state.handles[type];
            },

            getItem: function (type, name) {
                if (!_private.consent.storageAllowed(name, 'read')) {
                    return null;
                }
                const store = _private.storage.resolve(type);
                return store.getItem(name);
            },

            setItem: function (type, name, value) {
                if (!_private.consent.storageAllowed(name, 'write')) {
                    return;
                }
                const store = _private.storage.resolve(type);
                store.setItem(name, value);
            },

            /**
             * Reads JSON without changing valid values. Missing entries return the supplied fallback or null.
             * Read and parse errors are thrown unless a third argument supplies an explicit fallback.
             */
            getJson: function (type, name, fallback) {
                const hasFallback = arguments.length >= 3;
                try {
                    const json = this.getItem(type, name);
                    return json === null ? (hasFallback ? fallback : null) : JSON.parse(json);
                } catch (error) {
                    if (hasFallback) {
                        return fallback;
                    } else {
                        throw error;
                    }
                }
            },

            /**
             * Serializes a value before writing. Serialization and storage errors are propagated.
             */
            setJson: function (type, name, value) {
                const json = JSON.stringify(value);
                if (typeof json !== 'string') {
                    throw new TypeError('The storage value cannot be serialized as JSON.');
                }
                this.setItem(type, name, json);
            },

            removeItem: function (type, name) {
                const store = _private.storage.resolve(type);
                store.removeItem(name);
            },

            keys: function (type) {
                const store = _private.storage.resolve(type);
                const keys = [];
                for (let i = 0; i < store.length; i++) {
                    const key = store.key(i);
                    if (key !== null && _private.consent.storageAllowed(key, 'read')) {
                        keys.push(key);
                    }
                }
                return keys;
            },

            /**
             * Returns a snapshot of key/value pairs, optionally filtered by prefix and decoded as JSON.
             * The optional filter receives each matching key before its value is read.
             * JSON read errors use options.fallback only when that property is explicitly supplied.
             */
            entries: function (type, options, filter) {
                const settings = typeof options === 'undefined' ? {} : options;
                if (!$.isPlainObject(settings) ||
                    (typeof settings.prefix !== 'undefined' && typeof settings.prefix !== 'string') ||
                    (typeof settings.json !== 'undefined' && typeof settings.json !== 'boolean')) {
                    throw new TypeError('Storage entries options require a string prefix and a boolean json flag.');
                }
                if (typeof filter !== 'undefined' && typeof filter !== 'function') {
                    throw new TypeError('Storage entries filter must be a function.');
                }

                const _self = this;
                const prefix = typeof settings.prefix === 'string' ? settings.prefix : '';
                const hasFallback = Object.prototype.hasOwnProperty.call(settings, 'fallback');
                return this.keys(type).filter(function (key) {
                    return key.indexOf(prefix) === 0 && (typeof filter === 'undefined' || filter(key));
                }).map(function (key) {
                    let value;
                    if (settings.json === true && hasFallback) {
                        value = _self.getJson(type, key, settings.fallback);
                    } else if (settings.json === true) {
                        value = _self.getJson(type, key);
                    } else {
                        value = _self.getItem(type, key);
                    }
                    return [key, value];
                });
            },

            /**
             * Checks read/write availability on demand without replacing an existing entry.
             * A failed check never selects a different storage location implicitly.
             */
            isAvailable: function (type) {
                const key = 'br-storage-test-' + Date.now() + '-' + Math.random().toString(36).substring(2);
                let written = false;
                let available = false;
                try {
                    this.setItem(type, key, key);
                    written = true;
                    available = this.getItem(type, key) === key;
                } catch (e) {
                    // restricted or full storage is reported as unavailable
                } finally {
                    if (written) {
                        try {
                            this.removeItem(type, key);
                        } catch (e) {
                            available = false;
                        }
                    }
                }
                return available;
            },

            init: function (entries, callback) {
                if (!$.isPlainObject(entries)) {
                    entries = {};
                }

                // check if we already have an instance (init may be called multiple times)
                if (this.instance === null) {

                    try {
                        this.instance = this.getStorage('local');
                    } catch (e) {
                        // preserve the cache's existing in-memory fallback when local storage is inaccessible
                        this.instance = this.getStorage('memory');
                    }
                }

                const _self = this;
                let toBeLoaded = {};
                let loadingStatus = [];
                let counter = 0;
                $.each(entries, function (key, entry) {
                    if (_self.get(key) === null || _self.isExpired(key)) {
                        toBeLoaded[key] = entry;
                        loadingStatus.push(key);
                        counter++;
                    }
                });

                let loaded = [];
                let failed = [];
                $.each(toBeLoaded, function (key, entry) {
                    _self.load(key, entry, function (error, name) {
                        loadingStatus.splice($.inArray(name, loadingStatus), 1);

                        if (error === null) {
                            loaded.push(name);
                        } else {
                            failed.push(name);
                        }

                        if (loadingStatus.length === 0 && $.isFunction(callback)) {
                            callback(null, {
                                loaded: loaded,
                                failed: failed
                            });
                        }
                    });
                });

                // if nothing was loaded still trigger
                if (counter === 0 && loadingStatus.length === 0 && $.isFunction(callback)) {
                    callback(null, {
                        loaded: [],
                        failed: []
                    });
                }
            },

            load: function (name, entry, callback) {
                if (!$.isPlainObject(entry) || typeof name !== 'string' || name.trim() === '') {
                    callback(new Error("Invalid type(s): " + JSON.stringify({
                        'name': name,
                        'entry': entry
                    })));
                    return;
                }

                const _self = this;
                let loader = entry.loader;
                let expiresInSec = $.isNumeric(entry.expiresInSec) ? entry.expiresInSec : -1;
                if ($.isFunction(loader)) {
                    loader(function (error, data) {
                        if (error === null) {
                            _self.update(name, expiresInSec, data);
                        }
                        callback(error, name);
                    });
                } else if (typeof entry.values !== 'undefined') {
                    _self.update(name, expiresInSec, entry.values);
                    callback(null, name);
                } else {
                    callback(new Error('No values or loader specified.'));
                }
            },

            createStorableData: function (expiresInSec, data) {
                let now = new Date().getTime();
                return JSON.stringify({
                    'expires': expiresInSec <= 0 ? -1 : now + (expiresInSec * 1000),
                    'created': now,
                    'data': data
                });
            },

            isExpired: function (name) {
                if (this.instance === null || !$.isFunction(this.instance.getItem)) {
                    return true;
                }

                let json = this.instance.getItem('breinify-' + name);
                if (typeof json === 'string') {
                    let storableData = JSON.parse(json);
                    if ($.isPlainObject(storableData)) {
                        return new Date().getTime() > storableData.expires;
                    } else {
                        return true;
                    }
                } else {
                    return true;
                }
            },

            update: function (name, expiresInSec, data) {
                if (this.instance === null || !$.isFunction(this.instance.setItem)) {
                    return;
                }

                this.instance.setItem('breinify-' + name, this.createStorableData(expiresInSec, data));
            },

            getOrWait: function (name, callback, timeout, waitedFor) {
                const _self = this;
                let res = this.get(name);

                if (res !== null) {
                    callback(null, res);
                } else if (waitedFor > timeout) {
                    callback(new Error('Timed Out'), null);
                } else {
                    setTimeout(function () {
                        let newWaitedFor = (typeof waitedFor === 'number' ? waitedFor : 0) + 50;
                        _self.getOrWait(name, callback, timeout, newWaitedFor);
                    }, 50);
                }
            },

            get: function (name) {
                if (this.instance === null || !$.isFunction(this.instance.getItem)) {
                    return null;
                }

                let json = this.instance.getItem('breinify-' + name);
                if (typeof json === 'string') {
                    let storableData = JSON.parse(json);
                    return $.isPlainObject(storableData) ? storableData.data : null;
                } else {
                    return null;
                }
            }
        },

        _jquery: function () {
            return $;
        }
    };

    // preserve identifier formats and select the storage location on first use
    const anonymousIdStorage = {
        cookieStorage: {
            check: function (cookie) {
                return BreinifyUtil.cookie.check(cookie);
            },
            get: function (cookie) {
                return BreinifyUtil.cookie.get(cookie);
            },
            set: function (cookie, value, expiration, secure, domain) {
                BreinifyUtil.cookie.set(cookie, value, expiration, secure, domain);
            }
        },
        browserStorage: {
            check: function (name, session) {
                return this._extractValue(name, session) !== null;
            },
            get: function (name, session) {
                return this._extractValue(name, session);
            },
            set: function (name, value, expiration) {
                if (value === null || typeof value === 'undefined') {
                    BreinifyUtil.storage.removeItem('local', name);
                } else if (expiration === null) {
                    BreinifyUtil.storage.setItem('session', name, value);
                } else if (typeof expiration === 'number' && expiration > 0) {

                    const json = JSON.stringify({
                        v: value,
                        exp: new Date().getTime() + (expiration * 24 * 60 * 60 * 1000)
                    });

                    BreinifyUtil.storage.setItem('local', name, json);
                } else {
                    BreinifyUtil.storage.removeItem('local', name);
                }
            },
            _extractValue: function (name, session) {
                if (session === true) {
                    return BreinifyUtil.storage.getItem('session', name);
                } else {

                    const json = BreinifyUtil.storage.getItem('local', name);
                    try {
                        const obj = JSON.parse(json);

                        if (obj.exp < new Date().getTime() || typeof obj.v === 'undefined' || obj.v === null) {
                            BreinifyUtil.storage.removeItem('local', name);
                            return null;
                        } else {
                            return obj.v;
                        }
                    } catch (e) {
                        return null;
                    }
                }
            }
        }
    };

    // keep the established cookie API and the central storage namespace on the same instance
    BreinifyUtil.storage.cookie = BreinifyUtil.cookie;

    //noinspection JSUnresolvedFunction
    misc.export(dependencyScope, 'BreinifyUtil', BreinifyUtil, true);
}(window, dependencyScope);
