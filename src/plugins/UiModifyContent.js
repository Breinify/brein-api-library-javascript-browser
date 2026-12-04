"use strict";

(function () {
    if (typeof Breinify !== "object") {
        return;
    } else if (Breinify.plugins._isAdded("uiModifyContent")) {
        return;
    }

    const $ = Breinify.UTL._jquery();

    // plugins can roll out independently; an older core must still execute actions that do not use new tokens
    const PLACEHOLDER_TOOLS = Breinify.UTL.placeholders || {
        snapshot: function () { return Object.freeze({}); },
        has: function (text) {
            return typeof text === 'string' && /%%\s*[A-Za-z_$][\w$]*\./.test(text);
        },
        render: function (text) {
            if (this.has(text)) throw new Error('Modify Content placeholders require an updated Breinify core SDK.');
            return text;
        }
    };

    const WEB_EXPERIENCE_SNIPPET_PREFIX = "web-experience:";
    const DEFAULT_DECISION_SERVICE = "webExperienceDecision";
    const DECISION_STORAGE_KEY = "br::wemc::decision";
    const DECISION_STORAGE_VERSION = 2;
    const RANDOM_STORAGE_KEY = "br::wemc::random";
    const RANDOM_STORAGE_VERSION = 1;
    const SUPPRESSION_STORAGE_KEY = "br::wemc::suppression";
    const DECISION_CACHE_SCOPE_PAGE = "PAGE";
    const DECISION_CACHE_SCOPE_SESSION = "SESSION";
    const DECISION_CACHE_SCOPE_PERSISTENT = "PERSISTENT";
    const DECISION_CACHE_SCOPE_MEMORY = "MEMORY";
    const DEFAULT_ACTION_GROUP = "_default";
    const FAILURE_ACTION_GROUP = "_failure";
    const PREVIEW_SPLIT_TEST_TTL_IN_MS = 30 * 60 * 1000;

    const SNIPPET_SETTING_JAVASCRIPT = "js";
    const SNIPPET_SETTING_CSS = "css";
    const SNIPPET_TYPE_JAVASCRIPT = "javascript";
    const SNIPPET_TYPE_CSS = "css";

    const DECISION_STATUS_IDLE = "idle";
    const DECISION_STATUS_PENDING = "pending";
    const DECISION_STATUS_RESOLVED = "resolved";
    const DECISION_STATUS_FAILED = "failed";

    // mirrors Script Creator's ModifyContentIterationValidator.MAX_ITEMS metadata
    const MAX_ITERATION_ITEMS = 100;

    // keeps these values aligned with RenderedElementStatusCodes in brein-common
    const renderedElementStatusCodes = Object.freeze({
        RENDERED: 200,
        NOT_RENDERED: 13000,
        INVALID_CONFIGURATION: 13200,
        RENDERING_FAILED: 500
    });
    const RENDERED_ELEMENT_ACTIVITY_TYPE = "renderedElement";
    const MODIFY_CONTENT_WIDGET_TYPE = "modifyContent";
    const ACTION_TYPE_EXECUTED = "executed";

    /**
     * Shared lifecycle for every advanced JavaScript setting, including the standalone action.
     * Completion feeds the ordinary group outcome; snippets never send rendering activities themselves.
     */
    const actionJavascript = {
        execute: function (runtime, action, index) {
            const settings = action.settings?.js;
            if (!settings) return;
            const key = _private.getActionSnippetStateIndex(runtime, index, 'js');
            if (runtime.javascript.entries[key]) return;
            const entry = {
                key: key, action: action, index: index, group: runtime.selectedGroupId,
                page: _private.getDecisionPageKey(), pending: true, executed: false, failed: false,
                disposed: false, started: false, cleanups: [], controller: new AbortController()
            };
            runtime.javascript.entries[key] = entry;
            try {
                const timeout = settings.timeoutInMs === undefined ? 30000 : settings.timeoutInMs;
                if (!Number.isInteger(timeout) || timeout < 1 || timeout > 300000) {
                    throw new Error('JavaScript timeoutInMs must be an integer between 1 and 300000.');
                }
                entry.timer = window.setTimeout(function () {
                    this.finish(runtime, entry, null, new Error('Action JavaScript timed out.'));
                }.bind(this), timeout);
                this.start(runtime, entry);
            } catch (error) {
                this.finish(runtime, entry, null, error);
            }
        },

        current: function (runtime, entry) {
            return !entry.disposed && _private.isCurrentRuntime(runtime) &&
                entry.page === _private.getDecisionPageKey() && entry.group === runtime.selectedGroupId &&
                entry.key === _private.getActionSnippetStateIndex(runtime, entry.index, 'js');
        },

        start: function (runtime, entry) {
            if (!this.current(runtime, entry) || !entry.pending || entry.started) return;
            const settings = entry.action.settings.js;
            const id = _private.getSnippetId(settings);
            if (id === null) throw new Error('Action JavaScript requires a snippet reference.');
            const snippet = _private.resolveSnippet(runtime, id);
            if (snippet === null) {
                if (id.indexOf(WEB_EXPERIENCE_SNIPPET_PREFIX) === 0) {
                    throw new Error('The local JavaScript snippet is missing.');
                }
                if (!entry.observing) {
                    entry.observing = true;
                    Breinify.plugins.snippetManager.onSnippetRegistered(id, function () {
                        if (!this.current(runtime, entry) || !entry.pending) return;
                        // re-evaluate conditions before a late registration is allowed to invoke user code
                        runtime.module.onChange({type: 'snippet'});
                    }.bind(this));
                }
                return;
            }
            const type = _private.normalizeSnippetType(settings.snippetType || snippet.type || 'javascript');
            if (type !== SNIPPET_TYPE_JAVASCRIPT || typeof snippet.value !== 'function') {
                throw new Error('Action JavaScript must resolve to a JavaScript function.');
            }
            const params = settings.params === undefined ? {} : settings.params;
            if (!$.isPlainObject(params)) throw new Error('JavaScript params must be a JSON object.');
            if (!Breinify.UTL.placeholders && Object.keys(params).length > 0) {
                throw new Error('JavaScript params require an updated Breinify core SDK.');
            }
            const context = _private.createSnippetContext(runtime, entry.action, entry.index);
            context.params = PLACEHOLDER_TOOLS.snapshot(params);
            context.signal = entry.controller.signal;
            context.onCleanup = function (callback) {
                if (typeof callback !== 'function') throw new Error('onCleanup requires a function.');
                if (entry.controller.signal.aborted) this.cleanup(callback);
                else entry.cleanups.push(callback);
            }.bind(this);
            entry.started = true;
            runtime.appliedSnippets[entry.key] = true;
            const result = snippet.value.call(runtime.module, context);
            if (result && typeof result.then === 'function') {
                Promise.resolve(result).then(function (value) {
                    this.finish(runtime, entry, value, null);
                }.bind(this), function (error) {
                    this.finish(runtime, entry, null, error || new Error('Action JavaScript rejected.'));
                }.bind(this));
            } else {
                this.finish(runtime, entry, result, null);
            }
        },

        finish: function (runtime, entry, value, error) {
            if (!entry.pending) return;
            if (!this.current(runtime, entry)) {
                this.dispose(entry);
                return;
            }
            window.clearTimeout(entry.timer);
            entry.pending = false;
            entry.failed = !!error;
            entry.error = error;
            // advanced return values retain legacy semantics; only the standalone action interprets rendering
            entry.executed = !error;
            if (!error && entry.action.type === 'runJavaScript') {
                try { entry.executed = value !== false && value?.rendered !== false; }
                catch (resultError) {
                    entry.executed = false;
                    entry.failed = true;
                    entry.error = resultError;
                }
            }
            if (entry.failed) this.release(entry);
            if (!runtime.handling) {
                Promise.resolve().then(function () {
                    if (this.current(runtime, entry)) runtime.module.onChange({type: 'snippet'});
                }.bind(this));
            }
        },

        outcome: function (runtime) {
            const result = {pending: false, executed: false, failed: false};
            Object.values(runtime.javascript.entries).forEach(function (entry) {
                if (!this.current(runtime, entry)) return;
                if (entry.pending && !entry.started) {
                    try { this.start(runtime, entry); }
                    catch (error) { this.finish(runtime, entry, null, error); }
                }
                result.pending = result.pending || entry.pending;
                // existing advanced hooks supplement their parent action; they do not create a separate rendering
                result.executed = result.executed || entry.action.type === 'runJavaScript' && entry.executed;
                result.failed = result.failed || entry.failed;
                if (entry.failed && !entry.reported) {
                    entry.reported = true;
                    _private.logSnippetError('JavaScript snippet execution failed',
                        _private.getSnippetId(entry.action.settings.js), entry.error, runtime);
                }
            }, this);
            return result;
        },

        cleanup: function (callback) {
            try {
                Promise.resolve(callback()).catch(function (error) {
                    _private.logSnippetError('JavaScript cleanup failed', null, error, null);
                });
            } catch (error) {
                _private.logSnippetError('JavaScript cleanup failed', null, error, null);
            }
        },

        release: function (entry) {
            if (!entry.controller.signal.aborted) entry.controller.abort();
            entry.cleanups.splice(0).reverse().forEach(this.cleanup.bind(this));
        },

        dispose: function (entry) {
            if (entry.disposed) return;
            entry.disposed = true;
            entry.pending = false;
            window.clearTimeout(entry.timer);
            this.release(entry);
        },

        cancel: function (runtime, keepGroup) {
            Object.values(runtime.javascript.entries).forEach(function (entry) {
                if (entry.group !== keepGroup) this.dispose(entry);
            }, this);
        },

        preparePage: function (runtime) {
            const page = _private.getDecisionPageKey();
            if (runtime.javascript.page !== page) {
                _private.resetAppliedActions(runtime);
                runtime.javascript.page = page;
            }
        }
    };

    /*
     * Action implementations are isolated by type. New actions belong here;
     * the runtime coordinator only resolves and invokes them. Methods prefixed
     * with _ are private helpers of the individual action implementation.
     */
    const actions = {

        /**
         * Displays one recommendation using the shared request, control-group, impression and click pipeline.
         * Conditions select content before this action runs; the bubble has no weather or scenario resolver.
         */
        showRecommendationBubble: {
            isDomAction: true,
            isAsyncAction: true,
            defaultMaxApplications: 1,

            findRequirements: function (runtime, action, index) {
                const key = _private.getActionStateIndex(runtime, index);
                return !!document.body && !runtime.bubbles.entries[key] &&
                    !_private.hasReachedApplicationLimit(runtime, index, action);
            },

            execute: function (action, runtime, index) {
                const key = _private.getActionStateIndex(runtime, index);
                let entry = runtime.bubbles.entries[key];
                if (!entry && document.body && !_private.hasReachedApplicationLimit(runtime, index, action)) {
                    // reserve before delay/request to prevent duplicate starts from DOM notifications
                    entry = {
                        page: _private.getDecisionPageKey(), group: runtime.selectedGroupId, key: key,
                        pending: true, executed: false, failed: false, disposed: false,
                        placeholderContext: action._placeholderContext,
                        activityContext: _private.createActivityContext(runtime),
                        host: null, timer: null, timeout: null, processId: null
                    };
                    runtime.bubbles.entries[key] = entry;
                    _private.markApplication(runtime, index);
                    const settings = _private.getActionSettings(action);
                    const delay = settings.display && settings.display.delayInMs;
                    entry.timer = window.setTimeout(function () {
                        this._request(entry, action, runtime, index);
                    }.bind(this), Number.isFinite(delay) ? Math.max(0, Math.min(10000, delay)) : 0);
                }
                return entry || {pending: false, executed: false, failed: false};
            },

            _current: function (entry, runtime) {
                return !entry.disposed && entry.page === _private.getDecisionPageKey() &&
                    _private.isCurrentRuntime(runtime) &&
                    entry.group === runtime.selectedGroupId && _private.isRuntimeActive(runtime);
            },

            _request: function (entry, action, runtime, index) {
                if (!this._current(entry, runtime)) {
                    this._dispose(entry);
                    return;
                }
                const settings = _private.getActionSettings(action);
                try {
                    const recommendations = Breinify.plugins.recommendations;
                    if (!recommendations || typeof recommendations.render !== 'function' ||
                        typeof recommendations.cancel !== 'function') {
                        throw new Error('showRecommendationBubble requires the Recommendations plugin. ' +
                            'Add breinify-recommendations.js to the script dependencies.');
                    }
                    // retain the client used for this request so cleanup never depends on optional plugin discovery
                    entry.recommendations = recommendations;
                    const name = Breinify.UTL.isNonEmptyString(settings.recommender?.preconfiguredRecommendation);
                    if (name === null) throw new Error('The bubble requires a preconfigured recommendation.');
                    const option = {
                        activityContext: entry.activityContext,
                        meta: {renderIdentity: {webExId: runtime.webExId, recommenderName: name}},
                        recommender: {payload: {recommendationQueryName: name, namedRecommendations: [name]}},
                        data: {
                            modify: function (result, options) {
                                const selected = this._select(result.recommendations, settings);
                                const modified = $.extend({}, result, {recommendations: selected ? [selected] : []});
                                return [{result: modified, option: options}];
                            }.bind(this)
                        },
                        position: {
                            externalRender: function (result, done) {
                                if (!entry.pending || !this._current(entry, runtime) || !result.recommendations?.length) {
                                    done(null);
                                    return;
                                }
                                try {
                                    const rec = result.recommendations[0];
                                    const recommendation = {name: rec.name, url: rec.url};
                                    if (typeof rec.image === 'string') recommendation.image = rec.image;
                                    const outputs = {recommendation: recommendation};
                                    const context = $.extend({}, entry.placeholderContext);
                                    context.action = $.extend({}, context.action);
                                    if (!Object.prototype.hasOwnProperty.call(context.action, 'showRecommendationBubble')) {
                                        context.action.showRecommendationBubble = outputs;
                                    }
                                    const snapshot = PLACEHOLDER_TOOLS.snapshot(context);
                                    const host = this._createHost(rec, settings, function () {
                                        const seconds = settings.suppression?.onCloseDurationInSec;
                                        _private.extendExperienceSuppression(runtime, seconds);
                                        runtime.suppressionExecution = null;
                                    }, snapshot);
                                    entry.placeholderOutputs = PLACEHOLDER_TOOLS.snapshot(outputs);
                                    entry.outputContext = snapshot;
                                    entry.host = host;
                                    document.body.appendChild(host);
                                    done($(host), {
                                        itemSelection: function () { return $(host).find('.br-bubble-item'); }
                                    });
                                } catch (error) {
                                    this._finish(entry, action, runtime, index, error, true);
                                    done(null, {error: true});
                                }
                            }.bind(this)
                        },
                        process: {
                            error: function (error) {
                                this._finish(entry, action, runtime, index, error);
                            }.bind(this),
                            finalize: function () {
                                this._finish(entry, action, runtime, index, null);
                            }.bind(this),
                            createActivity: function (event, data) {
                                // stale requests must not generate impressions after a route or branch change
                                if (!this._current(entry, runtime)) {
                                    data.additionalEventData.sendActivities = false;
                                    return;
                                }
                                data.activityTags.campaignWebExId = runtime.webExVersionId;
                                data.activityTags.action = entry.group;
                            }.bind(this)
                        }
                    };
                    // bound the pending state even if a network callback never arrives
                    entry.timeout = window.setTimeout(function () {
                        this._finish(entry, action, runtime, index, new Error('Recommendation bubble request timed out.'));
                        if (entry.processId) recommendations.cancel(entry.processId);
                    }.bind(this), 30000);
                    entry.processId = recommendations.render([option]);
                } catch (error) {
                    this._finish(entry, action, runtime, index, error, true);
                }
            },

            _select: function (recommendations, settings) {
                const imageSource = settings.content?.image?.source || 'RECOMMENDATION';
                const usable = (Array.isArray(recommendations) ? recommendations : []).map(function (rec) {
                    if (!$.isPlainObject(rec)) return null;
                    const additional = rec.additionalData || {};
                    return $.extend({}, rec, {
                        name: Breinify.UTL.isNonEmptyString(rec.name) || additional['product::productName'],
                        url: this._url(rec.url || additional['product::productUrl']),
                        image: this._url(rec.image || additional['product::productImageUrl'])
                    });
                }, this).filter(function (rec) {
                    return rec && Breinify.UTL.isNonEmptyString(rec.name) !== null && rec.url !== null &&
                        (imageSource !== 'RECOMMENDATION' || rec.image !== null);
                });
                if (usable.length === 0) return null;
                const index = settings.selection === 'RANDOM' ? Math.floor(Math.random() * usable.length) : 0;
                return usable[index];
            },

            _url: function (value) {
                if (Breinify.UTL.isNonEmptyString(value) === null) return null;
                try {
                    const url = new URL(value, window.location.href);
                    return ['https:', 'http:'].indexOf(url.protocol) === -1 ? null : url.href;
                } catch (error) {
                    return null;
                }
            },

            _element: function (tag, className, text) {
                const element = document.createElement(tag);
                element.className = className;
                if (typeof text === 'string') element.textContent = text;
                return element;
            },

            _link: function (name, url, color) {
                const link = this._element('a', 'br-rec-click br-bubble-link', name);
                link.href = url;
                link.style.color = color;
                link.style.textDecoration = 'underline';
                return link;
            },

            /**
             * Uses the recommendation renderer's %%name%% notation, with one explicitly supported linked token.
             * DOM construction keeps both configured text and recommendation values out of HTML interpretation.
             */
            _createHost: function (rec, settings, onClose, context) {
                const content = $.extend({}, settings.content);
                ['ctaText', 'ariaLabel', 'closeLabel'].forEach(function (name) {
                    content[name] = PLACEHOLDER_TOOLS.render(content[name], context || {});
                });
                const appearance = $.extend({
                    backgroundColor: '#FFFFFF', textColor: '#253746', linkColor: '#0077AA',
                    borderColor: '#E2E8ED', borderRadiusInPx: 24, maxWidthInPx: 560,
                    imageShape: 'CIRCLE', shadow: 'SOFT'
                }, settings.appearance);
                const placement = settings.placement || {};
                const anchor = placement.anchor || 'BOTTOM_RIGHT';
                const offset = $.extend({horizontal: 24, vertical: 24}, placement.offsetInPx);
                const host = this._element('aside', 'br-recommendation-bubble');
                host.setAttribute('aria-label', content.ariaLabel || 'Recommendation');
                Object.assign(host.style, {
                    position: 'fixed', zIndex: '2147483000', boxSizing: 'border-box', padding: '20px',
                    width: 'calc(100% - ' + (2 * offset.horizontal) + 'px)',
                    maxWidth: appearance.maxWidthInPx + 'px',
                    maxHeight: 'calc(100% - ' + (2 * offset.vertical) + 'px)', overflow: 'auto',
                    backgroundColor: appearance.backgroundColor, color: appearance.textColor,
                    border: '1px solid ' + appearance.borderColor, borderRadius: appearance.borderRadiusInPx + 'px',
                    boxShadow: appearance.shadow === 'NONE' ? 'none' : '0 6px 24px rgba(0,0,0,.18)',
                    fontFamily: 'inherit', fontSize: '16px', lineHeight: '1.5'
                });
                host.style[anchor.startsWith('TOP_') ? 'top' : 'bottom'] = offset.vertical + 'px';
                if (anchor.endsWith('_CENTER')) {
                    host.style.left = '50%';
                    host.style.transform = 'translateX(-50%)';
                    host.style.width = 'calc(100% - 24px)';
                } else {
                    host.style[anchor.endsWith('_LEFT') ? 'left' : 'right'] = offset.horizontal + 'px';
                }

                const item = this._element('div', 'br-bubble-item');
                Object.assign(item.style, {display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap'});
                host.appendChild(item);
                const image = content.image || {source: 'RECOMMENDATION'};
                const imageUrl = image.source === 'CUSTOM' ? this._url(image.url) : rec.image;
                if (imageUrl) {
                    const img = this._element('img', 'br-bubble-image');
                    img.src = imageUrl;
                    img.alt = image.alt || '';
                    Object.assign(img.style, {
                        width: '80px', height: '80px', objectFit: 'cover', flexShrink: '0',
                        borderRadius: appearance.imageShape === 'CIRCLE' ? '50%' :
                            appearance.imageShape === 'ROUNDED' ? '12px' : '0'
                    });
                    item.appendChild(img);
                }
                const body = this._element('div', 'br-bubble-content');
                Object.assign(body.style, {flex: '1 1 160px', minWidth: '0', overflowWrap: 'anywhere'});
                item.appendChild(body);
                const message = this._element('div', 'br-bubble-message');
                String(content.message || '').split('%%name%%').forEach(function (text, index) {
                    if (index > 0) message.appendChild(this._link(rec.name, rec.url, appearance.linkColor));
                    const resolvedText = PLACEHOLDER_TOOLS.render(text, context || {});
                    message.appendChild(document.createTextNode(resolvedText));
                }, this);
                body.appendChild(message);
                if (content.ctaText) {
                    const cta = this._link(content.ctaText, rec.url, appearance.linkColor);
                    cta.classList.add('br-bubble-cta');
                    cta.style.display = 'inline-block';
                    cta.style.marginTop = '8px';
                    body.appendChild(cta);
                }
                if (content.attribution) {
                    const attributionUrl = this._url(content.attribution.url);
                    const attribution = this._element(attributionUrl ? 'a' : 'span',
                        'br-bubble-attribution', content.attribution.text);
                    if (attributionUrl) {
                        attribution.href = attributionUrl;
                        attribution.target = '_blank';
                        attribution.rel = 'noopener noreferrer';
                    }
                    Object.assign(attribution.style, {
                        display: 'block', marginTop: '8px', fontSize: '12px', color: appearance.textColor
                    });
                    host.appendChild(attribution);
                }
                if (settings.display?.dismissible !== false) {
                    item.style.paddingRight = '20px';
                    const close = this._element('button', 'br-bubble-close', '\u00d7');
                    close.type = 'button';
                    close.setAttribute('aria-label', content.closeLabel || 'Close recommendation');
                    Object.assign(close.style, {
                        position: 'absolute', top: '4px', right: '6px', background: 'transparent',
                        border: '0', color: appearance.textColor, cursor: 'pointer', fontSize: '24px',
                        minWidth: '32px', minHeight: '32px'
                    });
                    close.addEventListener('click', function () {
                        if (typeof onClose === 'function') onClose();
                        $(host).remove();
                    });
                    host.appendChild(close);
                }
                return host;
            },

            _finish: function (entry, action, runtime, index, error, executionError) {
                if (!entry.pending) return;
                if (!this._current(entry, runtime)) {
                    this._dispose(entry);
                    return;
                }
                window.clearTimeout(entry.timeout);
                entry.pending = false;
                entry.executed = !!entry.host?.isConnected;
                entry.failed = !!error;
                if (error) _private.logActionError(action, error, executionError === true ? runtime : null);
                if (entry.executed) {
                    try {
                        action._placeholderContext = entry.outputContext || action._placeholderContext;
                        _private.applyActionSnippets(runtime, action, index);
                    } catch (snippetError) {
                        entry.failed = true;
                        _private.logActionError(action, snippetError, runtime);
                    }
                }
                runtime.module.onChange({type: 'recommendationBubble'});
            },

            _dispose: function (entry) {
                if (entry.disposed) return;
                entry.disposed = true;
                entry.pending = false;
                window.clearTimeout(entry.timer);
                window.clearTimeout(entry.timeout);
                if (entry.processId) entry.recommendations.cancel(entry.processId);
                if (entry.host) $(entry.host).remove();
                entry.host = null;
                entry.timer = null;
                entry.timeout = null;
            },

            _cancel: function (runtime, keepGroup) {
                if (!runtime.bubbles) return;
                Object.values(runtime.bubbles.entries).forEach(function (entry) {
                    if (entry.group !== keepGroup) this._dispose(entry);
                }, this);
            },

            _preparePage: function (runtime) {
                if (!runtime.bubbles) return;
                const page = _private.getDecisionPageKey();
                if (runtime.bubbles.page === page) return;
                _private.resetAppliedActions(runtime);
                runtime.bubbles.page = page;
            },

            _initialize: function (runtime) {
                const groups = runtime.config?.actions || {};
                const configured = Object.values(groups).some(function (group) {
                    return Array.isArray(group) && group.some(function (action) {
                        return action?.type === 'showRecommendationBubble' && action.enabled !== false;
                    });
                });
                if (!configured) return;
                runtime.bubbles = {page: _private.getDecisionPageKey(), entries: {}};
                if (runtime.iterationParent) return;
                const id = 'uiModifyContent-bubble-' + _private.key(runtime.webExId, runtime.webExVersionId);
                Breinify.plugins.trigger.addUrlChangeObserver(id, function () {
                    const page = _private.getDecisionPageKey();
                    if (runtime.bubbles.page === page) return;
                    _private.resetAppliedActions(runtime);
                    runtime.bubbles.page = page;
                    runtime.module.onChange({type: 'urlChange'});
                });
                runtime.disposeBubbleListener = function () {
                    Breinify.plugins.trigger.removeUrlChangeObserver(id);
                };
            }
        },

        /**
         * Plays a bundled snippet once per target. Reservations are recorded before scheduling so DOM changes
         * during the delay or playback cannot start duplicates. The template owns drawing; this action owns hosts.
         */
        showAnimation: {
            isDomAction: true,
            isAsyncAction: true,
            defaultMaxApplications: 1,
            _hosts: new WeakMap(),

            findRequirements: function (runtime, action, actionIndex, root) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) return false;
                return this._targets(action, root, runtime).some(function (target) {
                    return !_private.hasAppliedTarget(runtime, actionIndex, target);
                });
            },

            execute: function (action, runtime, actionIndex) {
                this._preparePage(runtime);
                const stateIndex = _private.getActionStateIndex(runtime, actionIndex);
                const entries = runtime.animations.entries[stateIndex] || [];
                runtime.animations.entries[stateIndex] = entries;
                const settings = _private.getActionSettings(action);
                const playback = $.isPlainObject(settings.playback) ? settings.playback : {};
                const targets = _private.hasReachedApplicationLimit(runtime, actionIndex, action)
                    ? [] : this._targets(action, null, runtime);
                for (const target of targets) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) break;
                    if (_private.hasAppliedTarget(runtime, actionIndex, target)) continue;

                    // reserve before inserting any DOM or scheduling a timer, including a zero-delay start
                    _private.markAppliedTarget(runtime, actionIndex, target);
                    _private.markApplication(runtime, actionIndex);
                    const entry = {
                        target: target, group: runtime.selectedGroupId, page: runtime.animations.page,
                        pending: true, executed: false, failed: false, disposed: false,
                        timer: null, handle: null, host: null, release: null
                    };
                    entries.push(entry);
                    const delay = Number.isFinite(playback.delayInMs) ? playback.delayInMs : 0;
                    entry.timer = window.setTimeout(function () {
                        this._start(entry, action, runtime, actionIndex);
                    }.bind(this), Math.max(0, Math.min(10000, delay)));
                }
                return {
                    pending: entries.some(function (entry) { return entry.pending; }),
                    executed: entries.some(function (entry) { return entry.executed; }),
                    failed: entries.some(function (entry) { return entry.failed; })
                };
            },

            _targets: function (action, root, runtime) {
                return _private.getActionSelector(action) === null
                    ? (document.body ? [document.body] : []) : _private.getTargets(action, root, runtime);
            },

            /** All executable code comes from the existing snippet registry, never from configuration strings. */
            _start: function (entry, action, runtime, actionIndex) {
                if (entry.disposed) return;
                if (entry.page !== _private.getDecisionPageKey() || !_private.isRuntimeActive(runtime) ||
                    entry.group !== runtime.selectedGroupId || !entry.target.isConnected) {
                    this._finish(entry, runtime, action, {status: 'cancelled'});
                    return;
                }
                const settings = _private.getActionSettings(action);
                try {
                    const snippetId = Breinify.UTL.isNonEmptyString(settings.snippetId);
                    const render = snippetId === null ? null : Breinify.plugins.snippetManager.get(snippetId);
                    if (typeof render !== 'function') throw new Error('The animation renderer is not registered.');
                    this._createHost(entry, _private.getActionSelector(action) === null);
                    const playback = $.isPlainObject(settings.playback) ? settings.playback : {};
                    const handle = render({
                        container: entry.host, durationInMs: playback.durationInMs,
                        options: $.isPlainObject(settings.options) ? settings.options : {}
                    });
                    if (!handle || typeof handle.cancel !== 'function' || !handle.finished ||
                        typeof handle.finished.then !== 'function') {
                        throw new Error('The animation renderer returned an invalid playback handle.');
                    }
                    entry.handle = handle;
                    entry.executed = handle.started === true;
                    if (entry.executed) _private.applyActionSnippets(runtime, action, actionIndex);
                    handle.finished.then(function (result) {
                        this._finish(entry, runtime, action, result);
                    }.bind(this), function (error) {
                        this._finish(entry, runtime, action, {status: 'failed', error: error}, true);
                    }.bind(this));
                } catch (error) {
                    if (entry.handle) entry.handle.cancel();
                    this._finish(entry, runtime, action, {status: 'failed', error: error}, true);
                }
            },

            /** Leases the positioning change so simultaneous animations cannot restore it underneath each other. */
            _createHost: function (entry, viewport) {
                const host = document.createElement('div');
                entry.host = host;
                host.setAttribute('aria-hidden', 'true');
                host.setAttribute('data-br-animation', '');
                host.style.cssText = 'inset:0;pointer-events:none;overflow:hidden;';
                host.style.position = viewport ? 'fixed' : 'absolute';
                host.style.zIndex = viewport ? '2147483000' : '1';
                if (!viewport) {
                    const target = entry.target;
                    let lease = this._hosts.get(target);
                    if (lease) {
                        lease.count++;
                    } else if (window.getComputedStyle(target).position === 'static') {
                        lease = {
                            count: 1, value: target.style.getPropertyValue('position'),
                            priority: target.style.getPropertyPriority('position')
                        };
                        this._hosts.set(target, lease);
                        target.style.setProperty('position', 'relative', 'important');
                    }
                    if (lease) {
                        entry.release = function () {
                            if (--lease.count !== 0) return;
                            this._hosts.delete(target);
                            // preserve a position change made by the page while our overlay was active
                            if (target.style.position === 'relative' &&
                                target.style.getPropertyPriority('position') === 'important') {
                                if (lease.value) target.style.setProperty('position', lease.value, lease.priority);
                                else target.style.removeProperty('position');
                            }
                        }.bind(this);
                    }
                }
                entry.target.appendChild(host);
            },

            _cleanup: function (entry) {
                window.clearTimeout(entry.timer);
                if (entry.host) entry.host.remove();
                if (entry.release) entry.release();
                entry.release = null;
                entry.host = null;
                entry.timer = null;
                entry.handle = null;
            },

            _finish: function (entry, runtime, action, result, executionError) {
                if (entry.disposed) return;
                entry.pending = false;
                entry.disposed = true;
                entry.failed = !result || result.status === 'failed';
                this._cleanup(entry);
                if (entry.failed) _private.logActionError(action, result && result.error,
                    executionError === true ? runtime : null);
                if (entry.page === _private.getDecisionPageKey() &&
                    _private.isCurrentRuntime(runtime)) {
                    runtime.module.onChange({type: 'animation'});
                }
            },

            /** Cancelling never undoes other actions and never makes an attempted target eligible again. */
            _cancel: function (runtime) {
                if (!runtime.animations) return;
                Object.values(runtime.animations.entries).forEach(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.disposed) return;
                        entry.disposed = true;
                        entry.pending = false;
                        if (entry.handle) entry.handle.cancel();
                        this._cleanup(entry);
                    }, this);
                }, this);
            },

            _preparePage: function (runtime) {
                if (!runtime.animations) return;
                const page = _private.getDecisionPageKey();
                if (runtime.animations.page === page) return;
                _private.resetAppliedActions(runtime);
                runtime.animations = {page: page, entries: {}};
            },

            /** Reuses Trigger's URL observation; there is no additional DOM observer or polling interval. */
            _initialize: function (runtime) {
                const groups = runtime.config && runtime.config.actions;
                const configured = $.isPlainObject(groups) && Object.values(groups).some(function (group) {
                    return Array.isArray(group) && group.some(function (action) {
                        return action && action.type === 'showAnimation' && action.enabled !== false;
                    });
                });
                if (!configured) return;
                runtime.animations = {page: _private.getDecisionPageKey(), entries: {}};
                const observerId = 'uiModifyContent-animation-' + _private.key(runtime.webExId, runtime.webExVersionId);
                if (runtime.iterationParent) return;
                Breinify.plugins.trigger.addUrlChangeObserver(observerId, function () {
                    this._preparePage(runtime);
                    runtime.module.onChange({type: 'urlChange'});
                }.bind(this));
                runtime.disposeAnimationListener = function () {
                    Breinify.plugins.trigger.removeUrlChangeObserver(observerId);
                };
            }
        },

        /**
         * Exposes shared advanced JavaScript as a standalone action without a second execution mechanism.
         */
        runJavaScript: {
            execute: function (action) {
                if (!$.isPlainObject(action.settings?.js)) {
                    throw new Error('runJavaScript requires the js setting.');
                }
                // shared advanced JavaScript supplies the complete action outcome
                return false;
            }
        },

        /**
         * Writes the configured message to the browser console.
         */
        writeToConsole: {
            execute: function (action) {
                const settings = action && action.settings;
                console.log(settings && settings.message);
                return true;
            }
        },

        /**
         * Applies one primary CSS source, separately from advanced css/js snippets. Stylesheets are document-wide;
         * element declarations reuse target tracking and the existing page-scoped application limit.
         */
        applyCss: {
            isDomAction: true,
            isAsyncAction: true,

            findRequirements: function (runtime, action, actionIndex, root) {
                const settings = _private.getActionSettings(action);
                if ($.isPlainObject(settings.elementStyle)) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) return false;
                    const elementAction = this._elementAction(action);
                    return _private.getTargets(elementAction, root, runtime).some(function (target) {
                        return !_private.hasAppliedTarget(runtime, actionIndex, target);
                    });
                }
                const state = _private.getActionStateIndex(runtime, actionIndex);
                return runtime.executedActions[state] !== true && document.body !== null;
            },

            execute: function (action, runtime, actionIndex) {
                const settings = _private.getActionSettings(action);
                if ($.isPlainObject(settings.elementStyle)) {
                    return this._applyElements(action, runtime, actionIndex);
                }
                const state = _private.getActionStateIndex(runtime, actionIndex);
                if (runtime.executedActions[state] === true) return {executed: true};
                if (!document.body) return {pending: true};

                const snippetId = Breinify.UTL.isNonEmptyString(settings.snippetId);
                const style = Breinify.UTL.isNonEmptyString(settings.style);
                let code;
                if (style !== null && snippetId === null) {
                    // normal generated scripts use a local snippet; direct registrations use the same injector
                    const styleId = Breinify.UTL.isNonEmptyString(settings.styleId) ||
                        [runtime.webExId, runtime.webExVersionId, state].map(encodeURIComponent).join('-');
                    const element = document.createElement('style');
                    element.id = 'br-style-' + styleId;
                    element.textContent = style;
                    code = element.outerHTML;
                } else if (snippetId !== null && style === null) {
                    const snippet = _private.resolveSnippet(runtime, snippetId);
                    if (snippet === null) {
                        this._observe(runtime, actionIndex, snippetId);
                        return {pending: true};
                    }
                    if (snippet.type && _private.normalizeSnippetType(snippet.type) !== SNIPPET_TYPE_CSS) {
                        throw new Error('applyCss requires a CSS snippet.');
                    }
                    code = snippet.value;
                } else {
                    throw new Error('applyCss requires exactly one CSS source.');
                }

                // inspect in an inert template before using the shared injector; never accept HTML or JS snippets
                const element = this._styleElement(code, snippetId);
                const existing = document.getElementById(element.id);
                if (existing && existing.tagName !== 'STYLE') {
                    throw new Error('The applyCss style ID is already used by a non-style element.');
                } else if (existing && existing.textContent !== element.textContent) {
                    _private.logSnippetWarning('style ID already exists with different CSS; keeping existing style', {
                        styleId: element.id
                    });
                } else if (!existing) {
                    const pendingKey = 'applyCssInject:' + state;
                    if (runtime.observedSnippets[pendingKey] === true) return {pending: true};
                    const page = _private.getDecisionPageKey();
                    runtime.observedSnippets[pendingKey] = true;
                    let synchronous = true;
                    const onInjected = function () {
                        if (!_private.isCurrentRuntime(runtime) ||
                            page !== _private.getDecisionPageKey()) return;
                        delete runtime.observedSnippets[pendingKey];
                        if (!synchronous && state === _private.getActionStateIndex(runtime, actionIndex) &&
                            _private.isRuntimeActive(runtime)) runtime.module.onChange({type: 'snippet'});
                    };
                    if (snippetId !== null) _private.injectCssSnippet(snippetId, code, onInjected);
                    else Breinify.plugins.snippetManager.injectCode(code, 'body', 'prepend', onInjected);
                    synchronous = false;
                }
                if (!document.getElementById(element.id)) return {pending: true};
                runtime.executedActions[state] = true;
                _private.applyActionSnippets(runtime, action, actionIndex);
                return {executed: true};
            },

            _styleElement: function (code, snippetId) {
                if (typeof code !== 'string') throw new Error('applyCss requires CSS style markup.');
                const template = document.createElement('template');
                template.innerHTML = code.trim();
                const nodes = Array.from(template.content.childNodes).filter(function (node) {
                    return node.nodeType !== 8 && !(node.nodeType === 3 && node.textContent.trim() === '');
                });
                if (nodes.length !== 1 || nodes[0].nodeType !== 1 || nodes[0].tagName !== 'STYLE') {
                    throw new Error('applyCss requires a snippet containing exactly one style element.');
                }
                const element = nodes[0];
                if (!element.id && snippetId !== null) element.id = 'br-' + snippetId;
                if (!element.id) throw new Error('applyCss requires a stable style ID.');
                return element;
            },

            _observe: function (runtime, actionIndex, snippetId) {
                if (snippetId.indexOf(WEB_EXPERIENCE_SNIPPET_PREFIX) === 0) {
                    throw new Error('The local applyCss snippet is missing.');
                }
                const state = _private.getActionStateIndex(runtime, actionIndex);
                const key = 'applyCss:' + state;
                if (runtime.observedSnippets[key] === true) return;
                const page = _private.getDecisionPageKey();
                runtime.observedSnippets[key] = true;
                Breinify.plugins.snippetManager.onSnippetRegistered(snippetId, function () {
                    // a delayed registration must not execute an old page, group, or replaced runtime
                    if (!_private.isCurrentRuntime(runtime) ||
                        page !== _private.getDecisionPageKey()) return;
                    delete runtime.observedSnippets[key];
                    if (state === _private.getActionStateIndex(runtime, actionIndex) &&
                        _private.isRuntimeActive(runtime)) runtime.module.onChange({type: 'snippet'});
                });
            },

            _elementAction: function (action) {
                const settings = _private.getActionSettings(action);
                return {type: action.type, settings: {selector: settings.elementStyle.selector}};
            },

            _applyElements: function (action, runtime, actionIndex) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) return {executed: false};
                const settings = _private.getActionSettings(action);
                const properties = settings.elementStyle.properties;
                if (!$.isPlainObject(properties) || Object.keys(properties).length === 0) {
                    throw new Error('applyCss requires non-empty elementStyle properties.');
                }
                const declarations = Object.keys(properties).map(function (name) {
                    const value = Breinify.UTL.isNonEmptyString(properties[name]);
                    if (value === null || !/^(?:--[A-Za-z0-9_-]+|-?[a-z][a-z0-9-]*)$/.test(name)) {
                        throw new Error('applyCss requires named CSS properties with non-empty string values.');
                    }
                    const important = /\s*!important\s*$/i.test(value);
                    const content = important ? value.replace(/\s*!important\s*$/i, '').trim() : value;
                    const priority = important ? 'important' : '';
                    const probe = document.createElement('div').style;
                    probe.setProperty(name, content, priority);
                    if (probe.getPropertyValue(name) === '') {
                        throw new Error('Unsupported CSS declaration: ' + name);
                    }
                    return {name: name, value: content, priority: priority};
                });
                const elementAction = this._elementAction(action);
                const modifications = [];
                for (const target of _private.getTargets(elementAction, null, runtime)) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) break;
                    if (_private.hasAppliedTarget(runtime, actionIndex, target) || !target.style) continue;
                    declarations.forEach(function (declaration) {
                        target.style.setProperty(declaration.name, declaration.value, declaration.priority);
                    });
                    _private.markAppliedTarget(runtime, actionIndex, target);
                    _private.markApplication(runtime, actionIndex);
                    modifications.push(_private.createModifiedContentRecord(elementAction, actionIndex, target, null));
                }
                if (modifications.length > 0) {
                    _private.applyActionSnippets(runtime, action, actionIndex);
                    _private.triggerModifiedContent(runtime, modifications);
                }
                return {executed: modifications.length > 0};
            }
        },

        /**
         * Applies the configured HTML operation to matching targets, subject
         * to the optional maxApplications limit. The action owns its
         * operation-specific behavior while the runtime coordinator provides
         * target discovery and duplicate tracking.
         */
        changeContent: {
            isDomAction: true,

            findRequirements: function (runtime, action, actionIndex, root, data) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return false;
                }

                const targets = _private.getTargets(action, root, runtime);
                const changeType = data && data.type ? data.type : "full-scan";
                if (changeType === "full-scan") {
                    return targets.length > 0;
                }

                for (let i = 0; i < targets.length; i++) {
                    if (!_private.hasAppliedTarget(runtime, actionIndex, targets[i])) {
                        return true;
                    }
                }

                return false;
            },

            execute: function (action, runtime, actionIndex) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return;
                }

                const settings = _private.getActionSettings(action);
                const content = settings && typeof settings.content === "string" ? settings.content : null;
                const allowHtml = settings && settings.allowHtml === true;
                const targets = _private.getTargets(action, null, runtime);
                let applied = false;
                const modifications = [];

                for (let i = 0; i < targets.length; i++) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                        break;
                    }

                    const target = targets[i];
                    if (_private.hasAppliedTarget(runtime, actionIndex, target)) {
                        continue;
                    }

                    if (_private.applyDomOperation(target, settings && settings.operation, content, allowHtml)) {
                        _private.markAppliedTarget(runtime, actionIndex, target);
                        _private.markApplication(runtime, actionIndex);
                        applied = true;
                        modifications.push(_private.createModifiedContentRecord(action, actionIndex, target, content));
                    }
                }

                /*
                 * An inserted HTML fragment may itself match the configured
                 * selector. Mark current matches after the operation so the
                 * DOM observer cannot immediately apply the same action
                 * recursively. Newly rendered nodes added later remain
                 * eligible.
                */
                if (applied) {
                    const currentTargets = _private.getTargets(action, null, runtime);
                    _private.markAppliedTargets(runtime, actionIndex, currentTargets);
                }

                return modifications;
            },

        },

        /**
         * Replaces or inserts structured image content. The replace operation
         * resolves an image root directly or finds the single image root in a
         * selected container.
         */
        changeImage: {
            isDomAction: true,

            findRequirements: function (runtime, action, actionIndex, root, data) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return false;
                }

                const candidates = _private.getTargets(action, root, runtime);
                const operation = action && action.settings && typeof action.settings.operation === "string"
                    ? action.settings.operation.toLowerCase()
                    : null;
                const changeType = data && data.type ? data.type : "full-scan";
                if (changeType === "full-scan") {
                    return candidates.length > 0;
                }

                const targets = operation === "replace"
                    ? this._resolveReplacementTargets(candidates, action.settings, runtime)
                    : candidates;
                for (let i = 0; i < targets.length; i++) {
                    if (!_private.hasAppliedTarget(runtime, actionIndex, targets[i])) {
                        return true;
                    }
                }

                return false;
            },

            execute: function (action, runtime, actionIndex) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return;
                }

                const settings = _private.getActionSettings(action);
                const operation = settings && typeof settings.operation === "string"
                    ? settings.operation.toLowerCase()
                    : null;
                const candidates = _private.getTargets(action, null, runtime);
                const targets = operation === "replace"
                    ? this._resolveReplacementTargets(candidates, settings, runtime)
                    : candidates;
                let applied = false;
                const modifications = [];

                for (let i = 0; i < targets.length; i++) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                        break;
                    }

                    const target = targets[i];
                    if (_private.hasAppliedTarget(runtime, actionIndex, target)) {
                        continue;
                    }

                    const replacement = this._createImageStructure(settings && settings.render, target);
                    if (replacement !== null &&
                        _private.applyDomOperation(target, operation, replacement, false)) {
                        _private.markAppliedTarget(runtime, actionIndex, target);
                        _private.markApplication(runtime, actionIndex);
                        applied = true;
                        modifications.push(_private.createModifiedContentRecord(action, actionIndex, target, replacement));
                    }
                }

                if (applied) {
                    const currentCandidates = _private.getTargets(action, null, runtime);
                    const currentTargets = operation === "replace"
                        ? this._resolveReplacementTargets(currentCandidates, settings, runtime)
                        : currentCandidates;
                    _private.markAppliedTargets(runtime, actionIndex, currentTargets);
                }

                return modifications;
            },

            _resolveReplacementTargets: function (candidates, settings, runtime) {
                const render = settings && settings.render;
                const renderType = render && typeof render.type === "string" ? render.type.toLowerCase() : null;
                const scope = runtime && runtime.iterationElement;
                const targets = [];
                const addTarget = function (target) {
                    // promoting an img to its picture must not replace an ancestor outside the current row
                    if (scope && target !== scope && !scope.contains(target)) return;
                    if (target && targets.indexOf(target) === -1) {
                        targets.push(target);
                    }
                };

                for (let i = 0; i < candidates.length; i++) {
                    const candidate = candidates[i];
                    const tagName = candidate && candidate.tagName ? candidate.tagName.toLowerCase() : null;
                    if (tagName === "picture") {
                        addTarget(candidate);
                    } else if (tagName === "img") {
                        if (renderType === "picture") {
                            const picture = this._findParent(candidate, "picture");
                            addTarget(picture || candidate);
                        } else {
                            addTarget(candidate);
                        }
                    } else {
                        const pictures = candidate && candidate.querySelectorAll
                            ? candidate.querySelectorAll("picture")
                            : [];
                        const images = candidate && candidate.querySelectorAll
                            ? candidate.querySelectorAll("img")
                            : [];
                        const imageRoots = [];
                        for (let j = 0; j < pictures.length; j++) {
                            imageRoots.push(pictures[j]);
                        }
                        for (let j = 0; j < images.length; j++) {
                            if (!this._findParent(images[j], "picture")) {
                                imageRoots.push(images[j]);
                            }
                        }

                        if (imageRoots.length === 1) {
                            addTarget(imageRoots[0]);
                        }
                    }
                }

                return targets;
            },

            _findParent: function (element, tagName) {
                let current = element && element.parentElement;
                while (current) {
                    if (current.tagName && current.tagName.toLowerCase() === tagName) {
                        return current;
                    }
                    current = current.parentElement;
                }

                return null;
            },

            _createImageStructure: function (render, target) {
                if (!render || typeof render !== "object" || !render.image ||
                    typeof document !== "object" || typeof document.createElement !== "function") {
                    return null;
                }

                const renderType = typeof render.type === "string" ? render.type.toLowerCase() : null;
                if (renderType === "img") {
                    const image = document.createElement("img");
                    const sourceImage = target && target.tagName && target.tagName.toLowerCase() === "img"
                        ? target
                        : null;
                    this._applyElementSettings(image, render, sourceImage);
                    this._applyImageSettings(image, render.image, sourceImage);
                    return image;
                } else if (renderType !== "picture") {
                    return null;
                }

                const picture = document.createElement("picture");
                const sourcePicture = target && target.tagName && target.tagName.toLowerCase() === "picture"
                    ? target
                    : null;
                this._applyElementSettings(picture, render, sourcePicture);
                const sources = Array.isArray(render.sources) ? render.sources : [];
                for (let i = 0; i < sources.length; i++) {
                    const sourceSettings = sources[i];
                    if (!sourceSettings || typeof sourceSettings !== "object") {
                        continue;
                    }

                    const source = document.createElement("source");
                    this._applyAttribute(source, "media", sourceSettings.media);
                    this._applyAttribute(source, "type", sourceSettings.type);
                    this._applyAttribute(source, "sizes", sourceSettings.sizes);
                    this._applyAttribute(source, "srcset", this._serializeSrcSet(sourceSettings.srcset));
                    picture.appendChild(source);
                }

                const image = document.createElement("img");
                const sourceImage = sourcePicture && sourcePicture.querySelector
                    ? sourcePicture.querySelector("img")
                    : null;
                this._applyImageSettings(image, render.image, sourceImage);
                picture.appendChild(image);
                return picture;
            },

            _applyImageSettings: function (image, settings, sourceImage) {
                this._applyElementSettings(image, {}, sourceImage);
                this._applyAttribute(image, "src", settings && settings.src);
                this._applyAttribute(image, "srcset", this._serializeSrcSet(settings && settings.srcset));
                this._applyAttribute(image, "sizes", settings && settings.sizes);
                this._applyAttribute(image, "alt", settings && settings.alt);
                this._applyAttribute(image, "width", settings && settings.width);
                this._applyAttribute(image, "height", settings && settings.height);
                this._applyElementSettings(image, settings);
            },

            _applyElementSettings: function (element, settings, sourceElement) {
                if (sourceElement && sourceElement.attributes) {
                    for (let i = 0; i < sourceElement.attributes.length; i++) {
                        const attribute = sourceElement.attributes[i];
                        element.setAttribute(attribute.name, attribute.value);
                    }
                }

                if (sourceElement && sourceElement.classList && element.classList) {
                    for (let i = 0; i < sourceElement.classList.length; i++) {
                        element.classList.add(sourceElement.classList[i]);
                    }
                }

                const classes = settings && settings.classes;
                if (classes && Array.isArray(classes.remove) && element.classList) {
                    for (let i = 0; i < classes.remove.length; i++) {
                        element.classList.remove(classes.remove[i]);
                    }
                }
                if (classes && Array.isArray(classes.add) && element.classList) {
                    for (let i = 0; i < classes.add.length; i++) {
                        element.classList.add(classes.add[i]);
                    }
                }

                const attributes = settings && settings.attributes;
                const setAttributes = attributes && attributes.set;
                if (setAttributes && typeof setAttributes === "object") {
                    const keys = Object.keys(setAttributes);
                    for (let i = 0; i < keys.length; i++) {
                        this._applyAttribute(element, keys[i], setAttributes[keys[i]]);
                    }
                }
                if (attributes && Array.isArray(attributes.remove)) {
                    for (let i = 0; i < attributes.remove.length; i++) {
                        element.removeAttribute(attributes.remove[i]);
                    }
                }
            },

            _applyAttribute: function (element, name, value) {
                if (value !== undefined && value !== null) {
                    element.setAttribute(name, String(value));
                }
            },

            _serializeSrcSet: function (srcset) {
                if (typeof srcset === "string") {
                    return srcset;
                } else if (!Array.isArray(srcset)) {
                    return null;
                }

                const values = [];
                for (let i = 0; i < srcset.length; i++) {
                    const candidate = srcset[i];
                    if (typeof candidate === "string") {
                        values.push(candidate);
                    } else if (candidate && typeof candidate.url === "string") {
                        values.push(candidate.url + (candidate.descriptor ? " " + candidate.descriptor : ""));
                    }
                }

                return values.length > 0 ? values.join(", ") : null;
            }
        },

        /**
         * Creates and places a web-experience container. The target
         * experience is responsible for recognizing the resulting
         * data-br-webexpid and data-br-webexppos attributes and rendering
         * into the container.
         */
        placeWebExperience: {
            isDomAction: true,
            defaultMaxApplications: 1,

            findRequirements: function (runtime, action, actionIndex, root) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return false;
                }

                const targets = _private.getTargets(action, root, runtime);
                for (let i = 0; i < targets.length; i++) {
                    if (_private.hasAppliedTarget(runtime, actionIndex, targets[i]) !== true) {
                        return true;
                    }
                }

                return false;
            },

            execute: function (action, runtime, actionIndex) {
                if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                    return;
                }

                const settings = _private.getActionSettings(action);
                const targets = _private.getTargets(action, null, runtime);
                let applied = false;
                const modifications = [];

                for (let i = 0; i < targets.length; i++) {
                    if (_private.hasReachedApplicationLimit(runtime, actionIndex, action)) {
                        break;
                    }

                    const target = targets[i];
                    if (_private.hasAppliedTarget(runtime, actionIndex, target)) {
                        continue;
                    }

                    const container = this._createContainer(settings, runtime);
                    if (container !== null &&
                        _private.applyDomOperation(target, settings && settings.operation, container, false)) {
                        _private.markAppliedTarget(runtime, actionIndex, target);
                        _private.markApplication(runtime, actionIndex);
                        applied = true;
                        modifications.push(_private.createModifiedContentRecord(action, actionIndex, target, container));
                    }
                }

                if (applied) {
                    _private.markAppliedTargets(runtime, actionIndex, _private.getTargets(action, null, runtime));
                }

                return modifications;
            },

            _createContainer: function (settings, runtime) {
                const webExperienceId = Breinify.UTL.isNonEmptyString(settings && settings.webExperienceId);
                const positionId = Breinify.UTL.isNonEmptyString(settings && settings.positionId);
                if (webExperienceId === null || webExperienceId === runtime.webExId || typeof document !== "object" ||
                    typeof document.createElement !== "function") {
                    return null;
                }

                const container = document.createElement("div");
                container.setAttribute("data-br-webexpid", webExperienceId);
                if (positionId !== null) {
                    container.setAttribute("data-br-webexppos", positionId);
                }
                this._applyClasses(container, settings && settings.classes);
                this._applyAttributes(container, settings && settings.attributes);
                // publish before insertion so a synchronously activated child sees the parent's attribution
                Breinify.plugins.webExperiences.setActivityContext(container, _private.createActivityContext(runtime));
                return container;
            },

            _applyClasses: function (container, classes) {
                if (!Array.isArray(classes) || !container.classList) {
                    return;
                }

                for (let i = 0; i < classes.length; i++) {
                    const className = Breinify.UTL.isNonEmptyString(classes[i]);
                    if (className !== null) {
                        container.classList.add(className);
                    }
                }
            },

            _applyAttributes: function (container, attributes) {
                if (!$.isPlainObject(attributes)) {
                    return;
                }

                const attributeNames = Object.keys(attributes);
                for (let i = 0; i < attributeNames.length; i++) {
                    const attributeName = Breinify.UTL.isNonEmptyString(attributeNames[i]);
                    if (attributeName === null || this._isReservedAttribute(attributeName) ||
                        typeof attributes[attributeNames[i]] !== "string") {
                        continue;
                    }

                    container.setAttribute(attributeName, attributes[attributeNames[i]]);
                }
            },

            _isReservedAttribute: function (attributeName) {
                const normalizedName = attributeName.toLowerCase();
                return normalizedName === "data-br-webexpid" || normalizedName === "data-br-webexppos";
            }
        }
    };

    /*
     * Condition implementations are isolated by type. A direct conditions
     * array is an implicit all condition; explicit all and any conditions can
     * nest further condition arrays. The condition groups themselves are
     * evaluated in order. Each condition can add preEvaluate, evaluate, and
     * optional scheduling helpers as defined by its generated evaluation
     * contract. Methods prefixed with _ are private helpers of the individual
     * condition implementation.
     */
    // registry keys must match the lowercase names returned by getConditionType
    const conditions = {

        /** Counts DOM matches without involving feature definitions, FeatureStorage, or Discovery. */
        elementexists: {
            evaluate: function (condition, runtime, visiting) {
                const lifecycle = runtime.elementLifecycle;
                const settings = condition.settings;
                let state = lifecycle.states.get(condition);
                if (!state) {
                    state = {stopped: false, matched: false, timer: null, revision: -1};
                    lifecycle.states.set(condition, state);
                }
                if (state.matched) {
                    _private.publishConditionBindings(visiting, 'elementExists', {count: state.count});
                    return true;
                }
                if (state.stopped) return false;
                if (state.revision !== lifecycle.revision) {
                    const count = runtime.iterationElement
                        ? _private.getTargets({settings: {selector: settings.selector}}, null, runtime).length
                        : document.querySelectorAll(settings.selector).length;
                    state.count = count;
                    state.matched = this._matches(count, settings.match || {});
                    state.revision = lifecycle.revision;
                }
                if (state.matched) {
                    _private.clearConditionWait(lifecycle, state);
                    _private.publishConditionBindings(visiting, 'elementExists', {count: state.count});
                    return true;
                }
                return _private.waitForCondition(runtime, lifecycle, state, settings, function () {
                    conditions.elementexists._notify(runtime, lifecycle);
                });
            },

            _matches: function (count, match) {
                if (count <= 0) return false;
                switch (match.operator || 'AT_LEAST') {
                    case 'AT_LEAST': return count >= (match.count === undefined ? 1 : match.count);
                    case 'EXACTLY': return count === match.count;
                    case 'LESS_THAN': return count < match.count;
                    case 'BETWEEN': return count >= match.min && count <= match.max;
                    default: return false;
                }
            },

            /** Browser CSS parsing is authoritative; an invalid selector must not fall through to default actions. */
            _validate: function (runtime) {
                if (runtime.elementConfigValid !== undefined) return runtime.elementConfigValid;
                runtime.elementConfigValid = runtime.elementConditions.every(function (condition) {
                    const settings = condition.settings;
                    if (!$.isPlainObject(settings) || Breinify.UTL.isNonEmptyString(settings.selector) === null) {
                        return false;
                    }
                    try {
                        document.createDocumentFragment().querySelector(settings.selector);
                        return true;
                    } catch (error) {
                        return false;
                    }
                });
                return runtime.elementConfigValid;
            },

            _preparePage: function (runtime) {
                if (runtime.elementConditions.length === 0) return;
                const page = _private.getDecisionPageKey();
                if (runtime.elementLifecycle && runtime.elementLifecycle.page === page) return;
                if (runtime.elementLifecycle) {
                    this._dispose(runtime);
                    _private.resetAppliedActions(runtime);
                }
                runtime.elementLifecycle = {
                    page: page, startedAt: Date.now(), states: new WeakMap(), timers: new Set(),
                    scheduled: null, revision: 0
                };
            },

            /** Coalesces the existing Trigger observer's events, including removals, into one document-wide check. */
            _schedule: function (runtime) {
                this._preparePage(runtime);
                const lifecycle = runtime.elementLifecycle;
                if (lifecycle.scheduled !== null) return;
                lifecycle.scheduled = window.setTimeout(function () {
                    lifecycle.scheduled = null;
                    lifecycle.revision++;
                    conditions.elementexists._notify(runtime, lifecycle);
                }, 50);
            },

            _notify: function (runtime, lifecycle) {
                if (!_private.isCurrentRuntime(runtime) ||
                    lifecycle.page !== _private.getDecisionPageKey() || !_private.isRuntimeActive(runtime)) return;
                runtime.module.onChange({type: 'elementCondition'});
            },

            _dispose: function (runtime) {
                const lifecycle = runtime.elementLifecycle;
                if (!lifecycle) return;
                window.clearTimeout(lifecycle.scheduled);
                lifecycle.timers.forEach(function (timer) { window.clearTimeout(timer); });
            }
        },

        /**
         * A missing call is pending. Recognized calls remain true for the current page visit.
         * Recognition is independent of whether this condition participates in a successful group.
         */
        trigger: {
            evaluate: function (condition, runtime, visiting) {
                const settings = _private.getConditionSettings(condition) || {};
                const name = settings.triggerName;
                const frequency = settings.frequency || 'oncePerPage';
                if (!_private.isTriggerIdentifier(name) ||
                    (frequency !== 'oncePerPage' && frequency !== 'everyTriggerCall')) return false;
                const calls = _private.getTriggerCalls(runtime.webExId, name);
                if (calls === 0) return null;
                if (visiting && visiting.triggers) {
                    const count = frequency === 'oncePerPage' ? 1 : calls;
                    const key = JSON.stringify([name, frequency]);
                    visiting.triggers.set(key, count);
                }
                return true;
            },

            _preparePage: function (runtime) {
                if (!runtime.triggerConditions || runtime.triggerConditions.length === 0) return;
                const page = _private.getDecisionPageKey();
                if (runtime.triggerPage === page) return;
                if (runtime.triggerPage !== undefined) _private.resetAppliedActions(runtime);
                runtime.triggerPage = page;
                runtime.triggerGroups = new Map();
            }
        },

        /** Compares the pathname, activation captures, or decoded values of a named query parameter. */
        url: {
            evaluate: function (condition, runtime) {
                const settings = _private.getConditionSettings(condition);
                if (!$.isPlainObject(settings)) return false;
                if (settings.source && settings.source.type === 'QUERY_PARAMETER') {
                    return this._matchesQueryParameter(settings);
                }
                const value = this._getValue(settings, runtime);
                // unavailable captures must not match negative operators either
                if (value === null) return false;
                return this._matches(value, settings);
            },

            _getValue: function (settings, runtime) {
                const source = $.isPlainObject(settings.source) ? settings.source : {};
                if (source.type === 'PATHNAME') {
                    return window.location.pathname;
                } else if (source.type === 'ACTIVATION_GROUP') {
                    return Breinify.plugins.webExperiences.getActivationGroup(runtime.module, source.group);
                }
                return null;
            },

            _matchesQueryParameter: function (settings) {
                const name = settings.source.name;
                if (Breinify.UTL.isNonEmptyString(name) === null) return false;
                const params = new URLSearchParams(window.location.search);
                const values = params.getAll(name);
                // a missing parameter is not an empty value, including for negative comparisons
                if (values.length === 0) return false;
                const negative = settings.operator === 'NOT_EQUALS' || settings.operator === 'NOT_CONTAINS' ||
                    settings.operator === 'IS_NOT_ONE_OF';
                const matches = value => this._matches(value, settings);
                return negative ? values.every(matches) : values.some(matches);
            },

            _matches: function (actual, settings) {
                const operator = settings.operator;
                const caseSensitive = settings.caseSensitive !== false;
                if (operator === 'REGEX') {
                    if (typeof settings.value !== 'string') return false;
                    try {
                        return new RegExp(settings.value, caseSensitive ? '' : 'i').test(actual);
                    } catch (e) {
                        return false;
                    }
                }
                const normalize = value => caseSensitive ? value : value.toLowerCase();
                const value = normalize(actual);
                if (operator === 'IS_ONE_OF' || operator === 'IS_NOT_ONE_OF') {
                    const values = settings.values;
                    if (!Array.isArray(values) || values.length === 0 ||
                        values.some(entry => typeof entry !== 'string')) return false;
                    const matched = values.some(entry => normalize(entry) === value);
                    return operator === 'IS_ONE_OF' ? matched : !matched;
                } else if (typeof settings.value !== 'string') {
                    return false;
                }
                const expected = normalize(settings.value);
                switch (operator) {
                    case 'EQUALS': return value === expected;
                    case 'NOT_EQUALS': return value !== expected;
                    case 'STARTS_WITH': return value.startsWith(expected);
                    case 'ENDS_WITH': return value.endsWith(expected);
                    case 'CONTAINS': return value.includes(expected);
                    case 'NOT_CONTAINS': return !value.includes(expected);
                    default: return false;
                }
            }
        },

        /** Combines all nested conditions. */
        all: {
            evaluate: function (condition, runtime, visiting) {
                const nestedConditions = this._getConditions(condition);
                let pending = false;
                for (let i = 0; i < nestedConditions.length; i++) {
                    const result = _private.evaluateCondition(runtime, nestedConditions[i], visiting);
                    if (result === false) {
                        return false;
                    }
                    pending = result === null || pending;
                }

                return pending ? null : nestedConditions.length > 0;
            },

            _getConditions: function (condition) {
                const settings = _private.getConditionSettings(condition);
                return settings && Array.isArray(settings.conditions) ? settings.conditions : [];
            }
        },

        /** Matches when at least one nested condition matches. */
        any: {
            evaluate: function (condition, runtime, visiting) {
                const nestedConditions = this._getConditions(condition);
                let pending = false;
                for (let i = 0; i < nestedConditions.length; i++) {
                    const result = _private.evaluateCondition(runtime, nestedConditions[i], visiting);
                    if (result === true) {
                        return true;
                    }
                    pending = result === null || pending;
                }

                return pending ? null : false;
            },

            _getConditions: function (condition) {
                const settings = _private.getConditionSettings(condition);
                return settings && Array.isArray(settings.conditions) ? settings.conditions : [];
            }
        },

        /**
         * Compares a declared feature, with bounded waiting for a relevant observation.
         * null means pending, not false: ordered branches must not select a fallback prematurely.
         */
        feature: {
            evaluate: function (condition, runtime, visiting) {
                const settings = _private.getConditionSettings(condition) || {};
                const storage = Breinify.plugins.featureStorage;
                const lifecycle = runtime.featureLifecycle;
                const key = '__br_feature.' + settings.featureId;
                let state = lifecycle.states.get(condition);
                if (!state) {
                    state = {stopped: false, timer: null};
                    lifecycle.states.set(condition, state);
                } else if (state.stopped) {
                    return false;
                }

                const value = storage.get(key);
                const observation = storage.observation(key);
                const source = settings.source || 'CURRENT';
                const relevant = source === 'CURRENT' ||
                    source === 'PAGE' && observation && observation.pageId === lifecycle.pageId ||
                    source === 'CHANGE' && observation && observation.changedPageId === lifecycle.pageId;
                if (value !== null && typeof value !== 'undefined' && relevant) {
                    _private.clearConditionWait(lifecycle, state);
                    const definition = storage.getFeatureDefinition(key);
                    const matched = this._compare(value, definition && definition.valueType, settings);
                    if (matched) _private.publishConditionBindings(visiting, 'feature', {value: value});
                    return matched;
                }
                return _private.waitForCondition(runtime, lifecycle, state, settings, function () {
                    if (runtime.featureLifecycle === lifecycle) conditions.feature._notify(runtime);
                });
            },

            /** Type compatibility is checked against the feature definition, never inferred from its current value. */
            _compare: function (value, type, settings) {
                const operator = settings.operator;
                const fold = function (entry) {
                    return settings.caseSensitive === false && typeof entry === 'string' ? entry.toLowerCase() : entry;
                };
                const expected = fold(settings.value);
                const values = Array.isArray(settings.values) ? settings.values.map(fold) : [];
                if (type === 'STRING_ARRAY') {
                    if (!Array.isArray(value) || !value.every(function (entry) { return typeof entry === 'string'; })) {
                        return false;
                    }
                    const actual = value.map(fold);
                    const contains = function (entry) { return actual.indexOf(entry) !== -1; };
                    if (values.length === 0) return false;
                    if (operator === 'CONTAINS_ANY') return values.some(contains);
                    if (operator === 'CONTAINS_ALL') return values.every(contains);
                    if (operator === 'CONTAINS_NONE') return !values.some(contains);
                    return false;
                } else if (type === 'STRING' && typeof value === 'string') {
                    const actual = fold(value);
                    if (operator === 'IS_ONE_OF') return values.indexOf(actual) !== -1;
                    if (operator === 'IS_NOT_ONE_OF') return values.length > 0 && values.indexOf(actual) === -1;
                    if (typeof expected !== 'string') return false;
                    if (operator === 'EQUALS') return actual === expected;
                    if (operator === 'NOT_EQUALS') return actual !== expected;
                    if (operator === 'CONTAINS') return actual.indexOf(expected) !== -1;
                    if (operator === 'STARTS_WITH') return actual.startsWith(expected);
                    if (operator === 'ENDS_WITH') return actual.endsWith(expected);
                    return false;
                } else if (type === 'BOOLEAN') {
                    return operator === 'EQUALS' && typeof value === 'boolean' && value === expected;
                } else if ((type === 'INTEGER' || type === 'FLOATING_NUMBER') &&
                    typeof value === 'number' && isFinite(value)) {
                    if (operator === 'BETWEEN') {
                        return typeof settings.from === 'number' && typeof settings.to === 'number' &&
                            value >= settings.from && value < settings.to;
                    } else if (typeof expected !== 'number' || !isFinite(expected)) {
                        return false;
                    }
                    if (operator === 'EQUALS') return value === expected;
                    if (operator === 'NOT_EQUALS') return value !== expected;
                    if (operator === 'GREATER_THAN') return value > expected;
                    if (operator === 'GREATER_THAN_OR_EQUAL') return value >= expected;
                    if (operator === 'LESS_THAN') return value < expected;
                    if (operator === 'LESS_THAN_OR_EQUAL') return value <= expected;
                }
                return false;
            },

            _notify: function (runtime) {
                if (!_private.isCurrentRuntime(runtime)) return;
                if (!runtime.module.isValidPage || runtime.module.isValidPage() === true) {
                    runtime.module.onChange({type: 'feature'});
                }
            },

            /** One subscription per experience; observations are already batched by FeatureStorage. */
            _initialize: function (runtime) {
                const featureConditions = _private.getConfiguredConditions(runtime).filter(function (condition) {
                    return _private.getConditionType(condition) === 'feature';
                });
                const names = featureConditions.map(function (condition) {
                    return '__br_feature.' + condition.settings.featureId;
                });
                if (runtime.config?.iteration?.type === 'FEATURE') {
                    names.push('__br_feature.' + runtime.config.iteration.featureId);
                }
                const decisionConditions = _private.getDecisionSettings(runtime).conditions || [];
                decisionConditions.forEach(function (condition) {
                    const input = condition && condition.settings && condition.settings.input;
                    if (input && input.source === 'FEATURE') names.push('__br_feature.' + input.featureId);
                });
                if (names.length === 0 || !Breinify.plugins.featureStorage) return;
                runtime.disposeFeatureListener = Breinify.plugins.featureStorage.onFeatureObservation(names, function () {
                    _private.refreshDecisionInputs(runtime);
                    conditions.feature._notify(runtime);
                });
            },

            _preparePage: function (runtime) {
                if (!runtime.disposeFeatureListener) return true;
                if (runtime.module.isValidPage && runtime.module.isValidPage() !== true) return false;
                const pageId = Breinify.plugins.featureStorage.getPageId();
                if (runtime.featureLifecycle && runtime.featureLifecycle.pageId === pageId) return true;
                this._clearTimers(runtime);
                if (runtime.featureLifecycle) {
                    _private.resetAppliedActions(runtime);
                }
                runtime.featureLifecycle = {
                    pageId: pageId, startedAt: Date.now(), states: new WeakMap(), timers: new Set()
                };
                return true;
            },

            _clearTimers: function (runtime) {
                if (!runtime.featureLifecycle) return;
                runtime.featureLifecycle.timers.forEach(function (timer) { window.clearTimeout(timer); });
            }
        },

        /**
         * Resolves an opaque backend decision result returned for this
         * web-experience. The browser receives only the reference and the
         * boolean result and backend-provided output bindings, never the backend condition settings.
         */
        decision: {
            evaluate: function (condition, runtime, visiting) {
                const refId = _private.getDecisionReferenceId(condition);
                const matched = _private.getDecisionConditionResult(runtime, refId) === true;
                if (matched) {
                    const bindings = runtime.decision.conditionCache[refId]?.bindings;
                    if ($.isPlainObject(bindings)) {
                        Object.keys(bindings).forEach(function (name) {
                            _private.publishConditionBindings(visiting, name, bindings[name]);
                        });
                    }
                }
                return matched;
            }
        },

        /**
         * Assigns a stable random result to this condition for the current
         * browser session. The opaque reference is generated by Script
         * Creator, so each configured random condition has its own result.
         */
        random: {
            evaluate: function (condition, runtime) {
                return _private.getRandomConditionResult(runtime, condition);
            }
        },

        /**
         * Provides a low-cost browser-side device-type candidate. It is not a
         * final result; Customer Journey remains authoritative for user-agent
         * classification through the decision service.
         */
        devicetype: {

            /**
             * This method deliberately performs only a simple browser check. The
             * backend may classify the same user-agent more thoroughly.
             */
            preEvaluate: function (condition) {
                const settings = condition && condition.settings;
                const configuredTypes = settings && Array.isArray(settings.types) ? settings.types : [];
                const currentType = this._determineDeviceType();

                return configuredTypes.indexOf(currentType) > -1;
            },

            _determineDeviceType: function () {
                const userAgent = typeof navigator === "object" && typeof navigator.userAgent === "string"
                    ? navigator.userAgent
                    : "";

                if (/iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent)) {
                    return "MOBILE";
                } else if (/Android.*Mobile|iPhone|iPod|Mobile|Windows Phone|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)) {
                    return "MOBILE";
                }

                return "DESKTOP";
            }
        },

        /**
         * Resolves recurring daily time ranges in the selected browser
         * timezone.
         */
        timeofday: {
            evaluate: function (condition) {
                const settings = _private.getConditionSettings(condition);
                const parts = _private.getZonedDateParts(new Date(), settings);
                if (!parts) {
                    return false;
                }

                const currentTime = parts.hour * 60 + parts.minute;
                const ranges = _private.getTemporalRanges(condition);
                for (let i = 0; i < ranges.length; i++) {
                    if (_private.isValueInTemporalRange(currentTime, ranges[i], this._parse)) {
                        return true;
                    }
                }

                return false;
            },

            nextEvaluationDelay: function (condition, now) {
                return _private.getNextMinuteEvaluationDelay(now);
            },

            _parse: function (value) {
                if (typeof value !== "string" || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) {
                    return null;
                }

                return parseInt(value.substring(0, 2), 10) * 60 + parseInt(value.substring(3, 5), 10);
            }
        },

        /**
         * Resolves annual or absolute calendar-date ranges in the selected
         * browser timezone.
         */
        calendardate: {
            evaluate: function (condition) {
                const settings = _private.getConditionSettings(condition);
                const parts = _private.getZonedDateParts(new Date(), settings);
                if (!parts) {
                    return false;
                }

                const isAnnual = settings && settings.mode === "ANNUAL";
                const parser = isAnnual ? this._parseAnnual : this._parseAbsolute;
                const currentDate = isAnnual
                    ? parts.month * 100 + parts.day
                    : parts.year * 10000 + parts.month * 100 + parts.day;
                const ranges = _private.getTemporalRanges(condition);
                for (let i = 0; i < ranges.length; i++) {
                    if (_private.isValueInTemporalRange(currentDate, ranges[i], parser)) {
                        return true;
                    }
                }

                return false;
            },

            nextEvaluationDelay: function (condition, now) {
                return _private.getNextMinuteEvaluationDelay(now);
            },

            _parseAnnual: function (value) {
                if (typeof value !== "string" ||
                    !/^(?:0[1-9]|1[0-2])\/(?:0[1-9]|[12]\d|3[01])$/.test(value)) {
                    return null;
                }

                const parts = value.split("/");
                return parseInt(parts[0], 10) * 100 + parseInt(parts[1], 10);
            },

            _parseAbsolute: function (value) {
                if (typeof value !== "string" ||
                    !/^\d{4}\/(?:0[1-9]|1[0-2])\/(?:0[1-9]|[12]\d|3[01])$/.test(value)) {
                    return null;
                }

                const parts = value.split("/");
                return parseInt(parts[0], 10) * 10000 + parseInt(parts[1], 10) * 100 +
                    parseInt(parts[2], 10);
            }
        },

        /**
         * Resolves absolute Unix epoch-millisecond ranges.
         */
        datetime: {
            evaluate: function (condition) {
                const currentTime = Date.now();
                const ranges = _private.getTemporalRanges(condition);
                for (let i = 0; i < ranges.length; i++) {
                    if (_private.isValueInTemporalRange(currentTime, ranges[i], this._parse)) {
                        return true;
                    }
                }

                return false;
            },

            nextEvaluationDelay: function (condition, now) {
                let delay = null;
                const ranges = _private.getTemporalRanges(condition);
                for (let i = 0; i < ranges.length; i++) {
                    const range = ranges[i];
                    ["from", "to"].forEach(function (endpoint) {
                        if (range && typeof range[endpoint] === "number" && isFinite(range[endpoint]) &&
                            range[endpoint] > now) {
                            const endpointDelay = range[endpoint] - now + 25;
                            delay = delay === null ? endpointDelay : Math.min(delay, endpointDelay);
                        }
                    });
                }

                return delay;
            },

            _parse: function (value) {
                return typeof value === "number" && isFinite(value) ? value : null;
            }
        },

        dayofweek: {
            evaluate: function (condition) {
                const settings = _private.getConditionSettings(condition);
                const parts = _private.getZonedDateParts(new Date(), settings);
                const configuredDays = settings && Array.isArray(settings.days) ? settings.days : [];
                const currentDay = parts && parts.weekday ? parts.weekday.toUpperCase() : null;
                for (let i = 0; i < configuredDays.length; i++) {
                    if (String(configuredDays[i]).toUpperCase() === currentDay) {
                        return true;
                    }
                }
                return false;
            },

            nextEvaluationDelay: function (condition, now) {
                return _private.getNextMinuteEvaluationDelay(now);
            }
        }
    };

    const _private = {
        // fallback when persistent browser storage is unavailable
        suppressionExpirations: new Map(),

        getSuppressionKey: function (runtime) {
            const config = Breinify.config();
            return JSON.stringify([config.apiKey || '', runtime.webExId]);
        },

        getSuppressionExecutionKey: function (runtime) {
            return this.getDecisionPageKey() + '|' + this.getActionStateIndex(runtime, 0);
        },

        readSuppression: function (runtime) {
            const key = this.getSuppressionKey(runtime);
            const now = Date.now();
            const entries = {};
            const storage = this.getBrowserStorage(DECISION_CACHE_SCOPE_PERSISTENT);
            if (storage) {
                try {
                    const stored = storage.getJson(SUPPRESSION_STORAGE_KEY);
                    if ($.isPlainObject(stored) && stored.version === 1 && $.isPlainObject(stored.entries)) {
                        Object.keys(stored.entries).forEach(function (id) {
                            const expiry = stored.entries[id];
                            if (Number.isFinite(expiry) && expiry > now) entries[id] = expiry;
                        });
                    }
                } catch (e) {
                    // corrupted or blocked storage must not prevent action execution
                }
            }
            this.suppressionExpirations.forEach(function (expiry, id) {
                if (expiry <= now) this.suppressionExpirations.delete(id);
                else entries[id] = Math.max(entries[id] || 0, expiry);
            }, this);
            const expiresAt = entries[key] || 0;
            return {key: key, expiresAt: expiresAt, entries: entries, storage: storage};
        },

        extendExperienceSuppression: function (runtime, seconds) {
            if (!Number.isInteger(seconds) || seconds <= 0 || seconds > 2147483647) return;
            const state = this.readSuppression(runtime);
            const expiresAt = Math.max(state.expiresAt, Date.now() + seconds * 1000);
            this.suppressionExpirations.set(state.key, expiresAt);
            state.entries[state.key] = expiresAt;
            if (state.storage) {
                try {
                    state.storage.setJson(SUPPRESSION_STORAGE_KEY,
                        {version: 1, entries: state.entries});
                } catch (e) {
                    // keep the in-memory cooldown when storage is disabled or full
                }
            }
        },

        isExperienceSuppressed: function (runtime) {
            const state = this.readSuppression(runtime);
            if (state.expiresAt === 0) return false;
            if (runtime.iterationParent && runtime.iterationCompleted !== true) return false;
            // the initiating branch may finish its existing async actions, but not start another execution
            return runtime.suppressionExecutionActive !== true ||
                runtime.suppressionExecution !== this.getSuppressionExecutionKey(runtime);
        },

        beginExperienceExecution: function (runtime) {
            const executionKey = this.getSuppressionExecutionKey(runtime);
            if (runtime.suppressionExecution === executionKey && runtime.suppressionExecutionActive === true) return;
            const seconds = runtime.config?.actionDefaults?._suppression?.durationInSec;
            this.extendExperienceSuppression(runtime, seconds);
            runtime.suppressionExecution = executionKey;
            runtime.suppressionExecutionActive = true;
        },

        createRuntime: function (module, webExId, webExVersionId, config) {
            return {
                module: module,
                config: config,
                requiresConditionBindings: /%%\s*condition\./.test(JSON.stringify(config?.actions || {})),
                webExId: webExId,
                webExVersionId: webExVersionId,
                appliedTargets: [],
                applicationCounts: [],
                executedActions: [],
                appliedSnippets: {},
                observedSnippets: {},
                javascript: {page: this.getDecisionPageKey(), entries: {}},
                conditionResults: {},
                randomConditionResults: {},
                selectedGroupId: DEFAULT_ACTION_GROUP,
                decision: {
                    inFlight: false,
                    resolved: false,
                    status: DECISION_STATUS_IDLE,
                    matched: null,
                    pageDecisionPageKey: null,
                    failurePageKey: null,
                    conditionResults: {},
                    conditionCache: {},
                    splitTestData: null
                },
                activity: {
                    reportedPageKey: null
                },
                conditionEvaluationTimer: null
            };

        },

        runtimes: {},
        iterationSequence: 0,

        /**
         * Child runtimes reuse the ordinary evaluator with independent actions, waits, and decision results.
         * DOM references remain browser-local and never enter serialized placeholders.
         */
        isCurrentRuntime: function (runtime) {
            if (!runtime || runtime.disposed) return false;
            const parent = runtime.iterationParent;
            if (!parent) return this.getRuntime(runtime.webExId, runtime.webExVersionId) === runtime;
            return this.isCurrentRuntime(parent) && parent.iterationState?.children.get(runtime.iterationKey) === runtime &&
                runtime.iterationPage === this.getDecisionPageKey() &&
                (!runtime.iterationElement || runtime.iterationElement.isConnected);
        },

        disposeRuntime: function (runtime) {
            runtime.disposed = true;
            actionJavascript.cancel(runtime);
            if (runtime.iterationRequestId) {
                const batch = this.decisionBatches[this.getDecisionService(runtime)];
                if (batch) delete batch.requests[runtime.iterationRequestId];
            }
            if (runtime.iterationState) {
                runtime.iterationState.children.forEach(this.disposeRuntime.bind(this));
                runtime.iterationState.children.clear();
            }
            window.clearTimeout(runtime.iterationTimer);
            actions.showRecommendationBubble._cancel(runtime);
            if (runtime.disposeBubbleListener) runtime.disposeBubbleListener();
            actions.showAnimation._cancel(runtime);
            if (runtime.disposeAnimationListener) runtime.disposeAnimationListener();
            conditions.elementexists._dispose(runtime);
            conditions.feature._clearTimers(runtime);
            if (runtime.disposeFeatureListener) runtime.disposeFeatureListener();
            window.clearTimeout(runtime.conditionEvaluationTimer);
        },

        scheduleIteration: function (runtime) {
            if (!this.isCurrentRuntime(runtime) || runtime.iterationTimer != null) return;
            runtime.iterationTimer = window.setTimeout(function () {
                runtime.iterationTimer = null;
                if (_private.isCurrentRuntime(runtime)) UiModifyContent.handle(runtime.webExId, runtime.webExVersionId,
                    {type: 'iteration'});
            }, 50);
        },

        /** Missing values skip an item; zero and false remain available to typed consumers. */
        hasIterationValue: function (value) {
            return value !== null && value !== undefined &&
                (typeof value !== 'string' || value.trim().length > 0);
        },

        readIterationEntries: function (runtime) {
            if (!Breinify.UTL.placeholders) throw new Error('Iteration requires an updated Breinify core SDK.');
            const config = runtime.config.iteration;
            let entries;
            if (config.type === 'SELECTOR') {
                entries = Array.from(document.querySelectorAll(config.selector));
            } else if (config.type === 'FEATURE') {
                const storage = Breinify.plugins.featureStorage;
                const value = storage && storage.get('__br_feature.' + config.featureId);
                if (value == null) return [];
                if (!Array.isArray(value)) throw new Error('Iteration feature must contain an array.');
                entries = value;
            } else {
                throw new Error('Unsupported iteration type.');
            }
            if (entries.length > MAX_ITERATION_ITEMS) {
                throw new Error('Iteration supports at most ' + MAX_ITERATION_ITEMS + ' items per page.');
            }
            const extract = config.extract;
            let extractor = null;
            if (extract?.type === 'JAVASCRIPT') {
                const resolved = this.resolveSnippet(runtime, extract.snippetId);
                if (!resolved) {
                    // wait for registration rather than evaluating a source string
                    if (!runtime.observedSnippets.iteration && Breinify.plugins.snippetManager) {
                        runtime.observedSnippets.iteration = true;
                        Breinify.plugins.snippetManager.onSnippetRegistered(extract.snippetId, function () {
                            runtime.observedSnippets.iteration = false;
                            _private.scheduleIteration(runtime);
                        });
                    }
                    return [];
                }
                if (typeof resolved.value !== 'function') throw new Error('Iteration extractor must be a function.');
                extractor = resolved.value;
            }
            const occurrences = new Map();
            const result = [];
            entries.forEach(function (original, index) {
                try {
                    const element = config.type === 'SELECTOR' ? original : null;
                    if (!element && !this.hasIterationValue(original)) return;
                    // freeze the input before extraction so originalValue cannot be changed by the extractor
                    const originalValue = element ? undefined : PLACEHOLDER_TOOLS.snapshot(original);
                    const context = element ? {$el: $(element)} : {
                        originalValue: originalValue, featureId: config.featureId
                    };
                    let value = originalValue;
                    if (extract) {
                        if (extract.type === 'ATTRIBUTE' && element) value = element.getAttribute(extract.attribute);
                        else if (extractor) value = extractor.call(runtime.module, element ? context.$el : originalValue,
                            {iteration: context});
                        else throw new Error('Unsupported iteration extraction.');
                        if (!this.hasIterationValue(value)) return;
                    }
                    // snapshots reject promises, functions, DOM nodes, cycles, and unsafe object keys
                    const values = {};
                    if (value !== undefined) values.value = value;
                    if (!element) {
                        values.originalValue = originalValue;
                        values.featureId = config.featureId;
                    }
                    const snapshot = PLACEHOLDER_TOOLS.snapshot(values);
                    const fingerprint = JSON.stringify(snapshot);
                    let key = element;
                    if (!element) {
                        const identity = JSON.stringify(snapshot.originalValue);
                        const occurrence = occurrences.get(identity) || 0;
                        occurrences.set(identity, occurrence + 1);
                        key = identity + ':' + occurrence;
                    }
                    result.push({key: key, element: element, values: snapshot, fingerprint: fingerprint, index: index});
                } catch (error) {
                    this.logActionError({type: 'iteration.extract'}, error, runtime);
                    this.sendRenderedElementActivity(runtime, false,
                        renderedElementStatusCodes.RENDERING_FAILED, this.getActivityActionGroup(runtime));
                }
            }, this);
            return result;
        },

        reconcileIteration: function (runtime) {
            const page = this.getDecisionPageKey();
            let state = runtime.iterationState;
            if (!state || state.page !== page) {
                if (state) state.children.forEach(this.disposeRuntime.bind(this));
                state = {page: page, children: new Map()};
                runtime.iterationState = state;
            }
            const entries = this.readIterationEntries(runtime);
            const retained = new Set();
            // admit siblings together before any action starts the experience-wide cooldown
            const admitted = !this.isExperienceSuppressed(runtime);
            entries.forEach(function (entry) {
                let child = state.children.get(entry.key);
                if (child && child.iterationFingerprint !== entry.fingerprint) {
                    this.disposeRuntime(child);
                    state.children.delete(entry.key);
                    child = null;
                }
                if (!child && admitted) {
                    const module = Object.create(runtime.module);
                    child = this.createRuntime(module, runtime.webExId, runtime.webExVersionId, runtime.config);
                    child.iterationParent = runtime;
                    child.iterationKey = entry.key;
                    child.iterationPage = page;
                    child.iterationElement = entry.element;
                    child.iterationFingerprint = entry.fingerprint;
                    child.iterationValues = entry.values;
                    child.iteration = $.extend({}, entry.values);
                    if (entry.element) child.iteration.$el = $(entry.element);
                    child.iterationRequestId = this.key(runtime.webExId, runtime.webExVersionId) + ':' +
                        (++this.iterationSequence);
                    child.elementConditions = runtime.elementConditions;
                    child.triggerConditions = runtime.triggerConditions;
                    module.onChange = function () { _private.scheduleIteration(runtime); };
                    // only the parent owns the feature subscription; it wakes all current children
                    if (runtime.disposeFeatureListener) child.disposeFeatureListener = function () {};
                    state.children.set(entry.key, child);
                    this.loadDecisionCache(child);
                    actions.showAnimation._initialize(child);
                    actions.showRecommendationBubble._initialize(child);
                }
                if (child) {
                    child.iteration.index = entry.index;
                    retained.add(entry.key);
                }
            }, this);
            state.children.forEach(function (child, key) {
                if (!retained.has(key)) {
                    this.disposeRuntime(child);
                    state.children.delete(key);
                }
            }, this);
            return state;
        },

        handleIteration: function (runtime, data) {
            try {
                if (!this.isRuntimeActive(runtime)) {
                    if (runtime.iterationState) {
                        runtime.iterationState.children.forEach(this.disposeRuntime.bind(this));
                        runtime.iterationState.children.clear();
                    }
                    return false;
                }
                const state = this.reconcileIteration(runtime);
                state.children.forEach(function (child) { UiModifyContent.handleRuntime(child, data); });
                return true;
            } catch (error) {
                if (runtime.iterationState) {
                    runtime.iterationState.children.forEach(this.disposeRuntime.bind(this));
                    runtime.iterationState.children.clear();
                }
                this.logActionError({type: 'iteration'}, error, runtime);
                this.sendRenderedElementActivity(runtime, false, renderedElementStatusCodes.INVALID_CONFIGURATION, null);
                return false;
            }
        },
        decisionPageHref: null,
        decisionPageVisit: 0,
        decisionPageObserverAdded: false,
        triggerPageObserverAdded: false,
        decisionBatches: {},
        triggerCalls: new Map(),

        isTriggerIdentifier: function (value) {
            return typeof value === 'string' && value.length > 0 && value.trim() === value;
        },

        getTriggerCalls: function (webExId, name) {
            this.getDecisionPageKey();
            const names = this.triggerCalls.get(webExId);
            return names ? names.get(name) || 0 : 0;
        },

        /*
         * Actions are grouped in the generated configuration. The selected
         * condition group's action list is used. An optional _default action
         * list is used only when no condition group matches. A decision
         * response supplies opaque backend condition results; action groups
         * remain local and are selected after the complete group is evaluated.
         */

        getActionSettings: function (action) {
            return action && action.settings && typeof action.settings === "object"
                ? action.settings
                : null;
        },

        isRuntimeConfigurationValid: function (runtime) {
            const config = runtime && runtime.config;
            if (!$.isPlainObject(config) || !$.isPlainObject(config.actions)) {
                return false;
            }

            if (typeof config.conditionsGroups !== "undefined" && !Array.isArray(config.conditionsGroups)) {
                return false;
            }

            const actionGroups = Object.keys(config.actions);
            for (let i = 0; i < actionGroups.length; i++) {
                const configuredActions = config.actions[actionGroups[i]];
                if (!Array.isArray(configuredActions)) {
                    return false;
                }

                for (let j = 0; j < configuredActions.length; j++) {
                    const action = configuredActions[j];
                    const actionType = action && Breinify.UTL.isNonEmptyString(action.type);
                    if (!$.isPlainObject(action) || actionType === null || !actions[actionType] ||
                        !$.isPlainObject(action.settings)) {
                        return false;
                    }
                }
            }

            const conditionGroups = Array.isArray(config.conditionsGroups) ? config.conditionsGroups : [];
            for (let i = 0; i < conditionGroups.length; i++) {
                const conditionGroup = conditionGroups[i];
                const actionGroup = $.isPlainObject(conditionGroup)
                    ? Breinify.UTL.isNonEmptyString(conditionGroup.actionGroup)
                    : null;
                if (actionGroup === null || !Array.isArray(conditionGroup.conditions) ||
                    !Array.isArray(config.actions[actionGroup])) {
                    return false;
                }
            }

            return conditions.elementexists._validate(runtime);
        },

        /** Shared bounded waiting, independent of whether the observed input is a feature or the DOM. */
        waitForCondition: function (runtime, lifecycle, state, settings, notify) {
            if (settings.whenUnavailable === 'FALSE') return false;
            const timeout = typeof settings.waitTimeoutInMs === 'number' ? settings.waitTimeoutInMs : 3000;
            const remaining = lifecycle.startedAt + timeout - Date.now();
            if (remaining <= 0) {
                this.clearConditionWait(lifecycle, state);
                state.stopped = settings.afterTimeout !== 'CONTINUE';
                return false;
            } else if (state.timer === null) {
                state.timer = window.setTimeout(function () {
                    lifecycle.timers.delete(state.timer);
                    state.timer = null;
                    if (_private.isCurrentRuntime(runtime)) notify();
                }, remaining);
                lifecycle.timers.add(state.timer);
            }
            return null;
        },

        clearConditionWait: function (lifecycle, state) {
            if (state.timer === null) return;
            window.clearTimeout(state.timer);
            lifecycle.timers.delete(state.timer);
            state.timer = null;
        },

        getActivityState: function (runtime) {
            if (!$.isPlainObject(runtime.activity)) {
                runtime.activity = {
                    reportedPageKey: null
                };
            }

            return runtime.activity;
        },

        hasReportedRenderedElementActivity: function (runtime) {
            const activity = this.getActivityState(runtime);
            const pageKey = this.getDecisionPageKey();
            return activity.reportedPageKey === pageKey;
        },

        hasConfiguredActionGroup: function (runtime, actionGroup) {
            const normalizedActionGroup = Breinify.UTL.isNonEmptyString(actionGroup);
            const configuredActions = runtime && runtime.config && runtime.config.actions;
            return normalizedActionGroup !== null && $.isPlainObject(configuredActions) &&
                Array.isArray(configuredActions[normalizedActionGroup]);
        },

        getActivityActionGroup: function (runtime) {
            if (runtime && runtime.decision && runtime.decision.status === DECISION_STATUS_FAILED) {
                return FAILURE_ACTION_GROUP;
            }

            const actionGroup = runtime && Breinify.UTL.isNonEmptyString(runtime.selectedGroupId);
            return this.hasConfiguredActionGroup(runtime, actionGroup) ? actionGroup : null;
        },

        getSplitTestActivityTags: function (runtime) {
            const splitTestData = runtime?.decision?.splitTestData;
            return Breinify.UTL.user.applySplitTestTags({}, splitTestData, {});
        },

        createActivityContext: function (runtime) {
            return Breinify.plugins.webExperiences.captureActivityContext(runtime.module, {
                ownContext: {tags: this.getSplitTestActivityTags(runtime)}
            });
        },

        createRenderedElementTags: function (runtime, rendered, status, actionGroup) {
            const splitTestTags = this.getSplitTestActivityTags(runtime);
            const tags = {
                widgetType: MODIFY_CONTENT_WIDGET_TYPE,
                campaignWebExId: Breinify.UTL.isNonEmptyString(runtime.webExVersionId),
                status: status,
                rendered: rendered === true,
                groupType: splitTestTags.groupType,
                splitTest: splitTestTags.splitTest,
                group: splitTestTags.group,
                actionType: ACTION_TYPE_EXECUTED
            };

            if (actionGroup !== null) {
                tags.action = actionGroup;
            }

            if (runtime.decision.status === DECISION_STATUS_FAILED && runtime.decision.failure) {
                tags.lookupFailure = $.extend({}, runtime.decision.failure);
            }
            return tags;
        },

        sendRenderedElementActivity: function (runtime, rendered, status, actionGroup) {
            const activity = this.getActivityState(runtime);
            const pageKey = this.getDecisionPageKey();
            const activities = Breinify.plugins && Breinify.plugins.activities;
            const failed = status === renderedElementStatusCodes.RENDERING_FAILED ||
                status === renderedElementStatusCodes.INVALID_CONFIGURATION;
            const alreadyReported = activity.reportedPageKey === pageKey;
            if ((alreadyReported && (!failed || activity.failed === true)) || !activities ||
                typeof activities.generic !== "function") {
                return false;
            }

            try {
                activities.generic(RENDERED_ELEMENT_ACTIVITY_TYPE, {},
                    this.createRenderedElementTags(runtime, rendered, status, actionGroup));
                activity.reportedPageKey = pageKey;
                activity.failed = failed;
                return true;
            } catch (e) {
                return false;
            }
        },

        createRenderedElementOutcome: function (runtime, execution) {
            const actionGroup = this.getActivityActionGroup(runtime);
            const rendered = execution.executed === true;
            let status;
            if (execution.failed === true || runtime.executionErrorPageKey === this.getDecisionPageKey()) {
                status = renderedElementStatusCodes.RENDERING_FAILED;
            } else if (rendered) {
                status = renderedElementStatusCodes.RENDERED;
            } else {
                status = renderedElementStatusCodes.NOT_RENDERED;
            }

            return {
                actionGroup: actionGroup,
                rendered: rendered,
                status: status
            };
        },

        reportRenderedElementOutcome: function (runtime, execution) {
            const previous = runtime.pendingActionOutcome;
            if (runtime.animations || execution.pending || previous) {
                if (previous && previous.group === runtime.selectedGroupId) {
                    execution.executed = execution.executed || previous.executed;
                    execution.failed = execution.failed || previous.failed;
                }
                runtime.pendingActionOutcome = {
                    group: runtime.selectedGroupId, executed: execution.executed, failed: execution.failed
                };
                // delayed playback or snippet injection must not be reported as a completed no-op
                if (execution.pending && !execution.failed) return false;
            }
            const outcome = this.createRenderedElementOutcome(runtime, execution);
            return this.sendRenderedElementActivity(runtime, outcome.rendered, outcome.status, outcome.actionGroup);
        },

        isDecisionRequired: function (runtime) {
            const decision = runtime && runtime.config && runtime.config.decision;
            return $.isPlainObject(decision) && decision.required === true;
        },

        hasPageDecisionEvaluation: function (runtime) {
            const decision = this.getDecisionSettings(runtime);
            return decision.pageEvaluation === true;
        },

        getDecisionSettings: function (runtime) {
            return runtime && runtime.config && $.isPlainObject(runtime.config.decision)
                ? runtime.config.decision
                : {};
        },

        getDecisionService: function (runtime) {
            const decision = this.getDecisionSettings(runtime);
            return Breinify.UTL.isNonEmptyString(decision.service) || DEFAULT_DECISION_SERVICE;
        },

        getDecisionPayload: function (runtime, conditionReferences) {
            const decision = this.getDecisionSettings(runtime);
            const payload = {
                webExperienceId: Breinify.UTL.isNonEmptyString(runtime.webExId),
                webExperienceVersionId: Breinify.UTL.isNonEmptyString(runtime.webExVersionId),
                configurationId: Breinify.UTL.isNonEmptyString(decision.configurationId),
                conditionRefs: Array.isArray(conditionReferences)
                    ? conditionReferences
                    : this.getDecisionConditionReferences(runtime)
            };
            const previews = Breinify.plugins.webExperiences?._previews;
            const inputs = {};
            payload.conditionRefs.forEach(function (refId) {
                const descriptor = this.getDecisionInputDescriptor(runtime, refId);
                if (descriptor && descriptor.source !== 'STATIC') {
                    const value = this.getDecisionEntityInput(runtime, descriptor);
                    if (value !== null) inputs[refId] = value;
                }
            }, this);
            if (Object.keys(inputs).length > 0) payload.conditionInputs = inputs;
            const preview = $.isPlainObject(previews) ? previews[runtime.webExId] : null;
            const previewId = $.isPlainObject(preview) ? Breinify.UTL.isNonEmptyString(preview.previewId) : null;
            if (previewId !== null) {
                payload.previewId = previewId;
            }
            return payload;
        },

        /** Input descriptors contain no collection, metric, threshold, or hierarchy settings. */
        getDecisionInputDescriptor: function (runtime, refId) {
            const stubs = this.getDecisionSettings(runtime).conditions || [];
            const stub = stubs.find(function (condition) {
                return condition && condition.settings && condition.settings.refId === refId;
            });
            return stub && $.isPlainObject(stub.settings.input) ? stub.settings.input : null;
        },

        getDecisionEntityInput: function (runtime, descriptor) {
            let value = null;
            if (descriptor.source === 'FEATURE') {
                const storage = Breinify.plugins.featureStorage;
                value = storage ? storage.get('__br_feature.' + descriptor.featureId) : null;
            } else if (descriptor.source === 'ACTIVATION_GROUP') {
                value = Breinify.plugins.webExperiences.getActivationGroup(runtime.module, descriptor.group);
            } else if (descriptor.source === 'ITERATION') {
                value = runtime.iterationValues && runtime.iterationValues.value;
            } else if (descriptor.source === 'STATIC') {
                // the actual static ID stays in the authoritative configuration
                return 'STATIC';
            }
            if (typeof value === 'number' && Number.isSafeInteger(value)) value = String(value);
            if (typeof value !== 'string') return null;
            const id = Breinify.UTL.isNonEmptyString(value);
            return id !== null && id.length <= 1024 ? id : null;
        },

        /** Observe A -> B -> A transitions too, so an earlier outstanding request cannot win after a change. */
        refreshDecisionInputs: function (runtime) {
            const snapshot = {};
            const stubs = this.getDecisionSettings(runtime).conditions || [];
            stubs.forEach(function (condition) {
                const settings = condition && condition.settings;
                if (settings && $.isPlainObject(settings.input)) {
                    snapshot[settings.refId] = this.getDecisionEntityInput(runtime, settings.input);
                }
            }, this);
            const key = JSON.stringify(snapshot);
            if (runtime.decision.inputSnapshot !== key) {
                runtime.decision.inputSnapshot = key;
                runtime.decision.inputRevision = (runtime.decision.inputRevision || 0) + 1;
                runtime.decision.failurePageKey = null;
            }
        },

        getDecisionConfigurationId: function (runtime) {
            const decision = this.getDecisionSettings(runtime);
            return Breinify.UTL.isNonEmptyString(decision.configurationId);
        },

        getDecisionReferenceId: function (condition) {
            if (!$.isPlainObject(condition)) {
                return null;
            }

            const refId = Breinify.UTL.isNonEmptyString(condition.refId);
            if (refId !== null) {
                return refId;
            }

            const settings = condition.settings;
            return $.isPlainObject(settings) ? Breinify.UTL.isNonEmptyString(settings.refId) : null;
        },

        getDecisionMatched: function (condition) {
            if (!$.isPlainObject(condition)) {
                return null;
            } else if (typeof condition.matched === "boolean") {
                return condition.matched;
            }

            const settings = condition.settings;
            return $.isPlainObject(settings) && typeof settings.matched === "boolean"
                ? settings.matched
                : null;
        },

        getDecisionConditionReferences: function (runtime) {
            const decision = this.getDecisionSettings(runtime);
            const conditions = Array.isArray(decision.conditions) ? decision.conditions : [];
            const references = [];
            const knownReferences = {};
            for (let i = 0; i < conditions.length; i++) {
                const refId = this.getDecisionReferenceId(conditions[i]);

                if (refId !== null && knownReferences[refId] !== true) {
                    references.push(refId);
                    knownReferences[refId] = true;
                }
            }

            return references;
        },

        isDecisionResponseForRuntime: function (runtime, response) {
            if (!$.isPlainObject(response)) {
                return false;
            }

            if (runtime.iterationRequestId && response.requestId !== runtime.iterationRequestId) return false;
            const expectedConfigurationId = this.getDecisionConfigurationId(runtime);
            const configurationId = Breinify.UTL.isNonEmptyString(response.configurationId);
            return expectedConfigurationId === null || configurationId === expectedConfigurationId;
        },

        isDecisionBatchResponse: function (response) {
            return $.isPlainObject(response) && Array.isArray(response.decisions);
        },

        getDecisionBatch: function (service) {
            let batch = this.decisionBatches[service];
            if (!$.isPlainObject(batch)) {
                batch = {
                    inFlight: false,
                    requests: {},
                    scheduled: false
                };
                this.decisionBatches[service] = batch;
            }

            return batch;
        },

        getDecisionBatchRequestKey: function (runtime) {
            return runtime.iterationRequestId || this.key(runtime.webExId, runtime.webExVersionId);
        },

        queueDecisionRequest: function (runtime, conditionReferences, requestPageKey) {
            const service = this.getDecisionService(runtime);
            const batch = this.getDecisionBatch(service);
            batch.requests[this.getDecisionBatchRequestKey(runtime)] = {
                conditionReferences: conditionReferences,
                requestPageKey: requestPageKey,
                runtime: runtime
            };

            this.scheduleDecisionBatch(service, batch);
        },

        scheduleDecisionBatch: function (service, batch) {
            if (batch.scheduled === true || batch.inFlight === true) {
                return;
            }

            batch.scheduled = true;
            const _self = this;
            window.setTimeout(function () {
                _self.executeDecisionBatch(service);
            }, 0);
        },

        getPendingDecisionBatchRequests: function (batch) {
            const requests = [];
            const requestKeys = Object.keys(batch.requests);
            for (let i = 0; i < requestKeys.length; i++) {
                const requestKey = requestKeys[i];
                const request = batch.requests[requestKey];
                if (!request.runtime.iterationParent || this.isCurrentRuntime(request.runtime)) requests.push(request);
                delete batch.requests[requestKey];
            }

            return requests;
        },

        getDecisionBatchPayload: function (requests) {
            const webExperiences = [];
            for (let i = 0; i < requests.length; i++) {
                const request = requests[i];
                const payload = this.getDecisionPayload(request.runtime, request.conditionReferences);
                if (request.runtime.iterationRequestId) payload.requestId = request.runtime.iterationRequestId;
                this.refreshDecisionInputs(request.runtime);
                request.inputRevision = request.runtime.decision.inputRevision;
                // retain the sent preview state even if the preview closes before the response arrives
                request.preview = Breinify.UTL.isNonEmptyString(payload.previewId) !== null;
                webExperiences.push(payload);
            }

            return {includeErrors: true, webExperiences: webExperiences};
        },

        getDecisionFromBatchResponse: function (runtime, response) {
            const decisions = response.decisions;
            for (let i = 0; i < decisions.length; i++) {
                const decision = decisions[i];
                if (this.isDecisionResponseForRuntime(runtime, decision)) {
                    return decision;
                }
            }

            return null;
        },

        getFailureFromBatchResponse: function (runtime, response) {
            if (!Array.isArray(response.errors)) return null;
            for (let i = 0; i < response.errors.length; i++) {
                const failure = response.errors[i];
                if (this.isDecisionResponseForRuntime(runtime, failure)) return failure;
            }
            return null;
        },

        completeDecisionBatch: function (service, batch) {
            batch.inFlight = false;
            if (Object.keys(batch.requests).length === 0) {
                delete this.decisionBatches[service];
            } else {
                this.scheduleDecisionBatch(service, batch);
            }
        },

        failDecisionBatch: function (requests, failure) {
            for (let i = 0; i < requests.length; i++) {
                const runtime = requests[i].runtime;
                if (this.isCurrentDecisionRequest(requests[i])) {
                    this.failDecision(runtime, failure);
                }
            }
        },

        /** A response from a previous visit must not run actions or mark the new visit as failed. */
        isCurrentDecisionRequest: function (request) {
            const runtime = request.runtime;
            if (!this.isCurrentRuntime(runtime) ||
                runtime.decision.status !== DECISION_STATUS_PENDING) return false;
            this.refreshDecisionInputs(runtime);
            if (request.requestPageKey === this.getDecisionPageKey() &&
                request.inputRevision === runtime.decision.inputRevision) return true;

            runtime.decision.inFlight = false;
            runtime.decision.resolved = false;
            runtime.decision.status = DECISION_STATUS_IDLE;
            runtime.module.onChange({type: 'decision', status: DECISION_STATUS_IDLE});
            return false;
        },

        executeDecisionBatch: function (service) {
            const batch = this.getDecisionBatch(service);
            batch.scheduled = false;
            if (batch.inFlight === true) {
                return;
            }

            const requests = this.getPendingDecisionBatchRequests(batch);
            if (requests.length === 0) {
                delete this.decisionBatches[service];
                return;
            }

            batch.inFlight = true;
            try {
                Breinify.service(service, this.getDecisionBatchPayload(requests),
                    function (error, progress, response) {
                        if (progress !== null && typeof progress !== "undefined" &&
                            (response === null || typeof response === "undefined")) {
                            return;
                        }

                        const hasError = error !== null && typeof error !== "undefined";
                        // refresh each item set once before consuming replies, including changes while in flight
                        const parents = new Set(requests.map(function (request) {
                            return request.runtime.iterationParent;
                        }).filter(Boolean));
                        parents.forEach(function (parent) {
                            if (!this.isCurrentRuntime(parent)) return;
                            try {
                                if (this.isRuntimeActive(parent)) this.reconcileIteration(parent);
                                else if (parent.iterationState) {
                                    parent.iterationState.children.forEach(this.disposeRuntime.bind(this));
                                    parent.iterationState.children.clear();
                                }
                                this.scheduleIteration(parent);
                            } catch (iterationError) {
                                parent.iterationState?.children.forEach(this.disposeRuntime.bind(this));
                                parent.iterationState?.children.clear();
                                this.logActionError({type: 'iteration'}, iterationError, parent);
                                this.sendRenderedElementActivity(parent, false,
                                    renderedElementStatusCodes.RENDERING_FAILED, this.getActivityActionGroup(parent));
                            }
                        }, this);
                        if (hasError || !this.isDecisionBatchResponse(response)) {
                            const failure = this.createLookupFailure(
                                hasError ? 'SERVICE_ERROR' : 'INVALID_RESPONSE', error, requests.length);
                            this.failDecisionBatch(requests, failure);
                        } else {
                            for (let i = 0; i < requests.length; i++) {
                                const request = requests[i];
                                const runtime = request.runtime;
                                if (!this.isCurrentDecisionRequest(request)) {
                                    continue;
                                }

                                const decision = this.getDecisionFromBatchResponse(runtime, response);
                                const failure = this.getFailureFromBatchResponse(runtime, response);
                                if (failure !== null) {
                                    const details = this.createLookupFailure('EXPERIENCE_ERROR', failure, requests.length);
                                    details.configurationId = this.getDecisionConfigurationId(runtime);
                                    if (runtime.iterationRequestId) details.requestId = runtime.iterationRequestId;
                                    this.failDecision(runtime, details);
                                } else if (decision === null) {
                                    this.failDecision(runtime,
                                        this.createLookupFailure('MISSING_DECISION', null, requests.length));
                                } else {
                                    this.completeDecision(runtime, decision, request.requestPageKey, request.preview);
                                }
                            }
                        }

                        this.completeDecisionBatch(service, batch);
                    }.bind(this));
            } catch (e) {
                requests.forEach(function (request) {
                    if (this.isCurrentDecisionRequest(request)) {
                        this.logActionError({type: 'decision'}, e, request.runtime);
                    }
                }, this);
                this.failDecisionBatch(requests, this.createLookupFailure('CLIENT_EXCEPTION', e, requests.length));
                this.completeDecisionBatch(service, batch);
            }
        },

        getDecisionPageKey: function () {
            if (typeof window === "undefined" || !window.location) {
                return "";
            }

            const href = window.location.href;
            if (this.decisionPageHref !== href) {
                this.decisionPageHref = href;
                this.decisionPageVisit++;
                this.triggerCalls.clear();
            }
            return String(window.location.pathname || "") +
                String(window.location.search || "") +
                String(window.location.hash || "") + '|visit:' + this.decisionPageVisit;
        },

        /** Track navigation even when no Modify Content experience is active on an intermediate SPA route. */
        initializeDecisionPageObserver: function () {
            if (this.decisionPageObserverAdded) return;
            this.decisionPageObserverAdded = true;
            this.getDecisionPageKey();
            Breinify.plugins.trigger.addUrlChangeObserver('uiModifyContent-decision-page', function () {
                _private.notifyTriggerPageChange();
            });
        },

        /*
         * Hash observation belongs to page-scoped trigger and DOM conditions. Never forward these events to the
         * shared Trigger plugin, whose module scans and URL observers retain their existing behavior.
         */
        initializeTriggerPageObserver: function () {
            if (this.triggerPageObserverAdded) return;
            this.triggerPageObserverAdded = true;
            window.addEventListener('hashchange', function () {
                _private.notifyTriggerPageChange();
            });
        },

        notifyTriggerPageChange: function () {
            const page = this.getDecisionPageKey();
            Object.values(this.runtimes).forEach(function (runtime) {
                if (runtime.javascript.page !== page && Object.keys(runtime.javascript.entries).length > 0) {
                    actionJavascript.preparePage(runtime);
                    runtime.module.onChange({type: 'urlChange'});
                }
                if (runtime.config?.iteration != null) {
                    runtime.module.onChange({type: 'urlChange'});
                    return;
                }
                if (runtime.elementConditions.length > 0 && runtime.elementLifecycle &&
                    runtime.elementLifecycle.page !== page) {
                    conditions.elementexists._dispose(runtime);
                    runtime.module.onChange({type: 'urlChange'});
                }
                // an existing navigation scan or earlier event may already have prepared this page visit
                if (runtime.triggerConditions && runtime.triggerConditions.length > 0 && runtime.triggerPage !== page) {
                    runtime.module.onChange({type: 'urlChange'});
                }
            });
        },

        getDecisionConditionCache: function (condition) {
            const cache = $.isPlainObject(condition) && $.isPlainObject(condition.cache)
                ? condition.cache
                : null;
            const maxAgeSeconds = cache && cache.maxAgeSeconds;
            return typeof maxAgeSeconds === "number" && isFinite(maxAgeSeconds) && maxAgeSeconds >= 0
                ? maxAgeSeconds
                : 0;
        },

        getDecisionConditionScope: function (condition) {
            const cache = $.isPlainObject(condition) && $.isPlainObject(condition.cache)
                ? condition.cache
                : null;
            const scope = Breinify.UTL.isNonEmptyString(cache && cache.scope);
            return scope === null ? DECISION_CACHE_SCOPE_PAGE : scope.toUpperCase();
        },

        getBrowserStorage: function (scope) {
            if (typeof window === "undefined") {
                return null;
            }

            try {
                return scope === DECISION_CACHE_SCOPE_PERSISTENT
                    ? Breinify.UTL.storage.getStorage("local") || null
                    : Breinify.UTL.storage.getStorage("session") || null;
            } catch (e) {
                return null;
            }
        },

        getDecisionStorageEntryKey: function (runtime, refId) {
            const parts = [
                String(runtime && runtime.webExId || ""),
                String(runtime && runtime.webExVersionId || ""),
                String(this.getDecisionConfigurationId(runtime) || ""),
                String(refId || "")
            ];
            if (runtime?.iterationParent) parts.push(JSON.stringify(runtime.iterationValues));
            return parts.join("|");
        },

        readDecisionStorage: function (scope) {
            const storage = this.getBrowserStorage(scope);
            if (storage === null) {
                return null;
            }

            try {
                const parsed = storage.getJson(DECISION_STORAGE_KEY);
                if (!$.isPlainObject(parsed) || parsed.version !== DECISION_STORAGE_VERSION ||
                    !$.isPlainObject(parsed.entries)) {
                    return {
                        storage: storage,
                        scope: scope,
                        entries: {}
                    };
                }

                return {
                    storage: storage,
                    scope: scope,
                    entries: parsed.entries
                };
            } catch (e) {
                return null;
            }
        },

        writeDecisionStorage: function (storageData) {
            if (!storageData || !storageData.storage || !$.isPlainObject(storageData.entries)) {
                return;
            }

            try {
                storageData.storage.setJson(DECISION_STORAGE_KEY, {
                    version: DECISION_STORAGE_VERSION,
                    entries: storageData.entries
                });
            } catch (e) {
                // Storage may be disabled or full. The in-memory cache remains usable.
            }
        },

        getRandomStorageEntryKey: function (runtime, refId) {
            return [
                String(runtime && runtime.webExId || ""),
                String(runtime && runtime.webExVersionId || ""),
                String(refId || "")
            ].join("|");
        },

        readRandomStorage: function () {
            const storage = this.getBrowserStorage(DECISION_CACHE_SCOPE_SESSION);
            if (storage === null) {
                return null;
            }

            try {
                const parsed = storage.getJson(RANDOM_STORAGE_KEY);
                if (!$.isPlainObject(parsed) || parsed.version !== RANDOM_STORAGE_VERSION ||
                    !$.isPlainObject(parsed.entries)) {
                    return {
                        storage: storage,
                        entries: {}
                    };
                }

                return {
                    storage: storage,
                    entries: parsed.entries
                };
            } catch (e) {
                return null;
            }
        },

        writeRandomStorage: function (storageData) {
            if (!storageData || !storageData.storage || !$.isPlainObject(storageData.entries)) {
                return;
            }

            try {
                storageData.storage.setJson(RANDOM_STORAGE_KEY, {
                    version: RANDOM_STORAGE_VERSION,
                    entries: storageData.entries
                });
            } catch (e) {
                // Storage may be disabled or full. The in-memory result remains usable.
            }
        },

        getRandomConditionReference: function (condition) {
            return $.isPlainObject(condition)
                ? Breinify.UTL.isNonEmptyString(condition.randomRefId)
                : null;
        },

        getRandomConditionResult: function (runtime, condition) {
            const refId = this.getRandomConditionReference(condition);
            const settings = this.getConditionSettings(condition);
            const probability = settings && settings.probability;
            if (refId === null || typeof probability !== "number" || !isFinite(probability) ||
                probability < 0 || probability > 1) {
                return false;
            }

            const results = runtime.randomConditionResults || {};
            if (typeof results[refId] === "boolean") {
                return results[refId];
            }

            const storageData = this.readRandomStorage();
            const storageKey = this.getRandomStorageEntryKey(runtime, refId);
            const stored = storageData === null ? null : storageData.entries[storageKey];
            const result = typeof stored === "boolean" ? stored : Math.random() < probability;
            results[refId] = result;
            runtime.randomConditionResults = results;

            if (storageData !== null && typeof stored !== "boolean") {
                storageData.entries[storageKey] = result;
                this.writeRandomStorage(storageData);
            }

            return result;
        },

        loadDecisionCache: function (runtime) {
            const references = this.getDecisionConditionReferences(runtime);
            const storageScopes = [DECISION_CACHE_SCOPE_SESSION, DECISION_CACHE_SCOPE_PERSISTENT];
            const now = Date.now();

            for (let storageIndex = 0; storageIndex < storageScopes.length; storageIndex++) {
                const scope = storageScopes[storageIndex];
                const storageData = this.readDecisionStorage(scope);
                if (storageData === null) {
                    continue;
                }

                let changed = false;
                for (let i = 0; i < references.length; i++) {
                    const refId = references[i];
                    const storageKey = this.getDecisionStorageEntryKey(runtime, refId);
                    const stored = storageData.entries[storageKey];
                    if (!$.isPlainObject(stored) || stored.scope !== scope ||
                        typeof stored.matched !== "boolean") {
                        continue;
                    }
                    // old boolean-only entries cannot supply newly configured condition placeholders
                    if (runtime.requiresConditionBindings && !$.isPlainObject(stored.bindings)) continue;

                    const expiresAt = typeof stored.expiresAt === "number" && isFinite(stored.expiresAt)
                        ? stored.expiresAt
                        : 0;
                    const maxAgeSeconds = typeof stored.maxAgeSeconds === "number" &&
                    isFinite(stored.maxAgeSeconds) && stored.maxAgeSeconds >= 0
                        ? stored.maxAgeSeconds
                        : 0;
                    const expired = scope === DECISION_CACHE_SCOPE_PERSISTENT
                        ? maxAgeSeconds <= 0 || expiresAt === 0 || expiresAt <= now
                        : maxAgeSeconds > 0 && (expiresAt === 0 || expiresAt <= now);
                    if (expired) {
                        delete storageData.entries[storageKey];
                        changed = true;
                        continue;
                    }

                    if (typeof runtime.decision.conditionCache[refId] === "undefined") {
                        runtime.decision.conditionResults[refId] = stored.matched;
                        runtime.decision.conditionCache[refId] = {
                            scope: scope,
                            maxAgeSeconds: maxAgeSeconds,
                            pageKey: null,
                            expiresAt: expiresAt,
                            bindings: stored.matched ? this.readConditionBindings(stored.bindings) : {}
                        };
                    }
                }

                if (changed) {
                    this.writeDecisionStorage(storageData);
                }
            }
        },

        updateDecisionCache: function (runtime, entries) {
            const storageData = {
                session: this.readDecisionStorage(DECISION_CACHE_SCOPE_SESSION),
                persistent: this.readDecisionStorage(DECISION_CACHE_SCOPE_PERSISTENT)
            };

            for (let i = 0; i < entries.length; i++) {
                const entry = entries[i];
                const storageKey = this.getDecisionStorageEntryKey(runtime, entry.refId);
                const cachedEntry = {
                    scope: entry.scope,
                    matched: entry.matched,
                    maxAgeSeconds: entry.maxAgeSeconds,
                    expiresAt: entry.expiresAt,
                    bindings: entry.bindings
                };

                if (entry.scope === DECISION_CACHE_SCOPE_SESSION && storageData.session !== null) {
                    storageData.session.entries[storageKey] = cachedEntry;
                    if (storageData.persistent !== null) {
                        delete storageData.persistent.entries[storageKey];
                    }
                } else if (entry.scope === DECISION_CACHE_SCOPE_PERSISTENT &&
                    storageData.persistent !== null) {
                    storageData.persistent.entries[storageKey] = cachedEntry;
                    if (storageData.session !== null) {
                        delete storageData.session.entries[storageKey];
                    }
                } else {
                    if (storageData.session !== null) {
                        delete storageData.session.entries[storageKey];
                    }
                    if (storageData.persistent !== null) {
                        delete storageData.persistent.entries[storageKey];
                    }
                }
            }

            this.writeDecisionStorage(storageData.session);
            this.writeDecisionStorage(storageData.persistent);
        },

        getDecisionConditionResult: function (runtime, refId) {
            if (refId === null || !runtime || !runtime.decision) {
                return null;
            }

            const conditionCache = runtime.decision.conditionCache || {};
            const cache = conditionCache[refId];
            const currentPageKey = this.getDecisionPageKey();
            const input = this.getDecisionInputDescriptor(runtime, refId);
            if (input !== null) {
                const entityId = this.getDecisionEntityInput(runtime, input);
                // absence is false, not a zero aggregate, and must never cause a broad lookup
                if (entityId === null) return false;
                if (!cache || cache.entityInput !== entityId || cache.pageKey !== currentPageKey) return null;
            }
            let isFresh = false;
            if (cache && cache.scope === DECISION_CACHE_SCOPE_SESSION) {
                isFresh = cache.expiresAt === 0 || cache.expiresAt > Date.now();
            } else if (cache && (cache.scope === DECISION_CACHE_SCOPE_PERSISTENT ||
                cache.scope === DECISION_CACHE_SCOPE_MEMORY)) {
                // MEMORY is a strict TTL, including on the same page, and is never persisted
                isFresh = cache.expiresAt > 0 && cache.expiresAt > Date.now();
            } else if (cache) {
                isFresh = cache.pageKey === currentPageKey || cache.expiresAt > Date.now();
            }
            if (isFresh !== true) {
                return null;
            }

            const conditionResults = runtime.decision.conditionResults || {};
            return typeof conditionResults[refId] === "boolean" ? conditionResults[refId] : null;
        },

        getDecisionReferencesToResolve: function (runtime) {
            const references = this.getDecisionConditionReferences(runtime);
            const unresolvedReferences = [];
            for (let i = 0; i < references.length; i++) {
                if (this.getDecisionConditionResult(runtime, references[i]) === null) {
                    unresolvedReferences.push(references[i]);
                }
            }

            return unresolvedReferences;
        },

        completeDecision: function (runtime, response, requestPageKey, preview) {
            runtime.decision.failure = null;
            const conditionResults = runtime.decision.conditionResults || {};
            const conditionCache = runtime.decision.conditionCache || {};
            const conditions = response && Array.isArray(response.conditions) ? response.conditions : [];
            const decisionMatched = this.getDecisionMatched(response);
            const resolvedAt = Date.now();
            const storageEntries = [];

            const splitTestData = this.getDecisionSplitTestData(response);
            this.storeDecisionAdditionalData(splitTestData, preview);

            for (let i = 0; i < conditions.length; i++) {
                const condition = conditions[i];
                const refId = this.getDecisionReferenceId(condition);
                const matched = this.getDecisionMatched(condition);
                if (refId === null || matched === null) {
                    continue;
                }

                const maxAgeSeconds = this.getDecisionConditionCache(condition);
                const scope = this.getDecisionConditionScope(condition);
                const expiresAt = maxAgeSeconds > 0 ? resolvedAt + maxAgeSeconds * 1000 : 0;
                const bindings = matched ? this.readConditionBindings(condition.bindings) : {};
                conditionResults[refId] = matched;
                conditionCache[refId] = {
                    scope: scope,
                    maxAgeSeconds: maxAgeSeconds,
                    pageKey: scope === DECISION_CACHE_SCOPE_SESSION ? null : requestPageKey,
                    expiresAt: expiresAt,
                    bindings: bindings
                };
                const input = this.getDecisionInputDescriptor(runtime, refId);
                if (input !== null) {
                    conditionCache[refId].entityInput = this.getDecisionEntityInput(runtime, input);
                }
                storageEntries.push({
                    refId: refId,
                    scope: scope,
                    matched: matched,
                    maxAgeSeconds: maxAgeSeconds,
                    expiresAt: expiresAt,
                    bindings: bindings
                });
            }

            runtime.decision.inFlight = false;
            runtime.decision.resolved = true;
            runtime.decision.status = DECISION_STATUS_RESOLVED;
            runtime.decision.matched = decisionMatched === null ? true : decisionMatched;
            runtime.decision.pageDecisionPageKey = this.hasPageDecisionEvaluation(runtime)
                ? requestPageKey
                : null;
            runtime.decision.conditionResults = conditionResults;
            runtime.decision.conditionCache = conditionCache;
            runtime.decision.splitTestData = splitTestData;
            runtime.conditionResults = runtime.decision.conditionResults;
            this.updateDecisionCache(runtime, storageEntries);
            runtime.selectedGroupId = runtime.decision.matched === true ? this.selectGroup(runtime) : null;

            if (runtime.module && typeof runtime.module.onChange === "function") {
                runtime.module.onChange({type: "decision", status: DECISION_STATUS_RESOLVED});
            }
        },

        getDecisionSplitTestData: function (response) {
            const additionalData = $.isPlainObject(response) && $.isPlainObject(response.additionalData)
                ? response.additionalData
                : null;
            return additionalData && $.isPlainObject(additionalData.splitTestData)
                ? additionalData.splitTestData
                : null;
        },

        storeDecisionAdditionalData: function (splitTestData, preview) {
            const testName = splitTestData === null
                ? null
                : Breinify.UTL.isNonEmptyString(splitTestData.testName);
            const groupDecision = splitTestData === null
                ? null
                : Breinify.UTL.isNonEmptyString(splitTestData.groupDecision);

            if (testName === null || groupDecision === null || !Breinify.UTL.user ||
                typeof Breinify.UTL.user.replaceSplitTestData !== "function") {
                return;
            }

            try {
                const storedData = $.extend({}, splitTestData);
                if (preview === true) {
                    storedData.preview = true;
                    storedData.expiresAt = Date.now() + PREVIEW_SPLIT_TEST_TTL_IN_MS;
                } else {
                    // a normal assignment replaces any preview-specific retention for the same key
                    delete storedData.preview;
                    delete storedData.expiresAt;
                }
                Breinify.UTL.user.replaceSplitTestData(testName, storedData);
            } catch (e) {
                // Storing client-side split-test data must not block actions.
            }
        },

        createLookupFailure: function (category, error, batchSize) {
            const failure = {category: category, batchSize: batchSize};
            if ((category === 'SERVICE_ERROR' || category === 'EXPERIENCE_ERROR') && error) {
                if (category === 'SERVICE_ERROR' && error.textStatus === 'timeout') failure.category = 'TIMEOUT';
                else if (category === 'SERVICE_ERROR' && (error.isNetworkError === true || error.httpStatus === 0)) failure.category = 'NETWORK_ERROR';
                else if (category === 'SERVICE_ERROR' && typeof error.httpStatus === 'number' && error.httpStatus >= 400) {
                    failure.category = 'HTTP_ERROR';
                }
                ['httpStatus', 'responseCode', 'errorCode'].forEach(function (field) {
                    if (typeof error[field] === 'number' && Number.isFinite(error[field])) failure[field] = error[field];
                });
            }
            return failure;
        },

        failDecision: function (runtime, failure) {
            runtime.decision.failure = failure || this.createLookupFailure('SERVICE_ERROR', null, 1);
            runtime.decision.inFlight = false;
            runtime.decision.resolved = false;
            runtime.decision.status = DECISION_STATUS_FAILED;
            runtime.decision.matched = false;
            runtime.decision.failurePageKey = this.getDecisionPageKey();
            runtime.decision.conditionResults = {};
            runtime.decision.conditionCache = {};
            runtime.decision.splitTestData = null;
            runtime.conditionResults = {};
            runtime.selectedGroupId = this.getFailureActionGroup(runtime);

            if (runtime.module && typeof runtime.module.onChange === "function") {
                runtime.module.onChange({type: "decision", status: DECISION_STATUS_FAILED});
            }
        },

        requestDecision: function (runtime) {
            if (this.isExperienceSuppressed(runtime)) return false;
            if (!this.isDecisionRequired(runtime)) {
                return false;
            }

            const decisionState = runtime.decision;
            this.refreshDecisionInputs(runtime);
            if (decisionState.inFlight === true) {
                return true;
            }
            const requestPageKey = this.getDecisionPageKey();
            if (decisionState.status === DECISION_STATUS_FAILED) {
                if (decisionState.failurePageKey === requestPageKey) {
                    return true;
                }

                decisionState.status = DECISION_STATUS_IDLE;
                decisionState.matched = null;
            }

            const conditionReferences = this.getDecisionReferencesToResolve(runtime);
            if (this.hasPageDecisionEvaluation(runtime) && decisionState.resolved === true &&
                decisionState.pageDecisionPageKey === requestPageKey && conditionReferences.length === 0) {
                return true;
            }
            if (conditionReferences.length === 0 && !this.hasPageDecisionEvaluation(runtime)) {
                decisionState.resolved = true;
                decisionState.status = DECISION_STATUS_RESOLVED;
                decisionState.matched = true;
                return true;
            }

            if (typeof Breinify !== "object" || typeof Breinify.service !== "function") {
                this.failDecision(runtime, this.createLookupFailure('SERVICE_UNAVAILABLE', null, 1));
                return true;
            }

            const previousResults = decisionState.conditionResults || {};
            const previousCache = decisionState.conditionCache || {};
            for (let i = 0; i < conditionReferences.length; i++) {
                delete previousResults[conditionReferences[i]];
                delete previousCache[conditionReferences[i]];
            }

            decisionState.resolved = false;
            decisionState.status = DECISION_STATUS_PENDING;
            decisionState.conditionResults = previousResults;
            decisionState.conditionCache = previousCache;
            decisionState.inFlight = true;
            this.queueDecisionRequest(runtime, conditionReferences, requestPageKey);

            return true;
        },

        applyActionSnippets: function (runtime, action, actionIndex) {
            this.applyActionSnippet(runtime, action, actionIndex,
                SNIPPET_SETTING_JAVASCRIPT, SNIPPET_TYPE_JAVASCRIPT);
            this.applyActionSnippet(runtime, action, actionIndex,
                SNIPPET_SETTING_CSS, SNIPPET_TYPE_CSS);
        },

        applyActionSnippet: function (runtime, action, actionIndex, setting, expectedType, expectedStateIndex) {
            if (runtime.iterationParent && !this.isCurrentRuntime(runtime)) return;
            if (expectedType === SNIPPET_TYPE_JAVASCRIPT) {
                actionJavascript.execute(runtime, action, actionIndex);
                return;
            }
            const settings = this.getActionSettings(action);
            const snippetSettings = settings && settings[setting];
            if (!snippetSettings || typeof snippetSettings !== "object") {
                return;
            }

            const snippetId = this.getSnippetId(snippetSettings);
            if (snippetId === null) {
                return;
            }

            const stateIndex = this.getActionSnippetStateIndex(runtime, actionIndex, setting);
            if (expectedStateIndex && expectedStateIndex !== stateIndex) {
                return;
            } else if (runtime.appliedSnippets[stateIndex] === true) {
                return;
            }

            const resolvedSnippet = this.resolveSnippet(runtime, snippetId);
            if (resolvedSnippet === null) {
                this.observeSnippet(runtime, action, actionIndex, setting, expectedType, snippetId, stateIndex);
                return;
            }

            const configuredType = this.normalizeSnippetType(snippetSettings.snippetType);
            const resolvedType = this.normalizeSnippetType(resolvedSnippet.type);
            const snippetType = configuredType || resolvedType || expectedType;
            if (snippetType !== expectedType) {
                this.logSnippetWarning("snippet type does not match its action setting", {
                    snippetId: snippetId,
                    setting: setting,
                    expectedType: expectedType,
                    actualType: snippetType
                });
                runtime.appliedSnippets[stateIndex] = true;
                return;
            }

            const applied = expectedType === SNIPPET_TYPE_CSS && typeof resolvedSnippet.value === "string" &&
                this.injectCssSnippet(snippetId, resolvedSnippet.value);

            if (applied) {
                runtime.appliedSnippets[stateIndex] = true;
            }
        },

        getSnippetId: function (snippetSettings) {
            return $.isPlainObject(snippetSettings)
                ? Breinify.UTL.isNonEmptyString(snippetSettings.snippetId)
                : null;
        },

        getActionSnippetStateIndex: function (runtime, actionIndex, setting) {
            return this.getActionStateIndex(runtime, actionIndex) + ":snippet:" + setting;
        },

        resolveSnippet: function (runtime, snippetId) {
            if (snippetId.indexOf(WEB_EXPERIENCE_SNIPPET_PREFIX) === 0) {
                const snippets = runtime.module && runtime.module.webExperienceSnippets;
                const localSnippet = snippets && snippets[snippetId];
                if (!localSnippet || typeof localSnippet !== "object" ||
                    !Object.prototype.hasOwnProperty.call(localSnippet, "value")) {
                    return null;
                }

                return {
                    type: localSnippet.type,
                    value: localSnippet.value
                };
            }

            /*
             * Global JavaScript snippets are resolved through SnippetManager.
             * Inline web-experience snippets are already available as their
             * executable function in the local registry above.
             */
            const globalSnippet = Breinify.plugins.snippetManager.get(snippetId);
            return globalSnippet === null || globalSnippet === undefined
                ? null
                : {value: globalSnippet};
        },

        observeSnippet: function (runtime, action, actionIndex, setting, expectedType, snippetId, stateIndex) {
            if (runtime.observedSnippets[stateIndex] === true ||
                snippetId.indexOf(WEB_EXPERIENCE_SNIPPET_PREFIX) === 0) {
                return;
            }

            runtime.observedSnippets[stateIndex] = true;
            const _self = this;
            Breinify.plugins.snippetManager.onSnippetRegistered(snippetId, function () {
                delete runtime.observedSnippets[stateIndex];
                _self.applyActionSnippet(runtime, action, actionIndex, setting, expectedType, stateIndex);
            });
        },

        normalizeSnippetType: function (type) {
            if (typeof type !== "string") {
                return null;
            }

            const normalizedType = type.toLowerCase();
            if (normalizedType === "js" || normalizedType === SNIPPET_TYPE_JAVASCRIPT) {
                return SNIPPET_TYPE_JAVASCRIPT;
            } else if (normalizedType === SNIPPET_TYPE_CSS) {
                return SNIPPET_TYPE_CSS;
            }

            return null;
        },

        /**
         * Discovery owns the output fields. Validate and snapshot each namespace without duplicating its catalog.
         */
        readConditionBindings: function (bindings) {
            // leave the field absent so a later upgraded core can refresh a boolean-only stored result
            if (!Breinify.UTL.placeholders) return undefined;
            const result = Object.create(null);
            if (!$.isPlainObject(bindings)) return result;
            Object.keys(bindings).forEach(function (name) {
                if (!$.isPlainObject(bindings[name])) return;
                try {
                    // validate the namespace key too, including prototype-related property names
                    const namespace = Object.create(null);
                    namespace[name] = bindings[name];
                    const snapshot = PLACEHOLDER_TOOLS.snapshot(namespace);
                    result[name] = snapshot[name];
                } catch (error) {
                    // invalid optional output must not change an otherwise valid condition match
                }
            });
            return PLACEHOLDER_TOOLS.snapshot(result);
        },

        publishConditionBindings: function (visiting, name, fields) {
            if (!visiting || !visiting.bindings || visiting.bindings.has(name)) return;
            visiting.bindings.set(name, PLACEHOLDER_TOOLS.snapshot(fields));
        },

        /**
         * Activation and assignment belong to the experience; condition outputs belong only to its selected branch.
         */
        createPlaceholderContext: function (runtime) {
            const context = {};
            if (runtime.iterationValues) context.iteration = runtime.iterationValues;
            const activation = runtime.module && runtime.module._webExperienceActivation;
            if (activation && activation.url === window.location.href && Array.isArray(activation.captures)) {
                const groups = {};
                activation.captures.forEach(function (value, index) {
                    if (typeof value === 'string') groups[index + 1] = value;
                });
                context.activation = {groups: groups};
            }
            const assignment = runtime.decision && runtime.decision.splitTestData;
            if ($.isPlainObject(assignment)) {
                const splitTest = {};
                if (typeof assignment.groupDecision === 'string') splitTest.group = assignment.groupDecision;
                if (typeof assignment.testName === 'string') splitTest.testName = assignment.testName;
                if (typeof assignment.isControlGroup === 'boolean') splitTest.isControlGroup = assignment.isControlGroup;
                context.splitTest = splitTest;
            }
            if (runtime.placeholderGroup === runtime.selectedGroupId &&
                runtime.placeholderPage === this.getDecisionPageKey() &&
                runtime.decision?.status !== DECISION_STATUS_FAILED) {
                context.condition = runtime.placeholderConditions || {};
            }
            return PLACEHOLDER_TOOLS.snapshot(context);
        },

        /**
         * HTML substitutions are text-only. Attributes, scripts, styles, comments, and URLs are not templates.
         */
        renderPlaceholderHtml: function (html, context) {
            const placeholders = PLACEHOLDER_TOOLS;
            if (!placeholders.has(html)) return html;
            const template = document.createElement('template');
            template.innerHTML = html;
            const visit = function (node, forbidden) {
                if (node.nodeType === 1) {
                    forbidden = forbidden || /^(script|style|iframe|object|embed|svg|math|template)$/i.test(node.tagName);
                    if (forbidden && placeholders.has(node.innerHTML)) {
                        throw new Error('Placeholders in executable or embedded HTML are not supported.');
                    }
                    Array.from(node.attributes).forEach(function (attribute) {
                        if (placeholders.has(attribute.value)) {
                            throw new Error('Placeholders in HTML attributes are not supported.');
                        }
                    });
                } else if (placeholders.has(node.nodeValue)) {
                    if (forbidden || node.nodeType !== 3) {
                        throw new Error('Placeholders are supported only in HTML text nodes.');
                    }
                    node.nodeValue = placeholders.render(node.nodeValue, context);
                }
                Array.from(node.childNodes).forEach(function (child) { visit(child, forbidden); });
            };
            visit(template.content, false);
            return template.innerHTML;
        },

        /**
         * Resolve only explicitly supported display fields; never substitute selectors, CSS, code, or request data.
         */
        prepareActionPlaceholders: function (action, context) {
            const prepared = $.extend({}, action, {_placeholderContext: context});
            const settings = $.extend({}, action.settings);
            const placeholders = PLACEHOLDER_TOOLS;
            prepared.settings = settings;
            if (action.type === 'writeToConsole') {
                settings.message = placeholders.render(settings.message, context);
            } else if (action.type === 'changeContent') {
                settings.content = settings.allowHtml === true
                    ? this.renderPlaceholderHtml(settings.content, context)
                    : placeholders.render(settings.content, context);
            } else if (action.type === 'changeImage' && $.isPlainObject(settings.render?.image)) {
                settings.render = $.extend({}, settings.render);
                settings.render.image = $.extend({}, settings.render.image);
                if (typeof settings.render.image.alt === 'string') {
                    settings.render.image.alt = placeholders.render(settings.render.image.alt, context);
                }
            }
            return prepared;
        },

        createSnippetContext: function (runtime, action, actionIndex) {
            return {
                action: action,
                actionIndex: actionIndex,
                config: runtime.config,
                groupId: runtime.selectedGroupId,
                module: runtime.module,
                webExId: runtime.webExId,
                webExVersionId: runtime.webExVersionId,
                // retain the full assignment, including its instance, for child impressions and later clicks
                activityContext: this.createActivityContext(runtime),
                iteration: runtime.iteration,
                element: runtime.iterationElement || null,
                placeholders: action._placeholderContext || this.createPlaceholderContext(runtime)
            };
        },

        injectCssSnippet: function (snippetId, snippet, onInjected) {
            if (snippetId.indexOf(WEB_EXPERIENCE_SNIPPET_PREFIX) !== 0) {
                Breinify.plugins.snippetManager.inject(snippetId, "body", "prepend", onInjected);
                return true;
            }

            Breinify.plugins.snippetManager.injectCode(snippet, "body", "prepend", onInjected);
            return true;
        },

        logSnippetWarning: function (message, details) {
            if (typeof console === "object" && typeof console.warn === "function") {
                console.warn("uiModifyContent: " + message, details);
            }
        },

        logSnippetError: function (message, snippetId, error, runtime) {
            if (this.reportExecutionError(runtime, 'snippet:' + snippetId, error)) return;
            if (typeof console === "object" && typeof console.error === "function") {
                console.error("uiModifyContent: " + message, snippetId, error);
            }
        },

        getEffectiveAction: function (runtime, action) {
            if (!action || typeof action !== "object") {
                return null;
            }

            const effectiveAction = {};
            const actionKeys = Object.keys(action);
            for (let i = 0; i < actionKeys.length; i++) {
                effectiveAction[actionKeys[i]] = action[actionKeys[i]];
            }
            effectiveAction.enabled = action.enabled !== false;
            // only explicitly supported sections inherit; content, requests and shared hooks remain action-specific
            const defaults = runtime.config?.actionDefaults?.showRecommendationBubble;
            if (action.type === 'showRecommendationBubble' && $.isPlainObject(defaults)) {
                const settings = $.isPlainObject(action.settings) ? action.settings : {};
                effectiveAction.settings = $.extend({}, settings);
                ['display', 'appearance', 'placement'].forEach(function (name) {
                    if (!$.isPlainObject(defaults[name])) return;
                    if (Object.prototype.hasOwnProperty.call(settings, name) && !$.isPlainObject(settings[name])) return;
                    effectiveAction.settings[name] = $.extend(true, {}, defaults[name], settings[name]);
                });
                if (!Object.prototype.hasOwnProperty.call(settings, 'suppression') &&
                    $.isPlainObject(defaults.suppression)) {
                    effectiveAction.settings.suppression = $.extend({}, defaults.suppression);
                }
            }
            return effectiveAction;
        },

        getActionStateIndex: function (runtime, actionIndex) {
            return this.getGroupActionStateIndex(runtime, runtime.selectedGroupId, actionIndex);
        },

        getGroupActionStateIndex: function (runtime, group, actionIndex) {
            const state = runtime.triggerGroups && runtime.triggerGroups.get(group);
            const suffix = state ? ':trigger:' + state.generation : '';
            return String(actionIndex) + ':' + String(group || '_none') + suffix;
        },

        /**
         * Only triggers that contributed to the selected branch may rearm its actions.
         * Other groups, fallback actions, and ordinary DOM notifications keep their existing limits.
         */
        recognizeGroupTriggers: function (runtime, group, triggers) {
            if (!triggers || triggers.size === 0) return;
            let state = runtime.triggerGroups.get(group);
            const recognized = state ? state.recognized : new Map();
            let changed = false;
            triggers.forEach(function (count, key) {
                if (count > (recognized.get(key) || 0)) {
                    recognized.set(key, count);
                    changed = true;
                }
            });
            if (!changed) return;

            const configured = runtime.config.actions && runtime.config.actions[group];
            const groupActions = Array.isArray(configured) ? configured : [];
            groupActions.forEach(function (action, index) {
                const key = this.getGroupActionStateIndex(runtime, group, index);
                const javascriptKey = key + ':snippet:js';
                if (runtime.javascript.entries[javascriptKey]) {
                    actionJavascript.dispose(runtime.javascript.entries[javascriptKey]);
                    delete runtime.javascript.entries[javascriptKey];
                }
                if (runtime.bubbles && runtime.bubbles.entries[key]) {
                    actions.showRecommendationBubble._dispose(runtime.bubbles.entries[key]);
                    delete runtime.bubbles.entries[key];
                }
                if (runtime.animations && runtime.animations.entries[key]) {
                    runtime.animations.entries[key].forEach(function (entry) {
                        if (!entry.disposed) {
                            entry.disposed = true;
                            entry.pending = false;
                            if (entry.handle) entry.handle.cancel();
                            actions.showAnimation._cleanup(entry);
                        }
                    });
                    delete runtime.animations.entries[key];
                }
                delete runtime.appliedTargets[key];
                delete runtime.applicationCounts[key];
                delete runtime.executedActions[key];
                Object.keys(runtime.appliedSnippets).forEach(function (snippetKey) {
                    if (snippetKey.indexOf(key + ':snippet:') === 0) delete runtime.appliedSnippets[snippetKey];
                });
                Object.keys(runtime.observedSnippets).forEach(function (snippetKey) {
                    if (snippetKey.indexOf(key + ':') === 0) delete runtime.observedSnippets[snippetKey];
                });
            }, this);
            state = {recognized: recognized, generation: state ? state.generation + 1 : 1};
            runtime.triggerGroups.set(group, state);
            runtime.pendingActionOutcome = null;
        },

        /** A new feature page visit may apply actions again; same-page feature updates keep their limits. */
        resetAppliedActions: function (runtime) {
            actionJavascript.cancel(runtime);
            runtime.javascript.entries = {};
            actions.showRecommendationBubble._cancel(runtime);
            if (runtime.bubbles) runtime.bubbles.entries = {};
            actions.showAnimation._cancel(runtime);
            if (runtime.animations) runtime.animations.entries = {};
            runtime.pendingActionOutcome = null;
            runtime.appliedTargets = [];
            runtime.applicationCounts = [];
            runtime.executedActions = [];
            runtime.appliedSnippets = {};
            runtime.observedSnippets = {};
            runtime.activity.reportedPageKey = null;
        },

        getActionSelector: function (action) {
            const settings = this.getActionSettings(action);
            return $.isPlainObject(settings) ? Breinify.UTL.isNonEmptyString(settings.selector) : null;
        },

        getActionImplementation: function (action) {
            const actionType = action && typeof action.type === "string" ? action.type : null;
            return actionType === null ? null : actions[actionType] || null;
        },

        getConfiguredActions: function (runtime) {
            if (runtime.conditionsPending === true) return [];
            const configuredActions = runtime.config && runtime.config.actions;
            if (!configuredActions || typeof configuredActions !== "object") {
                return [];
            }

            if (this.isDecisionRequired(runtime)) {
                if (runtime.decision && runtime.decision.status === DECISION_STATUS_FAILED) {
                    const failureActions = configuredActions[FAILURE_ACTION_GROUP];
                    if (Array.isArray(failureActions)) {
                        return failureActions;
                    }

                    const defaultActions = configuredActions[DEFAULT_ACTION_GROUP];
                    return Array.isArray(defaultActions) ? defaultActions : [];
                }

                if (!runtime.decision || runtime.decision.resolved !== true ||
                    runtime.decision.matched !== true) {
                    return [];
                }
            }

            const selectedActions = configuredActions[runtime.selectedGroupId];
            if (Array.isArray(selectedActions)) {
                return selectedActions;
            }

            const defaultActions = configuredActions[DEFAULT_ACTION_GROUP];
            return Array.isArray(defaultActions) ? defaultActions : [];
        },

        getFailureActionGroup: function (runtime) {
            const configuredActions = runtime && runtime.config && runtime.config.actions;
            return configuredActions && Array.isArray(configuredActions[FAILURE_ACTION_GROUP])
                ? FAILURE_ACTION_GROUP
                : DEFAULT_ACTION_GROUP;
        },

        getConfiguredConditions: function (runtime) {
            const conditionGroups = runtime.config && Array.isArray(runtime.config.conditionsGroups)
                ? runtime.config.conditionsGroups
                : [];
            const configuredConditions = [];
            for (let i = 0; i < conditionGroups.length; i++) {
                const group = conditionGroups[i];
                const conditions = group && Array.isArray(group.conditions) ? group.conditions : [];
                for (let j = 0; j < conditions.length; j++) {
                    this.addConfiguredCondition(configuredConditions, conditions[j]);
                }
            }
            return configuredConditions;
        },

        /**
         * Adds all leaf conditions so pre-evaluation and time-boundary
         * scheduling cover nested all/any expressions.
         */
        addConfiguredCondition: function (configuredConditions, condition) {
            const conditionType = this.getConditionType(condition);
            const implementation = this.getConditionImplementation(condition);
            const settings = this.getConditionSettings(condition);
            const nestedConditions = implementation &&
            (conditionType === "all" || conditionType === "any") &&
            settings && Array.isArray(settings.conditions) ? settings.conditions : null;

            if (nestedConditions === null) {
                configuredConditions.push(condition);
                return;
            }

            for (let i = 0; i < nestedConditions.length; i++) {
                this.addConfiguredCondition(configuredConditions, nestedConditions[i]);
            }
        },

        getConditionSettings: function (condition) {
            return condition && condition.settings && typeof condition.settings === "object"
                ? condition.settings
                : null;
        },

        getConditionType: function (condition) {
            return condition && typeof condition.type === "string" ? condition.type.toLowerCase() : null;
        },

        getConditionImplementation: function (condition) {
            const conditionType = this.getConditionType(condition);
            return conditionType === null ? null : conditions[conditionType] || null;
        },

        getTemporalTimezone: function (settings) {
            const timeZone = settings && settings.timeZone;
            const mode = timeZone && timeZone.mode;
            if (mode === "BROWSER") {
                try {
                    if (typeof Intl === "object" && typeof Intl.DateTimeFormat === "function") {
                        return new Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
                    }
                } catch (e) {
                    return null;
                }
            } else if (mode === "IANA" && timeZone && typeof timeZone.value === "string") {
                return timeZone.value;
            }

            return null;
        },

        getZonedDateParts: function (date, settings) {
            const timeZone = this.getTemporalTimezone(settings);
            try {
                const options = {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                    hour: "2-digit",
                    minute: "2-digit",
                    hourCycle: "h23",
                    weekday: "long"
                };
                if (timeZone) {
                    options.timeZone = timeZone;
                }

                const formatter = new Intl.DateTimeFormat("en-US", options);
                const parts = formatter.formatToParts(date);
                const result = {};
                for (let i = 0; i < parts.length; i++) {
                    if (parts[i].type !== "literal") {
                        result[parts[i].type] = parts[i].type === "weekday"
                            ? parts[i].value
                            : parseInt(parts[i].value, 10);
                    }
                }

                return result;
            } catch (e) {
                return null;
            }
        },

        getTemporalRanges: function (condition) {
            const settings = this.getConditionSettings(condition);
            return settings && Array.isArray(settings.ranges) ? settings.ranges : [];
        },

        isValueInTemporalRange: function (value, range, parser) {
            if (!range || typeof range !== "object") {
                return false;
            }

            const from = range.from === undefined || range.from === null ? null : parser(range.from);
            const to = range.to === undefined || range.to === null ? null : parser(range.to);
            if (from === null && to === null) {
                return false;
            }

            if (from === null) {
                return value < to;
            } else if (to === null) {
                return value >= from;
            } else if (from < to) {
                return value >= from && value < to;
            }

            // A descending range crosses midnight or the end of the year.
            return value >= from || value < to;
        },

        getNextMinuteEvaluationDelay: function (now) {
            return 60000 - now % 60000 + 25;
        },

        getNextConditionEvaluationDelay: function (runtime) {
            const now = Date.now();
            let delay = null;
            const configuredConditions = this.getConfiguredConditions(runtime);

            for (let i = 0; i < configuredConditions.length; i++) {
                const condition = configuredConditions[i];
                const evaluation = condition && condition.evaluation;
                const reEvaluateOn = evaluation && evaluation.reEvaluateOn;
                if (!Array.isArray(reEvaluateOn) || reEvaluateOn.indexOf("timeBoundary") === -1) {
                    continue;
                }

                const implementation = this.getConditionImplementation(condition);
                if (!implementation || typeof implementation.nextEvaluationDelay !== "function") {
                    continue;
                }

                const conditionDelay = implementation.nextEvaluationDelay.call(implementation, condition, now);
                if (typeof conditionDelay === "number" && isFinite(conditionDelay) && conditionDelay > 0) {
                    delay = delay === null ? conditionDelay : Math.min(delay, conditionDelay);
                }
            }

            return delay === null ? null : Math.max(25, delay);
        },

        scheduleConditionEvaluation: function (runtime) {
            if (runtime.conditionEvaluationTimer !== null) {
                return;
            }

            const delay = this.getNextConditionEvaluationDelay(runtime);
            if (delay === null) {
                return;
            }

            const _self = this;
            runtime.conditionEvaluationTimer = window.setTimeout(function () {
                runtime.conditionEvaluationTimer = null;
                _self.scheduleConditionEvaluation(runtime);

                if (!runtime.module.isValidPage || runtime.module.isValidPage() === true) {
                    runtime.module.onChange({type: "time-boundary"});
                }
            }, delay);
        },

        getMaxApplications: function (action) {
            const settings = this.getActionSettings(action);
            const maxApplications = settings && settings.maxApplications;
            if (typeof maxApplications === "number" && isFinite(maxApplications) &&
            maxApplications > 0 && Math.floor(maxApplications) === maxApplications
            ) {
                return maxApplications;
            }

            const implementation = this.getActionImplementation(action);
            const defaultMaxApplications = implementation && implementation.defaultMaxApplications;
            return typeof defaultMaxApplications === "number" && isFinite(defaultMaxApplications) &&
            defaultMaxApplications > 0 && Math.floor(defaultMaxApplications) === defaultMaxApplications
                ? defaultMaxApplications
                : null;
        },

        isDomAction: function (action) {
            const implementation = this.getActionImplementation(action);
            return implementation !== null && implementation.isDomAction === true;
        },

        getRootElement: function ($el) {
            if ($el && typeof $el.get === "function") {
                return $el.get(0) || null;
            } else if (Breinify.UTL.dom.isNodeType($el, 1)) {
                return $el;
            }

            return null;
        },

        matchesSelector: function (element, selector) {
            if (!Breinify.UTL.dom.isNodeType(element, 1) || !selector) {
                return false;
            }

            const matches = element.matches || element.webkitMatchesSelector || element.msMatchesSelector;
            if (typeof matches !== "function") {
                return false;
            }

            try {
                return matches.call(element, selector);
            } catch (e) {
                return false;
            }
        },

        applyDomOperation: function (target, operation, content, allowHtml) {
            if (!target) {
                return false;
            }

            return Breinify.UTL.dom.applyContentByOperation(
                operation,
                $(target),
                content,
                allowHtml === true
            );
        },

        createModifiedContentRecord: function (action, actionIndex, target, content) {
            const settings = this.getActionSettings(action);
            const modifiedElement = Breinify.UTL.dom.isNodeType(content, 1)
                ? content
                : target;

            return {
                action: action,
                actionIndex: actionIndex,
                actionType: typeof action?.type === "string" ? action.type : null,
                operation: typeof settings?.operation === "string" ? settings.operation : null,
                target: target,
                $target: $(target),
                modifiedElement: modifiedElement,
                $modifiedElement: $(modifiedElement)
            };
        },

        triggerModifiedContent: function (runtime, modifications) {
            if (!Array.isArray(modifications) || modifications.length === 0) {
                return;
            }

            const modifiedElements = [];
            for (let i = 0; i < modifications.length; i++) {
                const elements = [modifications[i].target, modifications[i].modifiedElement];
                for (let j = 0; j < elements.length; j++) {
                    const element = elements[j];
                    if (Breinify.UTL.dom.isNodeType(element, 1) && modifiedElements.indexOf(element) === -1) {
                        modifiedElements.push(element);
                    }
                }
            }

            Breinify.plugins._triggerEvent("uiModifyContent", "modifiedContent", {
                webExId: runtime.webExId,
                webExVersionId: runtime.webExVersionId,
                selectedGroupId: runtime.selectedGroupId,
                modifications: modifications,
                modifiedElements: modifiedElements,
                $modifiedElements: $(modifiedElements)
            });
        },

        getTargets: function (action, root, runtime) {
            const selector = this.getActionSelector(action);
            if (selector === null) {
                return [];
            }

            const scope = runtime && runtime.iterationElement;
            if (scope) {
                if (!this.isCurrentRuntime(runtime)) return [];
                root = scope;
            }
            const targets = [];
            const addTarget = function (target) {
                if (target && targets.indexOf(target) === -1) {
                    targets.push(target);
                }
            };

            try {
                if (root !== null && this.matchesSelector(root, selector)) {
                    addTarget(root);
                }

                let parent = !scope && root && root.parentElement;
                while (parent) {
                    if (this.matchesSelector(parent, selector)) {
                        addTarget(parent);
                        break;
                    }
                    parent = parent.parentElement;
                }

                const searchRoot = root || document;
                const selected = searchRoot.querySelectorAll(selector);
                for (let i = 0; i < selected.length; i++) {
                    addTarget(selected[i]);
                }
            } catch (e) {
                // Invalid selectors are rejected by the server-side validator
                // in the future; keep the browser runtime fail-safe meanwhile.
            }

            return targets;
        },

        isRuntimeActive: function (runtime) {
            if (runtime.iterationParent && !this.isCurrentRuntime(runtime)) return false;
            actionJavascript.preparePage(runtime);
            conditions.trigger._preparePage(runtime);
            actions.showAnimation._preparePage(runtime);
            actions.showRecommendationBubble._preparePage(runtime);
            if (typeof runtime.module.isValidPage === 'function') {
                const active = runtime.module.isValidPage() === true;
                if (!active) {
                    actionJavascript.cancel(runtime);
                    runtime.module._webExperienceActivation = null;
                    actions.showAnimation._cancel(runtime);
                    actions.showRecommendationBubble._cancel(runtime);
                }
                return active;
            } else if ($.isPlainObject(runtime.config.activationLogic)) {
                const active = Breinify.plugins.webExperiences.checkActivationLogic(runtime.config, runtime.module) === true;
                if (!active) actions.showAnimation._cancel(runtime);
                if (!active) actions.showRecommendationBubble._cancel(runtime);
                if (!active) actionJavascript.cancel(runtime);
                return active;
            }
            runtime.module._webExperienceActivation = null;
            return true;
        },

        findRequirements: function (runtime, $el, data) {
            if (!this.isCurrentRuntime(runtime)) return false;
            if (runtime.config?.iteration != null && !runtime.iterationParent) {
                this.scheduleIteration(runtime);
                return false;
            }
            if (!this.isRuntimeActive(runtime)) return false;
            const changeType = data && data.type ? data.type : "full-scan";
            if (runtime.elementConditions.length > 0 && changeType !== 'full-scan') {
                conditions.elementexists._schedule(runtime);
                return false;
            }
            if (changeType !== "full-scan" && changeType !== "added-element" && changeType !== "attribute-change") {
                return false;
            } else if (!this.isRuntimeConfigurationValid(runtime)) {
                return !this.hasReportedRenderedElementActivity(runtime);
            }

            if (this.isExperienceSuppressed(runtime)) {
                return !this.hasReportedRenderedElementActivity(runtime);
            }
            if (conditions.feature._preparePage(runtime) !== true) return false;
            if (this.isDecisionRequired(runtime)) {
                this.requestDecision(runtime);
                if (!runtime.decision ||
                    (runtime.decision.resolved !== true && runtime.decision.status !== DECISION_STATUS_FAILED)) {
                    return false;
                }
            }

            const root = this.getRootElement($el);
            runtime.conditionResults = this.isDecisionRequired(runtime) && runtime.decision
                ? runtime.decision.conditionResults
                : {};
            runtime.selectedGroupId = this.isDecisionRequired(runtime) &&
            runtime.decision.status === DECISION_STATUS_FAILED
                ? this.getFailureActionGroup(runtime)
                : this.isDecisionRequired(runtime) && runtime.decision.matched !== true
                    ? null
                    : this.selectGroup(runtime);
            if (!runtime.conditionsPending) actionJavascript.cancel(runtime, runtime.selectedGroupId);
            const configuredActions = this.getConfiguredActions(runtime);

            for (let i = 0; i < configuredActions.length; i++) {
                const action = this.getEffectiveAction(runtime, configuredActions[i]);
                if (!action || action.enabled === false) {
                    continue;
                }
                const implementation = this.getActionImplementation(action);
                if (implementation && typeof implementation.findRequirements === "function") {
                    if (implementation.findRequirements.call(implementation, runtime, action, i, root, data) === true) {
                        return true;
                    }
                } else if (changeType === "full-scan" && this.isDomAction(action) !== true) {
                    return true;
                } else if (this.isDomAction(action) === true &&
                    this.hasReachedApplicationLimit(runtime, i, action) !== true &&
                    this.getTargets(action, root, runtime).length > 0) {
                    return true;
                }
            }

            return !this.hasReportedRenderedElementActivity(runtime);
        },

        getAppliedTargets: function (runtime, actionIndex) {
            const stateIndex = this.getActionStateIndex(runtime, actionIndex);
            if (!Array.isArray(runtime.appliedTargets[stateIndex])) {
                runtime.appliedTargets[stateIndex] = [];
            }

            return runtime.appliedTargets[stateIndex];
        },

        hasAppliedTarget: function (runtime, actionIndex, target) {
            return this.getAppliedTargets(runtime, actionIndex).indexOf(target) > -1;
        },

        markAppliedTarget: function (runtime, actionIndex, target) {
            const appliedTargets = this.getAppliedTargets(runtime, actionIndex);
            if (appliedTargets.indexOf(target) === -1) {
                appliedTargets.push(target);
            }
        },

        markAppliedTargets: function (runtime, actionIndex, targets) {
            for (let i = 0; i < targets.length; i++) {
                this.markAppliedTarget(runtime, actionIndex, targets[i]);
            }
        },

        getApplicationCount: function (runtime, actionIndex) {
            const stateIndex = this.getActionStateIndex(runtime, actionIndex);
            return typeof runtime.applicationCounts[stateIndex] === "number"
                ? runtime.applicationCounts[stateIndex]
                : 0;
        },

        hasReachedApplicationLimit: function (runtime, actionIndex, action) {
            const maxApplications = this.getMaxApplications(action);
            return maxApplications !== null && this.getApplicationCount(runtime, actionIndex) >= maxApplications;
        },

        markApplication: function (runtime, actionIndex) {
            const stateIndex = this.getActionStateIndex(runtime, actionIndex);
            runtime.applicationCounts[stateIndex] = this.getApplicationCount(runtime, actionIndex) + 1;
        },

        key: function (webExId, webExVersionId) {
            return String(webExId || "") + ":" + String(webExVersionId || "");
        },

        getRuntime: function (webExId, webExVersionId) {
            const runtime = this.runtimes[this.key(webExId, webExVersionId)];
            return runtime && typeof runtime === "object" ? runtime : null;
        },

        preEvaluateConditions: function (runtime) {
            const configuredConditions = this.getConfiguredConditions(runtime);

            const results = [];
            for (let i = 0; i < configuredConditions.length; i++) {
                const condition = configuredConditions[i];
                const implementation = this.getConditionImplementation(condition);
                const evaluator = implementation && typeof implementation.preEvaluate === "function"
                    ? implementation.preEvaluate
                    : null;

                results.push(evaluator === null ? null : evaluator.call(implementation, condition, runtime));
            }

            return results;
        },

        evaluateCondition: function (runtime, condition, visiting) {
            if (!condition || typeof condition !== "object") {
                return false;
            }

            const previousTriggers = visiting && visiting.triggers ? new Map(visiting.triggers) : null;
            const previousBindings = visiting && visiting.bindings ? new Map(visiting.bindings) : null;
            const implementation = this.getConditionImplementation(condition);
            let result = false;
            if (implementation && typeof implementation.evaluate === "function") {
                result = implementation.evaluate.call(implementation, condition, runtime, visiting);
            } else if (implementation && typeof implementation.preEvaluate === "function") {
                result = implementation.preEvaluate.call(implementation, condition, runtime) === true;
            }

            if (result !== true && previousTriggers !== null) visiting.triggers = previousTriggers;
            if (result !== true && previousBindings !== null) visiting.bindings = previousBindings;
            return result === null ? null : result === true;
        },

        selectGroup: function (runtime) {
            runtime.placeholderConditions = {};
            runtime.placeholderGroup = null;
            runtime.placeholderPage = this.getDecisionPageKey();
            conditions.trigger._preparePage(runtime);
            conditions.elementexists._preparePage(runtime);
            runtime.conditionsPending = false;
            if (conditions.feature._preparePage(runtime) !== true) {
                runtime.conditionsPending = true;
                return null;
            }
            const conditionGroups = runtime.config && Array.isArray(runtime.config.conditionsGroups)
                ? runtime.config.conditionsGroups
                : [];
            for (let i = 0; i < conditionGroups.length; i++) {
                const group = conditionGroups[i];
                if (!group || typeof group.actionGroup !== "string" ||
                    !Array.isArray(group.conditions) || group.conditions.length === 0) {
                    continue;
                }

                let matches = true;
                let pending = false;
                const visiting = {triggers: new Map(), bindings: new Map()};
                for (let j = 0; j < group.conditions.length; j++) {
                    const result = this.evaluateCondition(runtime, group.conditions[j], visiting);
                    if (result === false) {
                        matches = false;
                        break;
                    }
                    pending = result === null || pending;
                }
                if (matches) {
                    if (pending) {
                        runtime.conditionsPending = true;
                        return null;
                    }
                    this.recognizeGroupTriggers(runtime, group.actionGroup, visiting.triggers);
                    const bindings = Object.create(null);
                    visiting.bindings.forEach(function (value, name) { bindings[name] = value; });
                    runtime.placeholderConditions = PLACEHOLDER_TOOLS.snapshot(bindings);
                    runtime.placeholderGroup = group.actionGroup;
                    return group.actionGroup;
                }
            }
            return DEFAULT_ACTION_GROUP;
        },

        conditionsMatch: function (runtime) {
            return true;
        },

        executeActions: function (runtime) {
            actionJavascript.cancel(runtime, runtime.selectedGroupId);
            actions.showRecommendationBubble._cancel(runtime, runtime.selectedGroupId);
            if (this.isExperienceSuppressed(runtime)) {
                return {executed: false, failed: false, pending: false};
            }
            const configuredActions = this.getConfiguredActions(runtime);
            const context = this.createPlaceholderContext(runtime);
            const actionOutputs = Object.create(null);
            const modifications = [];
            const execution = {
                executed: false,
                failed: false,
                pending: false
            };

            for (let i = 0; i < configuredActions.length; i++) {
                let action = this.getEffectiveAction(runtime, configuredActions[i]);
                if (!action || action.enabled === false) {
                    continue;
                }
                const entry = runtime.bubbles?.entries[this.getActionStateIndex(runtime, i)];
                if (action.type === 'showRecommendationBubble' && entry?.executed && entry.placeholderOutputs &&
                    entry.page === this.getDecisionPageKey() && entry.group === runtime.selectedGroupId &&
                    !Object.prototype.hasOwnProperty.call(actionOutputs, 'showRecommendationBubble')) {
                    const previous = $.extend({}, entry.placeholderContext);
                    delete previous.action;
                    if (JSON.stringify(previous) === JSON.stringify(context)) {
                        actionOutputs.showRecommendationBubble = entry.placeholderOutputs;
                    }
                }
                const implementation = this.getActionImplementation(action);
                const handler = implementation && typeof implementation.execute === "function"
                    ? implementation.execute
                    : null;

                if (typeof handler === "function" &&
                    (this.isDomAction(action) === true ||
                        runtime.executedActions[this.getActionStateIndex(runtime, i)] !== true)) {
                    try {
                        // do not let network completion order choose between repeated action producers
                        if (execution.pending && /%%\s*action\./.test(JSON.stringify(action.settings || {}))) break;
                        const actionContext = $.extend({}, context, {action: actionOutputs});
                        const snapshot = PLACEHOLDER_TOOLS.snapshot(actionContext);
                        action = this.prepareActionPlaceholders(action, snapshot);
                        const seconds = runtime.config?.actionDefaults?._suppression?.durationInSec;
                        const started = runtime.suppressionExecutionActive === true &&
                            runtime.suppressionExecution === this.getSuppressionExecutionKey(runtime);
                        // reserve only when a new, eligible execution has a configured cooldown
                        if (!started && Number.isInteger(seconds) && seconds > 0) {
                            const ready = typeof implementation.findRequirements !== 'function' ||
                                implementation.findRequirements.call(implementation, runtime, action, i, document,
                                    {type: 'full-scan'}) === true;
                            if (ready) this.beginExperienceExecution(runtime);
                        }
                        const actionModifications = handler.call(implementation, action, runtime, i);
                        if (this.isDomAction(action) === true && Array.isArray(actionModifications)) {
                            for (let j = 0; j < actionModifications.length; j++) {
                                modifications.push(actionModifications[j]);
                            }
                        }
                        if (implementation.isAsyncAction === true) {
                            execution.executed = actionModifications.executed || execution.executed;
                            execution.failed = actionModifications.failed || execution.failed;
                            execution.pending = actionModifications.pending || execution.pending;
                            continue;
                        }
                        this.applyActionSnippets(runtime, action, i);

                        if (this.isDomAction(action) === true) {
                            execution.executed = Array.isArray(actionModifications) && actionModifications.length > 0 ||
                                execution.executed;
                        } else {
                            runtime.executedActions[this.getActionStateIndex(runtime, i)] = true;
                            execution.executed = actionModifications !== false || execution.executed;
                        }
                    } catch (e) {
                        // only consumers of a preceding asynchronous action wait; unrelated actions retain their order
                        if (execution.pending && typeof e.placeholderPath === 'string' &&
                            e.placeholderPath.indexOf('action.') === 0) break;
                        execution.failed = true;
                        this.logActionError(action, e, runtime);
                        break;
                    }
                }
            }

            const javascript = actionJavascript.outcome(runtime);
            execution.executed = execution.executed || javascript.executed;
            execution.failed = execution.failed || javascript.failed;
            execution.pending = execution.pending || javascript.pending;
            this.triggerModifiedContent(runtime, modifications);
            return execution;
        },

        /*
         * Called only for caught execution failures with a runtime, not for ordinary lookup/network failures.
         * Repeated action attempts can still reach this guard; deduplication suppresses telemetry, not execution.
         * The budget belongs to each runtime (including each iterated item) and resets on a new page visit.
         * It is not a global page-wide request limit.
         */
        reportExecutionError: function (runtime, phase, error) {
            if (!runtime) return false;
            const page = this.getDecisionPageKey();
            runtime.executionErrorPageKey = page;
            if (typeof Breinify.handleCaughtError !== 'function' || !Breinify.UTL.internal.errors) return false;
            if (!runtime.executionErrors) {
                runtime.executionErrors = {page: null, keys: new Set()};
            }
            const reserved = Breinify.UTL.internal.errors.reserveReport(runtime.executionErrors, page, error, phase);
            if (!reserved) return true;

            return Breinify.handleCaughtError(error, {
                plugin: 'uiModifyContent', phase: phase,
                webExperienceId: runtime.webExId, campaignWebExId: runtime.webExVersionId
            });
        },

        logActionError: function (action, error, runtime) {
            if (this.reportExecutionError(runtime, action?.type || 'action', error)) return;
            if (typeof console === "object" && typeof console.error === "function") {
                console.error("uiModifyContent: action execution failed", action, error);
            }
        }
    };

    /*
     * This is the single browser-side entry point for Modify Content.
     *
     * The generated web-experience remains stable while type-specific
     * conditions and actions evolve behind the implementation registries.
     */
    const UiModifyContent = {
        /**
         * Records an exact experience/name pair, even before that experience registers or becomes active.
         * A true return value means the call was recorded, not that an experience matched or rendered.
         */
        trigger: function (webExId, name) {
            if (!_private.isTriggerIdentifier(webExId) || !_private.isTriggerIdentifier(name)) return false;
            _private.initializeDecisionPageObserver();
            _private.initializeTriggerPageObserver();
            _private.getDecisionPageKey();
            let names = _private.triggerCalls.get(webExId);
            if (!names) {
                names = new Map();
                _private.triggerCalls.set(webExId, names);
            }
            const count = (names.get(name) || 0) + 1;
            names.set(name, count);
            Object.values(_private.runtimes).forEach(function (runtime) {
                if (runtime.webExId !== webExId || !runtime.triggerConditions) return;
                const recognized = runtime.triggerConditions.some(function (condition) {
                    const settings = condition.settings || {};
                    return settings.triggerName === name &&
                        (count === 1 || settings.frequency === 'everyTriggerCall');
                });
                if (recognized) runtime.module.onChange({type: 'triggerCall', triggerName: name});
            });
            return true;
        },

        register: function (module, webExId, webExVersionId, config) {
            if (!module || typeof module !== "object") {
                return null;
            }

            // generated configurations may represent absent optional iteration as an empty object
            if ($.isPlainObject(config?.iteration) && $.isEmptyObject(config.iteration)) {
                config = $.extend({}, config);
                delete config.iteration;
            }

            _private.initializeDecisionPageObserver();

            const key = _private.key(webExId, webExVersionId);
            const previousRuntime = _private.runtimes[key];
            if (previousRuntime) _private.disposeRuntime(previousRuntime);
            const runtime = _private.createRuntime(module, webExId, webExVersionId, config);

            _private.loadDecisionCache(runtime);

            _private.runtimes[key] = runtime;
            runtime.elementConditions = _private.getConfiguredConditions(runtime).filter(function (condition) {
                return _private.getConditionType(condition) === 'elementexists';
            });
            runtime.triggerConditions = _private.getConfiguredConditions(runtime).filter(function (condition) {
                return _private.getConditionType(condition) === 'trigger';
            });
            if (runtime.triggerConditions.length > 0 || runtime.elementConditions.length > 0 || config?.iteration != null) {
                _private.initializeTriggerPageObserver();
            }
            conditions.trigger._preparePage(runtime);

            module.onChange = function (data) {
                return UiModifyContent.handle(webExId, webExVersionId, data);
            };

            module.findRequirements = function ($el, data) {
                return _private.findRequirements(runtime, $el, data);
            };

            // opt in only for DOM conditions or selector iteration; other modules retain their existing events
            module.triggerSettings = function () {
                return {observeTextChanges: runtime.elementConditions.length > 0 || config?.iteration?.type === 'SELECTOR'};
            };

            conditions.feature._initialize(runtime);
            actions.showAnimation._initialize(runtime);
            actions.showRecommendationBubble._initialize(runtime);
            return runtime;
        },

        handle: function (webExId, webExVersionId, data) {
            const runtime = _private.getRuntime(webExId, webExVersionId);
            if (runtime && runtime.config?.iteration != null) {
                return _private.handleIteration(runtime, data);
            }
            return this.handleRuntime(runtime, data);
        },

        handleRuntime: function (runtime, data) {
            if (!Breinify.UTL.consent.isEnabled()) {
                return this._handleRuntimeGranted(runtime, data);
            }

            let result = true;
            const self = this;
            Breinify.UTL.consent.evaluateOperation('modifyContent', function (decision) {
                if (decision !== null && !decision.granted) {
                    result = false;
                } else if (runtime !== null && _private.isCurrentRuntime(runtime)) {
                    result = self._handleRuntimeGranted(runtime, data);
                }
            });

            return result;
        },

        _handleRuntimeGranted: function (runtime, data) {
            if (runtime === null) {
                return false;
            }

            if (runtime.handling === true) {
                const page = _private.getDecisionPageKey();
                window.setTimeout(function () {
                    if (_private.isCurrentRuntime(runtime) &&
                        _private.getDecisionPageKey() === page) {
                        UiModifyContent.handleRuntime(runtime, data);
                    }
                }, 0);
                return true;
            }
            runtime.handling = true;

            try {
                if (!_private.isRuntimeActive(runtime)) return false;
                conditions.elementexists._preparePage(runtime);
                if (runtime.elementLifecycle) runtime.elementLifecycle.revision++;
                if (!_private.isRuntimeConfigurationValid(runtime)) {
                    _private.sendRenderedElementActivity(runtime, false,
                        renderedElementStatusCodes.INVALID_CONFIGURATION, null);
                    return false;
                }
                if (_private.isExperienceSuppressed(runtime)) {
                    _private.sendRenderedElementActivity(runtime, false, renderedElementStatusCodes.NOT_RENDERED, null);
                    return true;
                }
                if (conditions.feature._preparePage(runtime) !== true) return false;
                runtime.conditionsPending = false;
                _private.scheduleConditionEvaluation(runtime);

                if (_private.isDecisionRequired(runtime)) {
                    _private.requestDecision(runtime);
                    if (runtime.decision.resolved !== true &&
                        runtime.decision.status !== DECISION_STATUS_FAILED) {
                        return true;
                    }

                    runtime.selectedGroupId = runtime.decision.status === DECISION_STATUS_FAILED
                        ? _private.getFailureActionGroup(runtime)
                        : runtime.decision.matched !== true
                            ? null
                            : _private.selectGroup(runtime);
                } else {
                    runtime.preEvaluation = _private.preEvaluateConditions(runtime);
                    runtime.conditionResults = {};
                    runtime.selectedGroupId = _private.selectGroup(runtime);
                }

                if (runtime.conditionsPending === true) return true;
                const execution = _private.executeActions(runtime);
                _private.reportRenderedElementOutcome(runtime, execution);
                if (runtime.iterationParent && execution.executed && execution.pending !== true) {
                    runtime.iterationCompleted = true;
                }
                if (execution.pending !== true) runtime.suppressionExecutionActive = false;
                return true;
            } catch (e) {
                _private.logActionError({type: 'runtime'}, e, runtime);
                runtime.suppressionExecutionActive = false;
                _private.sendRenderedElementActivity(runtime, false,
                    renderedElementStatusCodes.RENDERING_FAILED, _private.getActivityActionGroup(runtime));
                return false;
            } finally {
                runtime.handling = false;
            }
        }
    };

    Breinify.UTL.consent.onChange(function () {
        _private.suppressionExpirations.clear();

        Object.values(_private.runtimes).forEach(function (runtime) {
            if (runtime.decision) {
                runtime.decision.conditionResults = {};
                runtime.decision.conditionCache = {};
            }
        });
    });

    Breinify.plugins._add("uiModifyContent", UiModifyContent);
})();
