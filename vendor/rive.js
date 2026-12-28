(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory();
	else if(typeof define === 'function' && define.amd)
		define([], factory);
	else if(typeof exports === 'object')
		exports["rive"] = factory();
	else
		root["rive"] = factory();
})(this, () => {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* reexport safe */ _Animation__WEBPACK_IMPORTED_MODULE_0__.Animation)
/* harmony export */ });
/* harmony import */ var _Animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);



/***/ }),
/* 2 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Animation: () => (/* binding */ Animation)
/* harmony export */ });
/**
 * Represents an animation that can be played on an Artboard.
 * Wraps animations and instances from the runtime and keeps track of playback state.
 *
 * The `Animation` class manages the state and behavior of a single animation instance,
 * including its current time, loop count, and ability to scrub to a specific time.
 *
 * The class provides methods to advance the animation, apply its interpolated keyframe
 * values to the Artboard, and clean up the underlying animation instance when the
 * animation is no longer needed.
 */
class Animation {
    /**
     * Constructs a new animation
     * @constructor
     * @param {any} animation: runtime animation object
     * @param {any} instance: runtime animation instance object
     */
    constructor(animation, artboard, runtime, playing) {
        this.animation = animation;
        this.artboard = artboard;
        this.playing = playing;
        this.loopCount = 0;
        /**
         * The time to which the animation should move to on the next render.
         * If not null, the animation will scrub to this time instead of advancing by the given time.
         */
        this.scrubTo = null;
        this.instance = new runtime.LinearAnimationInstance(animation, artboard);
    }
    /**
     * Returns the animation's name
     */
    get name() {
        return this.animation.name;
    }
    /**
     * Returns the animation's name
     */
    get time() {
        return this.instance.time;
    }
    /**
     * Sets the animation's current time
     */
    set time(value) {
        this.instance.time = value;
    }
    /**
     * Returns the animation's loop type
     */
    get loopValue() {
        return this.animation.loopValue;
    }
    /**
     * Indicates whether the animation needs to be scrubbed.
     * @returns `true` if the animation needs to be scrubbed, `false` otherwise.
     */
    get needsScrub() {
        return this.scrubTo !== null;
    }
    /**
     * Advances the animation by the give time. If the animation needs scrubbing,
     * time is ignored and the stored scrub value is used.
     * @param time the time to advance the animation by if no scrubbing required
     */
    advance(time) {
        if (this.scrubTo === null) {
            this.instance.advance(time);
        }
        else {
            this.instance.time = 0;
            this.instance.advance(this.scrubTo);
            this.scrubTo = null;
        }
    }
    /**
     * Apply interpolated keyframe values to the artboard. This should be called after calling
     * .advance() on an animation instance so that new values are applied to properties.
     *
     * Note: This does not advance the artboard, which updates all objects on the artboard
     * @param mix - Mix value for the animation from 0 to 1
     */
    apply(mix) {
        this.instance.apply(mix);
    }
    /**
     * Deletes the backing Wasm animation instance; once this is called, this
     * animation is no more.
     */
    cleanup() {
        this.instance.delete();
    }
}


/***/ }),
/* 3 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   XRUnavailableError: () => (/* binding */ XRUnavailableError)
/* harmony export */ });
/** Why `enterXR` could not start a session. `cause` is the browser's own error, if any. */
class XRUnavailableError extends Error {
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = "XRUnavailableError";
        // An es5 build loses the subclass, which instanceof needs.
        Object.setPrototypeOf(this, XRUnavailableError.prototype);
    }
}


/***/ }),
/* 4 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   XRDriver: () => (/* binding */ XRDriver),
/* harmony export */   xrModeFor: () => (/* binding */ xrModeFor)
/* harmony export */ });
/* harmony import */ var _xr__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);

// Stands in for xr_driver.ts in the packages that cannot show a headset.
const xrModeFor = async () => null;
class XRDriver {
    constructor() {
        throw new _xr__WEBPACK_IMPORTED_MODULE_0__.XRUnavailableError("Rive: this package cannot show a headset.");
    }
}


/***/ }),
/* 5 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RuntimeLoader: () => (/* binding */ RuntimeLoader),
/* harmony export */   cloudOptions: () => (/* binding */ cloudOptions)
/* harmony export */ });
/* harmony import */ var _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7);
/* harmony import */ var _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var package_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(8);



// A module with a shared memory, an atomic load and a SIMD constant.
const threadsProbe = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09, 0x02, 0x60, 0x00,
    0x01, 0x7f, 0x60, 0x00, 0x01, 0x7b, 0x03, 0x03, 0x02, 0x00, 0x01, 0x05, 0x04,
    0x01, 0x03, 0x01, 0x01, 0x0a, 0x1f, 0x02, 0x08, 0x00, 0x41, 0x00, 0xfe, 0x10,
    0x02, 0x00, 0x0b, 0x14, 0x00, 0xfd, 0x0c, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0b,
]);
// Words for the refusals the loader warns about when it decides; the
// package's and host's choices stay silent.
const pageRefusalWords = {
    notIsolated: "the page is not cross origin isolated",
    isolationUnsupported: "the page is not cross origin isolated",
    noSharedMemory: "the page cannot share memory with workers",
    noWasmThreads: "the browser cannot run wasm threads with SIMD",
};
// A page that is not isolated gets no shared memory, and the threaded build
// never loads.
function pageThreadsRefusal() {
    if (globalThis.crossOriginIsolated !== true) {
        return globalThis.crossOriginIsolated === undefined
            ? "isolationUnsupported"
            : "notIsolated";
    }
    try {
        new MessageChannel().port1.postMessage(new SharedArrayBuffer(1));
    }
    catch {
        return "noSharedMemory";
    }
    if (typeof WebAssembly !== "object" || !WebAssembly.validate(threadsProbe)) {
        return "noWasmThreads";
    }
    return null;
}
/**
 * @internal A copy of `options`, as plain strings, which is what the runtime
 * is given.
 */
const cloudOptions = (options) => ({
    url: String(options.url),
    namespace: String(options.namespace),
    ...(options.signInUrl ? { signInUrl: String(options.signInUrl) } : {}),
});
// Whole bytes that fit in a uint32; 0 keeps the runtime's default.
const responseBytesOption = (value) => typeof value === "number" && value > 0
    ? Math.min(Math.max(Math.floor(value), 1), 0xffffffff)
    : 0;
const hostPattern = /^(\*\.)?[a-z0-9-]+(\.[a-z0-9-]+)*$/;
// Warns about allowedHosts entries that never match, or match a whole
// top-level domain.
const checkAllowedHosts = (hosts) => {
    for (const entry of hosts) {
        const given = String(entry).trim().toLowerCase();
        if (given === "*") {
            continue;
        }
        // A trailing dot names the same host, but "*." is not "*".
        const host = given.replace(/\.$/, "");
        if (!hostPattern.test(host)) {
            console.warn(`[Rive] allowedHosts entry "${entry}" never matches. Use a host name ` +
                `("api.example.com"), "*.example.com" or "*".`);
        }
        else if (host.startsWith("*.") && !host.includes(".", 2)) {
            console.warn(`[Rive] allowedHosts entry "${entry}" allows every host under a ` +
                `top-level domain.`);
        }
    }
};
// Warns about a proxy on this page's own origin, where the iframe's sandbox
// keeps nothing apart from the page.
const checkProxyUrl = (proxyUrl) => {
    let origin;
    try {
        origin = new URL(proxyUrl, document.baseURI).origin;
    }
    catch {
        return;
    }
    if (origin === location.origin) {
        console.warn(`[Rive] proxyUrl "${proxyUrl}" is on this page's origin, so the proxy ` +
            `is not isolated from it. Host it on a separate domain.`);
    }
};
// Runtime singleton; use getInstance to provide a callback that returns the
// Rive runtime
class RuntimeLoader {
    // Class is never instantiated
    constructor() { }
    // Rejects all pending awaitInstance() promises and resets loading state so
    // the next call to getInstance() / awaitInstance() can retry with a new URL.
    static notifyError(error) {
        RuntimeLoader.isLoading = false;
        // The retry decides again, so the answer follows the settings until then.
        if (!RuntimeLoader.triedThreads) {
            RuntimeLoader.threadsOutcome = undefined;
        }
        while (RuntimeLoader.errorCallbackQueue.length > 0) {
            RuntimeLoader.errorCallbackQueue.shift()?.(error);
        }
        RuntimeLoader.callBackQueue = [];
    }
    static setSystemLanguages(languages) {
        RuntimeLoader.systemLanguages = languages;
        RuntimeLoader.applySystemLanguages();
    }
    static applySystemLanguages() {
        const rive = RuntimeLoader.runtime;
        if (!rive) {
            // Applied once it loads.
            return;
        }
        const languages = RuntimeLoader.systemLanguages ??
            (typeof navigator !== "undefined" && navigator.languages
                ? navigator.languages
                : []);
        rive.setSystemLanguages?.([...languages]);
    }
    static loaded(rive) {
        if (RuntimeLoader.enablePerfMarks) {
            performance.mark('rive:wasm-init:end');
            performance.measure('rive:wasm-init', 'rive:wasm-init:start', 'rive:wasm-init:end');
        }
        RuntimeLoader.runtime = rive;
        RuntimeLoader.applyParallelParts();
        RuntimeLoader.applySystemLanguages();
        if (!RuntimeLoader.listeningForLanguageChange &&
            typeof window !== "undefined" &&
            typeof window.addEventListener === "function") {
            RuntimeLoader.listeningForLanguageChange = true;
            window.addEventListener("languagechange", () => {
                if (RuntimeLoader.systemLanguages === null) {
                    RuntimeLoader.applySystemLanguages();
                }
            });
        }
        RuntimeLoader.errorCallbackQueue = [];
        // Before any callback can import a file, so its images reach the worker.
        if (RuntimeLoader.replayWorker) {
            rive.enableReplayWorker?.();
        }
        RuntimeLoader.applyScriptFetch();
        RuntimeLoader.applyCloud();
        // Fire all the callbacks
        while (RuntimeLoader.callBackQueue.length > 0) {
            RuntimeLoader.callBackQueue.shift()?.(RuntimeLoader.runtime);
        }
    }
    // @rive-app/webgpu can't run without a WebGPU adapter, so it says so before
    // downloading its wasm or starting threads.
    static loadRuntime() {
        if (false) {}
        RuntimeLoader.loadRuntimeBuild();
    }
    static findWebGPUAdapter() {
        const gpu = typeof navigator !== "undefined"
            ? navigator.gpu
            : undefined;
        if (!gpu) {
            return Promise.resolve(false);
        }
        return gpu.requestAdapter().then((adapter) => !!adapter, () => false);
    }
    // Loads the runtime, threaded once per page where it can be, and otherwise
    // without threads.
    static loadRuntimeBuild() {
        if (RuntimeLoader.triedThreads) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        const refusal = RuntimeLoader.decideThreads();
        RuntimeLoader.threadsOutcome = refusal;
        const words = refusal && pageRefusalWords[refusal];
        // A package's or host's choice stays silent, and a retry decides again.
        if (refusal !== null && !words) {
            RuntimeLoader.loadUnthreaded();
            return;
        }
        RuntimeLoader.triedThreads = true;
        if (words) {
            console.warn(`Rive is running without threads: ${words}.`);
            RuntimeLoader.loadUnthreaded();
            return;
        }
        const threadsUrl = RuntimeLoader.wasmThreadsURL;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        // Not a catch, which would also take a throw from a callback.
        _rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()({
            locateFile: () => threadsUrl,
            riveXRCompatible: RuntimeLoader.xrCompatible,
        }).then(RuntimeLoader.loaded, (error) => {
            RuntimeLoader.threadsOutcome = "loadFailed";
            console.warn(`Rive is running without threads: the threaded build failed to load (${error?.message ?? error}).`);
            RuntimeLoader.loadUnthreaded();
        });
    }
    // Shared by the loader and threadsRefusal, so the two never disagree.
    static decideThreads() {
        // Other packages bundle an empty module here, which webpack's interop
        // hands over as an object rather than undefined.
        if (typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) !== "function") {
            return "noThreadedBuild";
        }
        if (RuntimeLoader.wasmThreadsURL === null) {
            return "threadsOff";
        }
        // A host's own binary is a build without threads.
        if (RuntimeLoader.wasmBinary !== null) {
            return "wasmBinary";
        }
        return pageThreadsRefusal();
    }
    static loadUnthreaded() {
        // Capture the URL at call time so the catch closure always refers to the
        // URL this particular attempt used, even if wasmURL is mutated for a retry.
        const attemptedUrl = RuntimeLoader.wasmURL;
        const wasmBinary = RuntimeLoader.wasmBinary;
        if (RuntimeLoader.enablePerfMarks)
            performance.mark('rive:wasm-init:start');
        _rive_advanced_mjs__WEBPACK_IMPORTED_MODULE_0__["default"]({
            // Loads Wasm bundle
            locateFile: () => attemptedUrl,
            riveXRCompatible: RuntimeLoader.xrCompatible,
            ...(wasmBinary ? { wasmBinary } : {})
        })
            .then(RuntimeLoader.loaded)
            .catch((error) => {
            // Capture specific error details
            const errorDetails = {
                message: error?.message || "Unknown error",
                type: error?.name || "Error",
                // Some browsers may provide additional WebAssembly-specific details
                wasmError: typeof WebAssembly !== "undefined" &&
                    (error instanceof WebAssembly.CompileError ||
                        error instanceof WebAssembly.RuntimeError),
                originalError: error,
            };
            // Log detailed error for debugging
            console.debug("Rive WASM load error details:", errorDetails);
            // In case the primary URL fails, or the wasm was not supported, try the
            // fallback URL (a rive_fallback.wasm compiled for older architectures).
            // The fallback can be customised or disabled via setWasmFallbackUrl().
            // TODO: (Gordon): preemptively test browser support and load the correct wasm file. Then use the fallback only if the primary fails.
            const fallbackUrl = RuntimeLoader.wasmFallbackURL;
            const alreadyOnFallback = fallbackUrl !== null &&
                attemptedUrl.toLowerCase() === fallbackUrl.toLowerCase();
            if (fallbackUrl !== null && !alreadyOnFallback) {
                console.warn(`Failed to load WASM from ${attemptedUrl} (${errorDetails.message}), trying fallback URL: ${fallbackUrl}`);
                // Clear wasmBinary so the retry actually fetches via locateFile
                // instead of re-using the same (failing) in-memory binary.
                RuntimeLoader.wasmBinary = null;
                RuntimeLoader.setWasmUrl(fallbackUrl);
                RuntimeLoader.loadUnthreaded();
            }
            else {
                // When alreadyOnFallback is true, wasmURL has already been overwritten
                // with the fallback URL, so we can no longer recover the original
                // primary URL here. The primary URL was logged in the earlier warning.
                const triedUrls = alreadyOnFallback
                    ? `the configured WASM URL or its fallback (${fallbackUrl})`
                    : attemptedUrl;
                const errorMessage = [
                    `Could not load Rive WASM file from ${triedUrls}.`,
                    "Possible reasons:",
                    "- Network connection is down",
                    "- WebAssembly is not supported in this environment",
                    "- The WASM file is corrupted or incompatible",
                    "\nError details:",
                    `- Type: ${errorDetails.type}`,
                    `- Message: ${errorDetails.message}`,
                    `- WebAssembly-specific error: ${errorDetails.wasmError}`,
                    "\nTo resolve, you may need to:",
                    "1. Check your network connection",
                    "2. Set a new WASM source via RuntimeLoader.setWasmUrl()",
                    "3. Call RuntimeLoader.awaitInstance() again",
                ].join("\n");
                console.error(errorMessage);
                RuntimeLoader.notifyError(new Error(errorMessage));
            }
        });
    }
    // Provides a runtime instance via a callback
    static getInstance(callback, onError) {
        // If it's not loading, start loading runtime
        if (!RuntimeLoader.isLoading) {
            RuntimeLoader.isLoading = true;
            RuntimeLoader.loadRuntime();
        }
        if (!RuntimeLoader.runtime) {
            RuntimeLoader.callBackQueue.push(callback);
            if (onError) {
                RuntimeLoader.errorCallbackQueue.push(onError);
            }
        }
        else {
            callback(RuntimeLoader.runtime);
        }
    }
    // Provides a runtime instance via a promise; rejects if WASM fails to load.
    static awaitInstance() {
        return new Promise((resolve, reject) => RuntimeLoader.getInstance(resolve, reject));
    }
    /**
     * @internal Resolves once the replay worker's device caps reach the page,
     * so scripts init against them. Null when there is nothing left to wait
     * for, which keeps every later instance's load synchronous.
     */
    static awaitReplayCaps() {
        if (RuntimeLoader.replayCapsArrived) {
            return null;
        }
        const pending = RuntimeLoader.runtime?.awaitReplayCaps?.();
        if (!pending) {
            return null;
        }
        // A worker that never answers must not hold every load back; its caps
        // then bind when the surface does, as before.
        const timeout = new Promise((resolve) => setTimeout(resolve, RuntimeLoader.replayCapsTimeoutMs));
        return Promise.race([pending, timeout]).then(() => {
            RuntimeLoader.replayCapsArrived = true;
        });
    }
    // Manually sets the wasm url
    static setWasmUrl(url) {
        RuntimeLoader.wasmURL = url;
    }
    // Gets the current wasm url
    static getWasmUrl() {
        return RuntimeLoader.wasmURL;
    }
    /**
     * Sets the URL used as a fallback when the primary WASM URL fails to load.
     * Pass `null` to disable the fallback entirely.
     *
     * Defaults to pulling from the jsdelivr CDN.
     */
    static setWasmFallbackUrl(url) {
        RuntimeLoader.wasmFallbackURL = url;
    }
    // Gets the current fallback wasm url (null means fallback is disabled)
    static getWasmFallbackUrl() {
        return RuntimeLoader.wasmFallbackURL;
    }
    /**
     * Sets the URL of the threaded build's wasm, which
     * `@rive-app/webgl2-threads` and `@rive-app/webgpu` load on a cross origin
     * isolated page. Pass
     * `null` to always load the build without threads. Other packages have no
     * threaded build and ignore it.
     *
     * Defaults to pulling from the unpkg CDN.
     */
    static setWasmThreadsUrl(url) {
        RuntimeLoader.wasmThreadsURL = url;
    }
    // Gets the threaded build's wasm url (null means threads are off)
    static getWasmThreadsUrl() {
        return RuntimeLoader.wasmThreadsURL;
    }
    /**
     * @experimental Why this page doesn't run the threaded build, or null when
     * it does. Before load, what the loader would do with the current settings;
     * after, what it did. Never loads or logs.
     */
    static threadsRefusal() {
        return RuntimeLoader.threadsOutcome === undefined
            ? RuntimeLoader.decideThreads()
            : RuntimeLoader.threadsOutcome;
    }
    /**
     * Sets how many parts a script's parallel call gets on a page that runs
     * the threaded build, the page's thread and one worker thread for each
     * other part. 1 turns parallel calls off, and null leaves the runtime's
     * default of one part per core, up to 8. Set it before the first file
     * loads.
     */
    static setParallelParts(parts) {
        RuntimeLoader.parallelParts = parts;
        RuntimeLoader.applyParallelParts();
    }
    // Gets the parts set with setParallelParts (null means the default)
    static getParallelParts() {
        return RuntimeLoader.parallelParts;
    }
    static applyParallelParts() {
        const scripting = RuntimeLoader.runtime?.riveScripting;
        if (scripting) {
            scripting.parallelParts = RuntimeLoader.parallelParts;
        }
    }
    /**
     * @experimental When the threaded build loads, instances with
     * `enableGPUCanvas` hand their canvas to one worker that replays every
     * instance's frames while the page records the next ones. Pass `false`
     * before the runtime loads to keep replay on the page's thread, or `true`
     * to use the worker; a single instance can opt out with
     * `useReplayWorker: false`. Pages where the browser cannot draw on a
     * transferred canvas stay on the page's thread regardless.
     *
     * True by default on `@rive-app/webgl2-threads`, false on
     * `@rive-app/webgpu`.
     */
    static setReplayWorker(enabled) {
        RuntimeLoader.replayWorker = enabled;
    }
    /**
     * @experimental `@rive-app/webgpu` only. Asks for a WebGPU device a WebXR
     * session can show, which `enterXR` needs. Has to be set before the runtime
     * loads, since the device is requested then. An instance or file made with
     * `xr: true` sets it, so call this only when the first one on the page is
     * made without it.
     */
    static setXRCompatible(enabled) {
        RuntimeLoader.xrCompatible = enabled;
    }
    // Gets whether a threaded runtime may replay on a worker
    static getReplayWorker() {
        return RuntimeLoader.replayWorker;
    }
    /**
     * @experimental Lets scripts in Rive files call `fetch()`. Pass `true` or
     * options to enable it for every file on the page, `false` to disable it.
     * Only `@rive-app/webgl2`, `@rive-app/webgl2-threads`, and
     * `@rive-app/webgpu` have it; elsewhere this warns once and does nothing.
     *
     * Enabling it lets any script in any file this page loads send what it
     * can read to the hosts it may reach. Limit them with `allowedHosts`.
     * Scripts can't fetch this page's own host unless `allowedHosts` names it.
     *
     * Each call replaces the previous options, and any option left out goes
     * back to its default (an omitted `allowedHosts` allows every host). To
     * change one option, spread the current ones:
     *
     * ```ts
     * RuntimeLoader.setScriptFetch({
     *   ...RuntimeLoader.getScriptFetch(),
     *   maxResponseBytes: 32 * 1024 * 1024,
     * });
     * ```
     *
     * Disabled by default.
     */
    static setScriptFetch(options) {
        if (options === true) {
            RuntimeLoader.scriptFetch = {};
        }
        else if (options && typeof options === "object") {
            let hosts = options.allowedHosts;
            // Anything else, such as a single host as a string, allows no host
            // rather than falling back to every host.
            if (hosts != null && !Array.isArray(hosts)) {
                console.warn("[Rive] allowedHosts must be an array of host names. Scripts may " +
                    "fetch from no host.");
                hosts = [];
            }
            if (hosts) {
                checkAllowedHosts(hosts);
            }
            if (options.proxyUrl) {
                checkProxyUrl(options.proxyUrl);
            }
            RuntimeLoader.scriptFetch = {
                ...options,
                allowedHosts: hosts?.slice(),
            };
        }
        else {
            RuntimeLoader.scriptFetch = null;
        }
        RuntimeLoader.applyScriptFetch();
    }
    // Gets the script fetch options (null means disabled)
    static getScriptFetch() {
        const options = RuntimeLoader.scriptFetch;
        return options
            ? { ...options, allowedHosts: options.allowedHosts?.slice() }
            : null;
    }
    static applyScriptFetch() {
        const runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        const options = RuntimeLoader.scriptFetch;
        if (!runtime.configureScriptFetch) {
            if (options && !RuntimeLoader.warnedNoScriptFetch) {
                RuntimeLoader.warnedNoScriptFetch = true;
                console.warn("[Rive] Script fetch is only available in @rive-app/webgl2, " +
                    "@rive-app/webgl2-threads, and @rive-app/webgpu. " +
                    "Scripts' fetch() stays disabled.");
            }
            return;
        }
        runtime.configureScriptFetch(options && {
            proxyUrl: options.proxyUrl || null,
            allowedHosts: options.allowedHosts ?? null,
            maxResponseBytes: responseBytesOption(options.maxResponseBytes),
        });
    }
    /**
     * @experimental Lets scripts in Rive files use `rive/cloud`, which talks to
     * a Rive Cloud namespace as this browser's player, or turns it off with
     * `null`. Scripts get no other network access from this: that is
     * {@link RuntimeLoader.setScriptFetch}. Only scripts on the page's main
     * thread can reach Cloud, and only in `@rive-app/webgl2`,
     * `@rive-app/webgl2-threads`, or `@rive-app/webgpu`; elsewhere this warns
     * once and does nothing.
     *
     * The player is a device key made on first use and kept in this origin's
     * IndexedDB, so clearing the site's data makes a new player. The page's
     * origin must be on the namespace's `web.origins` list.
     *
     * Off by default.
     */
    static setCloud(options) {
        // The runtime checks both, as every host's does, and says why it refuses.
        RuntimeLoader.cloud = options ? cloudOptions(options) : null;
        RuntimeLoader.applyCloud();
    }
    /**
     * @internal Adds the endpoint a file's `cloud` option names, for that file
     * to own: the id to import it with, or 0 for the page's. Warns when the
     * runtime refuses it or has no Rive Cloud.
     */
    static addFileCloud(runtime, cloud) {
        if (!cloud) {
            return 0;
        }
        if (!runtime.addScriptCloud) {
            RuntimeLoader.warnNoCloud();
            return 0;
        }
        const added = runtime.addScriptCloud(cloudOptions(cloud));
        if (added.refused) {
            console.warn(`[Rive] cloud: ${added.refused}. This file's rive/cloud calls fail.`);
        }
        return added.id;
    }
    // Gets the Cloud options (null means off)
    static getCloud() {
        return RuntimeLoader.cloud && { ...RuntimeLoader.cloud };
    }
    static warnNoCloud() {
        if (!RuntimeLoader.warnedNoCloud) {
            RuntimeLoader.warnedNoCloud = true;
            console.warn("[Rive] Rive Cloud is only available in @rive-app/webgl2, " +
                "@rive-app/webgl2-threads, and @rive-app/webgpu. " +
                "Scripts' rive/cloud calls fail.");
        }
    }
    static applyCloud() {
        const runtime = RuntimeLoader.runtime;
        if (!runtime) {
            return;
        }
        if (!runtime.configureScriptCloud) {
            if (RuntimeLoader.cloud) {
                RuntimeLoader.warnNoCloud();
            }
            return;
        }
        const refused = runtime.configureScriptCloud(RuntimeLoader.cloud);
        if (refused) {
            console.warn(`[Rive] setCloud: ${refused}. Scripts' rive/cloud calls fail.`);
        }
    }
    // Manually sets the wasm binary or clears it with null
    static setWasmBinary(value) {
        if ((value instanceof ArrayBuffer) || value === null) {
            RuntimeLoader.wasmBinary = value;
            return;
        }
        console.error("setWasmBinary expects an ArrayBuffer or null");
    }
    // Gets the current wasm build as ArrayBuffer or null
    static getWasmBinary() {
        return RuntimeLoader.wasmBinary;
    }
}
// Flag to indicate that loading has started/completed
RuntimeLoader.isLoading = false;
// List of callbacks for the runtime that come in while loading
RuntimeLoader.callBackQueue = [];
// Path to the Wasm file; default path works for testing only;
// if embedded wasm is used then this is never used.
RuntimeLoader.wasmURL = `https://unpkg.com/${package_json__WEBPACK_IMPORTED_MODULE_2__.name}@${package_json__WEBPACK_IMPORTED_MODULE_2__.version}/rive.wasm`;
// Fallback WASM URL tried when the primary URL fails. Set to null to disable
// the fallback entirely. Defaults to pulling from the jsdelivr CDN, in the
// packages that ship one.
RuntimeLoader.wasmFallbackURL = package_json__WEBPACK_IMPORTED_MODULE_2__.files?.includes("rive_fallback.wasm")
    ? `https://cdn.jsdelivr.net/npm/${package_json__WEBPACK_IMPORTED_MODULE_2__.name}@${package_json__WEBPACK_IMPORTED_MODULE_2__.version}/rive_fallback.wasm`
    : null;
RuntimeLoader.wasmBinary = null;
// The threaded build's wasm, tried first on a page that can run it. Null
// in packages without one, or to stay on the build without threads.
RuntimeLoader.wasmThreadsURL = typeof (_rive_threads_mjs__WEBPACK_IMPORTED_MODULE_1___default()) === "function"
    ? `https://unpkg.com/${package_json__WEBPACK_IMPORTED_MODULE_2__.name}@${package_json__WEBPACK_IMPORTED_MODULE_2__.version}/rive_threads.wasm`
    : null;
RuntimeLoader.triedThreads = false;
// The parts a script's parallel call gets on the threaded build, or null
// for the runtime's default.
RuntimeLoader.parallelParts = null;
// Whether a threaded runtime replays deferred frames on a worker.
// @rive-app/webgpu replays on the page unless the page turns it on.
RuntimeLoader.replayWorker = !( true && false);
// Whether the WebGPU device is asked for as one a WebXR session can show.
RuntimeLoader.xrCompatible = false;
RuntimeLoader.replayCapsArrived = false;
RuntimeLoader.replayCapsTimeoutMs = 2000;
// Script fetch options, or null while disabled.
RuntimeLoader.scriptFetch = null;
RuntimeLoader.warnedNoScriptFetch = false;
// Where scripts' rive/cloud calls go, or null while they are off.
RuntimeLoader.cloud = null;
RuntimeLoader.warnedNoCloud = false;
// Error callbacks enqueued from .getInstance()
RuntimeLoader.errorCallbackQueue = [];
/**
 * When true, performance.mark / performance.measure entries are emitted for
 * WASM initialization.
 */
RuntimeLoader.enablePerfMarks = false;
// The languages text without one of its own shapes and falls back with,
// most preferred first. Null follows navigator.languages, including when
// the browser's change. See RiveFont.setSystemLanguages.
RuntimeLoader.systemLanguages = null;
RuntimeLoader.listeningForLanguageChange = false;


/***/ }),
/* 6 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var Rive=(()=>{var _scriptName=globalThis.document?.currentScript?.src;return async function(moduleArg={}){var moduleRtn;var k=moduleArg,aa=!!globalThis.window,ba=!!globalThis.WorkerGlobalScope;
function da(){let b=null,a=null;const c=(l,n,f)=>{const m=l?-1:1;let q=0,z=0,r=new Map;const u=p=>{const y=r;z=q=0;r=new Map;y.forEach(C=>{try{C(p)}catch(G){console.error(G)}});this.cb();b&&b.Mb(l)};return{add:p=>{q||=n(u);const y=++z;r.set(y,p);return m*y},remove:p=>{r.delete(m*p);q&&0==r.size&&(f(q),q=0)}}},d=c(!1,l=>requestAnimationFrame(l),l=>cancelAnimationFrame(l)),g=c(!0,l=>null.request(l),l=>null.cancel(l));this.requestAnimationFrame=function(l){return d.add(l)};this.cancelAnimationFrame=
function(l){(0>l?g:d).remove(l)};this.Kb=function(l){a&&(document.body.remove(a),a=null);l||(a=document.createElement("div"),a.style.backgroundColor="black",a.style.position="fixed",a.style.right=0,a.style.top=0,a.style.color="white",a.style.padding="4px",a.innerHTML="RIVE FPS",l=function(n){a.innerHTML="RIVE FPS "+n.toFixed(1)},document.body.appendChild(a));b=new function(){let n=[0,0],f=0;this.Mb=function(m){const q=performance.now();f?(++n[m?1:0],m=q-f,1E3<m&&(l(1E3*Math.max(n[0],n[1])/m),f=0)):
(f=q,n=[0,0])}}};this.Hb=function(){a&&(document.body.remove(a),a=null);b=null};this.cb=function(){}}function ea(b){console.assert(!0);const a=new Map;let c=-Infinity;this.push=function(d){d=d+((1<<b)-1)>>b;a.has(d)&&clearTimeout(a.get(d));a.set(d,setTimeout(function(){a.delete(d);0==a.length?c=-Infinity:d==c&&(c=Math.max(...a.keys()),console.assert(c<d))},1E3));c=Math.max(d,c);return c<<b}}
function ha(b){return function(){b();const a=k.riveScripting;if(a)for(const c of a.frameBoundary())console.warn(c)}}const ia=new Map;k.finishImageDecode=function(b,a){const c=ia.get(b);c&&(ia.delete(b),c(!!a))};const la=k.onRuntimeInitialized;
k.onRuntimeInitialized=function(){function b(){k.onAssetChange&&k.onAssetChange()}la&&la();k.startFileScripts=function(f){const m=k.riveScripting;return f&&m&&f.startScripts?m.prepare().then(function(){f.startScripts();return f}):Promise.resolve(f)};let a=k.decodeAudio;k.decodeAudio=function(f,m,q=null){f=a(f,q??null);m(f)};let c=k.decodeFont;k.decodeFont=function(f,m,q=null){f=c(f,q??null);m(f)};const d=k.FileAsset.prototype.decode;k.FileAsset.prototype.decode=function(f,m){f=d.call(this,f,m??null);
b();return f};[["ImageAsset","setRenderImage"],["FontAsset","setFont"],["AudioAsset","setAudioSource"]].forEach(function([f,m]){if(k[f]){f=k[f].prototype;var q=f[m];f[m]=function(z){q.call(this,z);b()}}});let g=k.setFallbackFontCb;k.setFallbackFontCallback="function"===typeof g?function(f){g(f);b()}:function(){console.warn("Module.setFallbackFontCallback called, but text support is not enabled in this build.")};"function"!==typeof k.setSystemLanguages&&(k.setSystemLanguages=function(){});const l=
k.FileAssetLoader;k.ptrToAsset=f=>{let m=k.ptrToFileAsset(f);return m.isImage?k.ptrToImageAsset(f):m.isFont?k.ptrToFontAsset(f):m.isAudio?k.ptrToAudioAsset(f):m};k.CustomFileAssetLoader=l.extend("CustomFileAssetLoader",{__construct:function({loadContents:f}){this.__parent.__construct.call(this);this.wb=f},loadContents:function(f,m){f=k.ptrToAsset(f);return this.wb(f,m)}});k.CDNFileAssetLoader=l.extend("CDNFileAssetLoader",{__construct:function(f){this.__parent.__construct.call(this);this.xb=f??null},
loadContents:function(f){let m=k.ptrToAsset(f);f=m.cdnUuid;if(""===f)return!1;const q=this.xb??null;(function(z,r){var u=new XMLHttpRequest;u.responseType="arraybuffer";u.onreadystatechange=function(){4==u.readyState&&200==u.status&&r(u)};u.open("GET",z,!0);u.send(null)})(m.cdnBaseUrl+"/"+f,z=>{m.decode(new Uint8Array(z.response),q)});return!0}});k.FallbackFileAssetLoader=l.extend("FallbackFileAssetLoader",{__construct:function(){this.__parent.__construct.call(this);this.ab=[]},addLoader:function(f){this.ab.push(f)},
loadContents:function(f,m){for(let q of this.ab)if(q.loadContents(f,m))return!0;return!1}});let n=k.computeAlignment;k.computeAlignment=function(f,m,q,z,r=1){return n.call(this,f,m,q,z,r)}};function ma(){}const F=new Int32Array(5);function na(b,a,c,d,g){b(a,c,F);b=Math.max(F[0],0);const l=Math.max(F[1],0);a=Math.min(F[2],Math.ceil(d*a));c=Math.min(F[3],Math.ceil(g*c));F[4]=b!==F[0]||l!==F[1]||a!==F[2]||c!==F[3]?1:0;F[0]=b;F[1]=l;F[2]=a;F[3]=c;return a>b&&c>l}
function oa(){const b=pa.Vb();return 0===b?0:b}
function qa(b,a,c,d,g,l,n,f,m,q,z){var r=oa(),u=r-1,p=u-6;if(!(0<p))return q(),ma;let y=1,C=1;if(!na(f,y,C,c,d))return q(),ma;const G=F[2]-F[0],E=F[3]-F[1];if(G>u||E>u)if(y*=Math.min(1,p/G),C*=Math.min(1,p/E),!na(f,y,C,c,d))return q(),ma;c=F[0];d=F[1];u=F[2];p=F[3];f=0!==F[4];if(1>y||1>C)--c,--d,u+=1,p+=1;const J=u-c,M=p-d;b.i||(b.i=new k.DynamicRectanizer(r),b.i.reset(512,512));r=b.i.addRect(J+1,M+1);if(0>r&&(z(),r=b.i.addRect(J+1,M+1),0>r))return console.assert(!1,"draw does not fit in an empty atlas"),
q(),ma;const R=r&65535,K=r>>16;b.m.push({yb:[y*g[0],C*g[1],y*g[2],C*g[3],y*g[4]-c+R,C*g[5]-d+K],zb:R,Ab:K,dc:J,$a:M,bb:f,N:m,Yb:()=>{q()}});const S=c/y,Y=d/C,ca=J/y,ra=M/C,sa=b.M;return function(){const Ea=sa.canvas();Ea&&(a.save(),a.resetTransform(),a.globalCompositeOperation=l,a.globalAlpha=n,a.drawImage(Ea,R,K,J,M,S,Y,ca,ra),a.restore())}}class ua{constructor(){this.M=new va;this.i=null;this.m=[];this.oa=new ea(8);this.aa=new ea(8)}}
const pa=new function(){function b(){if(!a){var r=document.createElement("canvas"),u={alpha:1,depth:0,stencil:0,antialias:0,premultipliedAlpha:1,preserveDrawingBuffer:0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:0,enableExtensionsByDefault:1,explicitSwapControl:1,renderViaOffscreenBackBuffer:1};let p;if(/iPhone|iPad|iPod/i.test(navigator.userAgent)){if(p=r.getContext("webgl",u),c=1,!p)return console.log("No WebGL support. Image mesh will not be drawn."),!1}else if(p=r.getContext("webgl2",
u))c=2;else if(p=r.getContext("webgl",u))c=1;else return console.log("No WebGL support. Image mesh will not be drawn."),!1;p=new Proxy(p,{get(C,G){if(C.isContextLost()){if(m||(console.error("Cannot render the mesh because the GL Context was lost. Tried to invoke ",G),m=!0),"function"===typeof C[G])return function(){}}else return"function"===typeof C[G]?function(...E){return C[G].apply(C,E)}:C[G]},set(C,G,E){if(C.isContextLost())m||(console.error("Cannot render the mesh because the GL Context was lost. Tried to set property "+
G),m=!0);else return C[G]=E,!0}});d=Math.min(p.getParameter(p.MAX_RENDERBUFFER_SIZE),p.getParameter(p.MAX_TEXTURE_SIZE));function y(C,G,E){G=p.createShader(G);p.shaderSource(G,E);p.compileShader(G);E=p.getShaderInfoLog(G);if(0<(E||"").length)throw E;p.attachShader(C,G)}r=p.createProgram();y(r,p.VERTEX_SHADER,"attribute vec2 vertex;\n                attribute vec2 uv;\n                uniform vec4 mat;\n                uniform vec2 translate;\n                varying vec2 st;\n                void main() {\n                    st = uv;\n                    gl_Position = vec4(mat2(mat) * vertex + translate, 0, 1);\n                }");
y(r,p.FRAGMENT_SHADER,"precision highp float;\n                uniform sampler2D image;\n                varying vec2 st;\n                void main() {\n                    gl_FragColor = texture2D(image, st);\n                }");p.bindAttribLocation(r,0,"vertex");p.bindAttribLocation(r,1,"uv");p.linkProgram(r);u=p.getProgramInfoLog(r);if(0<(u||"").trim().length)throw u;g=p.getUniformLocation(r,"mat");l=p.getUniformLocation(r,"translate");p.useProgram(r);p.bindBuffer(p.ARRAY_BUFFER,p.createBuffer());
p.enableVertexAttribArray(0);p.enableVertexAttribArray(1);p.bindBuffer(p.ELEMENT_ARRAY_BUFFER,p.createBuffer());p.uniform1i(p.getUniformLocation(r,"image"),0);p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);a=p}return!0}let a=null,c=0,d=0,g=null,l=null,n=0,f=0,m=!1;b();this.Vb=function(){b();return d};this.Gb=function(r){a&&a.deleteTexture&&a.deleteTexture(r)};this.Eb=function(r){if(!b())return null;const u=a.createTexture();if(!u)return null;a.bindTexture(a.TEXTURE_2D,u);a.texImage2D(a.TEXTURE_2D,
0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,r);a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE);a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE);a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR);2==c?(a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.generateMipmap(a.TEXTURE_2D)):a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR);return u};const q=new ea(10),z=new ea(10);this.Jb=function(r,u,p){if(b()&&a.canvas){if(a.canvas.width!=r||a.canvas.height!=
u)a.canvas.width=r,a.canvas.height=u;a.viewport(0,0,r,u);a.disable(a.SCISSOR_TEST);a.clearColor(0,0,0,0);a.clear(a.COLOR_BUFFER_BIT);var y=K=>K.N.image.Da<<1|(K.bb?1:0);p.sort((K,S)=>y(S)-y(K));var C=0,G=0;for(var E of p)C+=E.N.qa.length,G+=E.N.indices.length;E=q.push(C);n!=E&&(a.bufferData(a.ARRAY_BUFFER,8*E,a.DYNAMIC_DRAW),n=E);E=0;for(var J of p)a.bufferSubData(a.ARRAY_BUFFER,E,J.N.qa),E+=4*J.N.qa.length;console.assert(E==4*C);for(var M of p)a.bufferSubData(a.ARRAY_BUFFER,E,M.N.lb),E+=4*M.N.lb.length;
console.assert(E==8*C);E=z.push(G);f!=E&&(a.bufferData(a.ELEMENT_ARRAY_BUFFER,2*E,a.DYNAMIC_DRAW),f=E);J=0;for(var R of p)a.bufferSubData(a.ELEMENT_ARRAY_BUFFER,J,R.N.indices),J+=2*R.N.indices.length;console.assert(J==2*G);R=0;M=!1;E=J=0;for(const K of p){p=K.N;p.image.Da!=R&&(a.bindTexture(a.TEXTURE_2D,p.image.W||null),R=p.image.Da);K.bb?(a.scissor(K.zb,u-K.Ab-K.$a,K.dc,K.$a),M||(a.enable(a.SCISSOR_TEST),M=!0)):M&&(a.disable(a.SCISSOR_TEST),M=!1);const S=K.yb,Y=2/r,ca=-2/u;a.uniform4f(g,S[0]*Y,S[1]*
ca,S[2]*Y,S[3]*ca);a.uniform2f(l,S[4]*Y-1,S[5]*ca+1);a.vertexAttribPointer(0,2,a.FLOAT,!1,0,E);a.vertexAttribPointer(1,2,a.FLOAT,!1,0,E+4*C);a.drawElements(a.TRIANGLES,p.indices.length,a.UNSIGNED_SHORT,J);E+=4*p.qa.length;J+=2*p.indices.length}console.assert(E==4*C);console.assert(J==2*G)}};this.canvas=function(){return b()&&a.canvas}};class va{constructor(){this.Ma=!1}canvas(){return pa.canvas()||null}}const wa=new ua;
function xa(b,a,c,d,g,l){const n=new DOMMatrix;n.a=b;n.b=a;n.c=c;n.d=d;n.e=g;n.f=l;return n}const ya="createConicGradient createImageData createLinearGradient createPattern createRadialGradient getContextAttributes getImageData getLineDash getTransform isContextLost isPointInPath isPointInStroke measureText".split(" "),za=k.onRuntimeInitialized;
k.onRuntimeInitialized=function(){function b(e){switch(e){case y.srcOver:return"source-over";case y.additive:return"lighter";case y.screen:return"screen";case y.overlay:return"overlay";case y.darken:return"darken";case y.lighten:return"lighten";case y.colorDodge:return"color-dodge";case y.colorBurn:return"color-burn";case y.hardLight:return"hard-light";case y.softLight:return"soft-light";case y.difference:return"difference";case y.exclusion:return"exclusion";case y.multiply:return"multiply";case y.hue:return"hue";
case y.saturation:return"saturation";case y.color:return"color";case y.luminosity:return"luminosity"}}function a(e){return"rgba("+((16711680&e)>>>16)+","+((65280&e)>>>8)+","+((255&e)>>>0)+","+((4278190080&e)>>>24)/255+")"}function c(e,h,t,v,x){return{hb:e,ib:h,Va:t,Wa:v,type:x,La:[],T:null}}function d(e,h,t,v){if(h.Z===J&&!(0<h.$))return null;t=1===t;return{Ia:e.Oa(t?h.ya:null),gradientTransform:t?h.ea:null,cc:t?h.$*h.Ca:h.$,fillRule:e.ia===M?"evenodd":"nonzero",opacity:v,style:h.Z,color:h.ta,Za:h.I,
Cb:h.sa,join:h.za,Bb:h.ra}}function g(e,h){return h.Z!==J||0<h.$?{path:e.tb(e.ia),Ha:h.ub()}:null}function l(){if(0!==K.m.length){var e=oa();if(0!==e){var h=Math.min(K.oa.push(K.i.drawWidth()),e);e=Math.min(K.aa.push(K.i.drawHeight()),e);pa.Jb(h,e,K.m)}}for(const t of ta){for(const v of t.G)v();t.G=[]}ta.clear();for(const t of K.m)t.Yb();K.m=[];K.i&&K.i.reset(512,512)}za&&za();var n=k.RenderPaintStyle,f=k.FillRule;const m=k.RenderPath,q=k.RenderPaint,z=k.Renderer,r=k.StrokeCap,u=k.StrokeJoin,p=k.StrokePosition,
y=k.BlendMode,C=k.ImageFilter,G=k.ImageWrap,E=n.fill,J=n.stroke,M=f.evenOdd,R=f.nonZero,K=wa,S=K.M;let Y=1;var ca=k.RenderImage.extend("CanvasRenderImage",{__construct:function({V:e,pa:h,ba:t}={}){this.__parent.__construct.call(this);this.Da=Y;Y=Y+1&2147483647||1;this.V=e;this.pa=h;this.ba=t;this.W=this.Sa=this.ja=this.xa=null},__destruct:function(){this.W&&(pa.Gb(this.W),this.W=null);this.ja&&URL.revokeObjectURL(this.ja);this.__parent.__destruct.call(this)},decode:function(e){var h=this;h.pa&&h.pa(h);
var t=new Image;h.ja=URL.createObjectURL(new Blob([e],{type:"image/png"}));t.onerror=function(){h.V&&h.V(h);h.ba&&h.ba(!1)};t.onload=function(){h.xa=t;h.W=pa.Eb(t);h.size(t.width,t.height);h.V&&h.V(h);h.ba&&h.ba(!0);k.onAssetChange&&k.onAssetChange()};t.src=h.ja}});class ra{constructor(e){this.i=e;this.path=new Path2D;this.m=null;this.va=!1}M(){null!==this.m&&(this.path.lineTo(this.m.x,this.m.y),this.m=null)}moveTo(e,h){this.M();let t=e,v=h;null!==this.i&&(e=this.i.transformPoint({x:e,y:h}),t=e.x,
v=e.y);this.path.moveTo(t,v);this.m={x:t,y:v}}lineTo(e,h){this.m=null;null!==this.i?(e=this.i.transformPoint({x:e,y:h}),this.path.lineTo(e.x,e.y)):this.path.lineTo(e,h)}Fb(e,h,t,v,x,B){this.m=null;null!==this.i?(e=this.i.transformPoint({x:e,y:h}),t=this.i.transformPoint({x:t,y:v}),x=this.i.transformPoint({x,y:B}),this.path.bezierCurveTo(e.x,e.y,t.x,t.y,x.x,x.y)):this.path.bezierCurveTo(e,h,t,v,x,B)}close(){this.m=null;this.path.closePath()}addPath(e,h,t,v,x,B,D){this.M();const A=new ra(null);for(const w of e)w(A);
A.Ya();e=xa(h,t,v,x,B,D);null!==this.i&&(e=this.i.multiply(e));this.path.addPath(A.path,e)}Ya(){null===this.m||this.va||(this.M(),this.va=!0)}dispose(){}}class sa{constructor(e){this.Ub=e;this.aa=this.M=0;this.m=null;this.i=e(null)}clear(){this.oa(null)}Ea(e,h){for(((null===h?null!==this.m:null===this.m||this.m.a!==h.a||this.m.b!==h.b||this.m.c!==h.c||this.m.d!==h.d||this.m.e!==h.e||this.m.f!==h.f)||this.aa<e.length&&(0<this.M||this.i.va))&&this.oa(h);this.aa<e.length;)e[this.aa++](this.i);this.i.Ya();
this.M++;return this.i.path}Ka(e){null!==this.i&&e===this.i.path&&this.M--}dispose(){this.i.dispose();this.i=null}oa(e){this.i.dispose();this.aa=this.M=0;this.m=e;this.i=this.Ub(e)}}var Ea=m.extend("CanvasRenderPath",{__construct:function(){this.__parent.__construct.call(this);this.X=[];this.ka=new sa(e=>new ra(e));this.la=new sa(e=>new ra(e));this.Y=new Map;this.ia=R;this.wa=!1},__destruct:function(){this.ka.dispose();this.la.dispose();for(const e of this.Y.values())e.dispose();this.Y.clear();this.__parent.__destruct.call(this)},
rewind:function(){this.X.length=0;this.ka.clear();this.la.clear();for(const e of this.Y.values())e.clear();this.wa=!1},addPath:function(e,h,t,v,x,B,D){const A=e.X.slice();this.da(w=>w.addPath(A,h,t,v,x,B,D))},fillRule:function(e){this.ia=e},moveTo:function(e,h){this.wa=!0;this.da(t=>t.moveTo(e,h))},lineTo:function(e,h){this.Ra();this.da(t=>t.lineTo(e,h))},cubicTo:function(e,h,t,v,x,B){this.Ra();this.da(D=>D.Fb(e,h,t,v,x,B))},close:function(){this.da(e=>e.close())},Ra:function(){this.wa||this.moveTo(0,
0)},da:function(e){this.X.push(e)},Oa:function(e){e=null===e?this.ka.Ea(this.X,null):this.la.Ea(this.X,e);e.ref&&e.ref();return e},tb:function(e){var h=this.Y.get(e);void 0===h&&(h=new sa(()=>S.ec(e)),this.Y.set(e,h));h=h.Ea(this.X,null);h.ref&&h.ref();return h},Aa:function(e){this.ka.Ka(e);this.la.Ka(e);for(const h of this.Y.values())h.Ka(e);e.unref&&e.unref()}});const cc=c(0,0,0,0,0);var ec=q.extend("CanvasRenderPaint",{__construct:function(){this.__parent.__construct.call(this);this.Z=E;this.ta=
4278190080;this.$=1;this.za=u.miter;this.sa=r.butt;this.Ba=p.center;this.ua=0;this.ra=b(y.srcOver);this.ya=this.u=this.ea=this.I=null;this.Ca=1;this.v=0;this.S=null;this.Ta=-1},__destruct:function(){null!==this.S&&(k.unrefWebGL2Paint(this.S),this.S=null);this.__parent.__destruct.call(this)},color:function(e){this.ta=e;this.I=null;this.v++},thickness:function(e){this.$=Math.abs(e);this.v++},join:function(e){this.za=e;this.v++},cap:function(e){this.sa=e;this.v++},strokePosition:function(e){this.Ba=
e;this.v++},feather:function(e){this.ua=Math.abs(e);this.v++},style:function(e){this.Z=e;this.v++},blendMode:function(e){this.ra=b(e);this.v++},clearGradient:function(){this.I=null;this.v++},linearGradient:function(e,h,t,v){this.I=c(e,h,t,v,0);this.v++},radialGradient:function(e,h,t,v){this.I=c(e,h,t,v,1);this.v++},angularGradient:function(){this.I=c(0,0,0,0,2);this.v++},addStop:function(e,h){this.I.La.push({color:e,stop:h});this.I.T=null;this.v++},modulatedImage:function(e,h,t,v,x,B,D,A,w,I){const L=
e?e.xa:null;if(L){e=e.Sa;var H=this.u;if(null===H||H.image!==L||H.Na!==e||H.filter!==h||H.nb!==t||H.ob!==v||H.pb!==x||H.qb!==B||H.rb!==D||H.sb!==A||H.jb!==w||H.kb!==I)null===H&&(H=this.u={}),H.image=L,H.Na=e,H.filter=h,H.nb=t,H.ob=v,H.pb=x,H.qb=B,H.rb=D,H.sb=A,H.jb=w,H.kb=I,this.v++}else null!==this.u&&(this.u=null,this.v++)},completeGradient:function(){},_setGradientTransform:function(e,h,t,v,x,B,D,A,w,I,L,H,T){1===e&&0===h&&0===t&&1===v&&0===x&&0===B?this.ya=this.ea=null:(this.ea=xa(e,h,t,v,x,B),
this.ya=xa(D,A,w,I,L,H));this.Ca=T;this.v++},ub:function(){if(this.Ta!==this.v){null!==this.S&&k.unrefWebGL2Paint(this.S);const h=null!==this.I?this.I:cc;let t=null,v=null;if(null!==this.I){var e=h.La;t=new Uint32Array(e.length);v=new Float32Array(e.length);for(let ja=0,dc=e.length;ja<dc;ja++)t[ja]=e[ja].color,v[ja]=e[ja].stop}e=null;let x=C.bilinear,B=G.clamp,D=G.clamp,A=1,w=0,I=0,L=1,H=0,T=0;null!==this.u&&(e=this.u.Na,x=this.u.filter,B=this.u.nb,D=this.u.ob,A=this.u.pb,w=this.u.qb,I=this.u.rb,
L=this.u.sb,H=this.u.jb,T=this.u.kb);let Z=1,ka=0,Fa=0,Va=1,tb=0,ub=0;const fa=this.ea;null!==fa&&(Z=fa.a,ka=fa.b,Fa=fa.c,Va=fa.d,tb=fa.e,ub=fa.f);this.S=k.makeWebGL2Paint(this.Z,this.ta,this.$,this.za,this.sa,this.Ba,this.ua,t,v,h.type,h.hb,h.ib,h.Va,h.Wa,Z,ka,Fa,Va,tb,ub,e,x,B,D,A,w,I,L,H,T);this.Ta=this.v}k.refWebGL2Paint(this.S);return this.S}});const ta=new Set,vb=Object.prototype.hasOwnProperty;var fc=k.CanvasRenderer=z.extend("Renderer",{__construct:function(e){this.__parent.__construct.call(this);
this.L=[1,0,0,1,0,0];this.F=[1];this.s=e.getContext("2d");this.Qa=e;this.G=[]},save:function(){this.L.push(...this.L.slice(this.L.length-6));this.F.push(this.F[this.F.length-1]);this.G.push(this.s.save.bind(this.s))},restore:function(){const e=this.L.length-6;if(6>e)throw"restore() called without matching save().";this.L.splice(e);this.F.pop();this.G.push(this.s.restore.bind(this.s))},transform:function(e,h,t,v,x,B){const D=this.L,A=D.length-6;D.splice(A,6,D[A]*e+D[A+2]*h,D[A+1]*e+D[A+3]*h,D[A]*t+
D[A+2]*v,D[A+1]*t+D[A+3]*v,D[A]*x+D[A+2]*B+D[A+4],D[A+1]*x+D[A+3]*B+D[A+5]);this.G.push(this.s.transform.bind(this.s,e,h,t,v,x,B))},rotate:function(e){const h=Math.sin(e);e=Math.cos(e);this.transform(e,h,-h,e,0,0)},modulateOpacity:function(e){this.F[this.F.length-1]*=e},_drawPath:function(e,h){const t=Math.max(0,this.F[this.F.length-1]),v=h.u||h.Ba!==p.center&&S.Ma?2:0!==h.ua?S.Ma?2:0:null===h.I||null===h.ea?0:h.Z!==J||0<h.Ca?1:S.Ma?2:0;if(2===v)(null===h.u||h.u.Na)&&this.vb(e,h,t);else{var x=d(e,
h,v,t);null!==x&&this.G.push(()=>{var B=this.s;const D=B.globalCompositeOperation,A=B.globalAlpha;B.globalCompositeOperation=x.Bb;B.globalAlpha=x.opacity;if(null!==x.Za){var w=x.Za;if(null===w.T){var I=w.hb;const T=w.ib;var L=w.Va,H=w.Wa;0==w.type?w.T=B.createLinearGradient(I,T,L,H):1==w.type?(L-=I,H-=T,w.T=B.createRadialGradient(I,T,0,I,T,Math.sqrt(L*L+H*H))):w.T=B.createConicGradient(0,0,0);I=w.La;for(let Z=0,ka=I.length;Z<ka;Z++)w.T.addColorStop(I[Z].stop,a(I[Z].color))}w=w.T}else w=a(x.color);
null!==x.gradientTransform&&(B.save(),B.transform(x.gradientTransform.a,x.gradientTransform.b,x.gradientTransform.c,x.gradientTransform.d,x.gradientTransform.e,x.gradientTransform.f));switch(x.style){case J:B.strokeStyle=w;B.lineWidth=x.cc;a:{switch(x.Cb){case r.butt:w="butt";break a;case r.round:w="round";break a;case r.square:w="square";break a}w=void 0}B.lineCap=w;a:{switch(x.join){case u.miter:w="miter";break a;case u.round:w="round";break a;case u.bevel:w="bevel";break a}w=void 0}B.lineJoin=
w;B.miterLimit=4;B.stroke(x.Ia);break;case E:B.fillStyle=w,B.fill(x.Ia,x.fillRule)}null!==x.gradientTransform&&B.restore();B.globalCompositeOperation=D;B.globalAlpha=A;e.Aa(x.Ia)})}},vb:function(e,h,t){const v=g(e,h);if(null!==v){var x=this.L.slice(this.L.length-6);h=qa(K,this.s,this.s.canvas.width,this.s.canvas.height,x,h.ra,t,(B,D,A)=>k.webGL2PathPixelBounds(v.path,v.Ha,B*x[0],D*x[1],B*x[2],D*x[3],B*x[4],D*x[5],A),B=>B.drawPath(v.path,v.Ha),()=>{e.Aa(v.path);k.unrefWebGL2Paint(v.Ha)},l);ta.add(this);
this.G.push(h)}},_drawRiveImage:function(e,h,t){var v=e.xa;if(v){var x=this.s,B=b(h),D=Math.max(0,t*this.F[this.F.length-1]);this.G.push(function(){x.globalCompositeOperation=B;x.globalAlpha=D;x.drawImage(v,0,0);x.globalAlpha=1})}},_getMatrix:function(e){const h=this.L,t=h.length-6;for(let v=0;6>v;++v)e[v]=h[t+v]},_drawImageMesh:function(e,h,t,v,x,B,D,A){const w=e.Sa;w?this.Pa(t,v,x,B,D,A,I=>k.drawWebGL2PendingMesh(I,h,w),()=>h.unref()):h.unref()},_drawImageMeshFromHeap:function(e,h,t,v,x,B,D,A,w,
I,L,H,T){if(e.W){try{var Z=k.HEAPF32.slice(v>>2,(v>>2)+x);var ka=k.HEAPF32.slice(B>>2,(B>>2)+D);var Fa=k.HEAPU16.slice(A>>1,(A>>1)+w)}catch(Va){console.error("[Rive] _drawImageMesh: failed to read mesh data from WASM heap. Mesh skipped for this frame.");return}this.Pa(h,t,I,L,H,T,{image:e,qa:Z,lb:ka,indices:Fa},()=>{})}},Pa:function(e,h,t,v,x,B,D,A){e=qa(K,this.s,this.s.canvas.width,this.s.canvas.height,this.L.slice(this.L.length-6),b(e),Math.max(0,h*this.F[this.F.length-1]),(w,I,L)=>{L[0]=Math.floor(t*
w);L[1]=Math.floor(v*I);L[2]=Math.ceil(x*w);L[3]=Math.ceil(B*I)},D,A,l);ta.add(this);this.G.push(e)},_clipPath:function(e){const h=e.ia===M?"evenodd":"nonzero",t=e.Oa(null);this.G.push(()=>{this.s.clip(t,h);e.Aa(t)})},beginFrame:function(e=!0){ta.add(this);e&&this.G.push(this.s.clearRect.bind(this.s,0,0,this.Qa.width,this.Qa.height))},clear:function(){this.beginFrame(!0)},flush:function(){},translate:function(e,h){this.transform(1,0,0,1,e,h)}});k.makeRenderer=function(e){const h=new fc(e),t=h.s;let v=
null,x=null;const B={attachSession:function(A){if(A&&v===A)return!0;if(!A||v||"function"!==typeof k.c2dDeferredClaim||"function"!==typeof k.c2dDeferredRenderer||!k.c2dDeferredClaim(A))return!1;const w=k.c2dDeferredRenderer(A);if(!w)return!1;v=A;x=w;return!0},detachSession:function(){v&&k.c2dDeferredDetach(v);x=v=null},deferredActive:function(){return null!==x}},D={save:function(){k.c2dDeferredSave(v)},restore:function(){k.c2dDeferredRestore(v)},transform:function(A,w,I,L,H,T){k.c2dDeferredTransform(v,
A,w,I,L,H,T)},translate:function(A,w){k.c2dDeferredTransform(v,1,0,0,1,A,w)},rotate:function(A){const w=Math.sin(A);A=Math.cos(A);k.c2dDeferredTransform(v,A,w,-w,A,0,0)},align:function(A,w,I,L,H){k.c2dDeferredAlign(v,A,w,I.minX,I.minY,I.maxX,I.maxY,L.minX,L.minY,L.maxX,L.maxY,void 0===H?1:H)},beginFrame:function(A=!0){h.beginFrame(A);k.c2dDeferredBeginFrame(v)},clear:function(){h.beginFrame(!0);k.c2dDeferredBeginFrame(v)},flush:function(){k.c2dDeferredReplay(v,h)}};return new Proxy(h,{get(A,w){if(vb.call(B,
w))return B[w];if("_deferredRecorder"===w)return x;if(null!==x&&vb.call(D,w))return D[w];if("function"===typeof A[w])return function(...I){return A[w].apply(A,I)};if("function"===typeof t[w]){if(-1<ya.indexOf(w))throw Error("RiveException: Method call to '"+w+"()' is not allowed, as the renderer cannot immediately pass through the return                 values of any canvas 2d context methods.");return function(...I){h.G.push(t[w].bind(t,...I))}}return A[w]},set(A,w,I){if(w in t)return h.G.push(()=>
{t[w]=I}),!0}})};k.decodeImage=function(e,h,t,v=null){(new ca({V:h,ba:v??void 0})).decode(e)};k.renderFactory={makeRenderPaint:function(){return new ec},makeRenderPath:function(){return new Ea},makeRenderImage:function(){let e=Wa;return new ca({pa:()=>{e.total++},V:()=>{e.loaded++;if(e.loaded===e.total){const h=e.ready;h&&(h(),e.ready=null)}}})}};let gc=k.load,Wa=null;k.load=function(e,h,t=!0,v=null,x=!1,B=0){const D=new k.FallbackFileAssetLoader;void 0!==h&&D.addLoader(h);t&&(h=new k.CDNFileAssetLoader(v),
D.addLoader(h));return(new Promise(function(A){let w=null;Wa={total:0,loaded:0,ready:function(){A(w)}};w=gc(e,D,v??null,!!x,B>>>0);const I=k.riveScripting;I&&I.prepare();0==Wa.total&&A(w)})).then(k.startFileScripts)};const hc=k.Artboard.prototype.draw;k.Artboard.prototype.draw=function(e){hc.call(this,e._deferredRecorder||e)};let ic=k.RendererWrapper.prototype.align;k.RendererWrapper.prototype.align=function(e,h,t,v,x=1){ic.call(this,e,h,t,v,x)};n=new da;k.requestAnimationFrame=n.requestAnimationFrame.bind(n);
k.cancelAnimationFrame=n.cancelAnimationFrame.bind(n);k.enableFPSCounter=n.Kb.bind(n);k.disableFPSCounter=n.Hb;f=ha(l);n.cb=f;k.resolveAnimationFrame=f;k.cleanup=function(){K.i&&(K.i["delete"](),K.i=null)}};ba&&(_scriptName=self.location.href);var Aa="",Ba,Ca;
if(aa||ba){try{Aa=(new URL(".",_scriptName)).href}catch{}ba&&(Ca=b=>{var a=new XMLHttpRequest;a.open("GET",b,!1);a.responseType="arraybuffer";a.send(null);return new Uint8Array(a.response)});Ba=async b=>{if(Da(b))return new Promise((c,d)=>{var g=new XMLHttpRequest;g.open("GET",b,!0);g.responseType="arraybuffer";g.onload=()=>{200==g.status||0==g.status&&g.response?c(g.response):d(g.status)};g.onerror=d;g.send(null)});var a=await fetch(b,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw Error(a.status+
" : "+a.url);}}var Ga=console.log.bind(console),Ha=console.error.bind(console),Ia,Ja=!1,Da=b=>b.startsWith("file://"),Ka,La,Ma,N,Na,Oa,Pa,O,Qa,Ra,Sa=!1;function Ta(){var b=Ua.buffer;k.HEAP8=Ma=new Int8Array(b);Na=new Int16Array(b);k.HEAPU8=N=new Uint8Array(b);k.HEAPU16=Oa=new Uint16Array(b);k.HEAP32=Pa=new Int32Array(b);k.HEAPU32=O=new Uint32Array(b);k.HEAPF32=Qa=new Float32Array(b);Ra=new Float64Array(b)}
function Xa(b){k.onAbort?.(b);b="Aborted("+b+")";Ha(b);Ja=!0;b=new WebAssembly.RuntimeError(b+". Build with -sASSERTIONS for more info.");La?.(b);throw b;}var Ya;async function Za(b){if(!Ia)try{var a=await Ba(b);return new Uint8Array(a)}catch{}if(b==Ya&&Ia)b=new Uint8Array(Ia);else if(Ca)b=Ca(b);else throw"both async and sync fetching of the wasm failed";return b}
async function $a(b,a){try{var c=await Za(b);return await WebAssembly.instantiate(c,a)}catch(d){Ha(`failed to asynchronously prepare wasm: ${d}`),Xa(d)}}async function ab(b){var a=Ya;if(!Ia&&!Da(a))try{var c=fetch(a,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(c,b)}catch(d){Ha(`wasm streaming compile failed: ${d}`),Ha("falling back to ArrayBuffer instantiation")}return $a(a,b)}
var bb,cb,db=b=>{for(;0<b.length;)b.shift()(k)},eb=[],fb=[],gb=()=>{var b=k.preRun.shift();fb.push(b)},hb=(b,a)=>Object.defineProperty(a,"name",{value:b}),ib=[],jb=[0,1,,1,null,1,!0,1,!1,1],P=class extends Error{constructor(b){super(b);this.name="BindingError"}},Q=b=>{if(!b)throw new P(`Cannot use deleted val. handle = ${b}`);return jb[b]},kb=b=>{switch(b){case void 0:return 2;case null:return 4;case !0:return 6;case !1:return 8;default:const a=ib.pop()||jb.length;jb[a]=b;jb[a+1]=1;return a}};
class lb extends Error{}
var U=b=>{for(var a="";;){var c=N[b++];if(!c)return a;a+=String.fromCharCode(c)}},mb={},nb=(b,a)=>{if(void 0===a)throw new P("ptr should not be undefined");for(;b.C;)a=b.ga(a),b=b.C;return a},ob={},rb=b=>{b=pb(b);var a=U(b);qb(b);return a},sb=(b,a)=>{var c=ob[b];if(void 0===c)throw b=`${a} has unknown type ${rb(b)}`,new P(b);return c},wb=()=>{},xb=!1,yb=b=>{if(!globalThis.FinalizationRegistry)return yb=a=>a,b;xb=new FinalizationRegistry(a=>{a=a.g;--a.count.value;0===a.count.value&&(a.D?a.K.P(a.D):
a.o.h.P(a.l))});yb=a=>{var c=a.g;c.D&&xb.register(a,{g:c},a);return a};wb=a=>{xb.unregister(a)};return yb(b)},zb={},Ab=b=>{for(;b.length;){var a=b.pop();b.pop()(a)}};function Bb(b){return this.j(O[b>>2])}
var Cb={},Db={},Eb=class extends Error{constructor(b){super(b);this.name="InternalError"}},W=(b,a,c)=>{function d(f){f=c(f);if(f.length!==b.length)throw new Eb("Mismatched type converter count");for(var m=0;m<b.length;++m)V(b[m],f[m])}b.forEach(f=>Db[f]=a);var g=Array(a.length),l=[],n=0;for(let [f,m]of a.entries())ob.hasOwnProperty(m)?g[f]=ob[m]:(l.push(m),Cb.hasOwnProperty(m)||(Cb[m]=[]),Cb[m].push(()=>{g[f]=ob[m];++n;n===l.length&&d(g)}));0===l.length&&d(g)};
function Fb(b,a,c={}){var d=a.name;if(!b)throw new P(`type "${d}" must have a positive integer typeid pointer`);if(ob.hasOwnProperty(b)){if(c.Sb)return;throw new P(`Cannot register type '${d}' twice`);}ob[b]=a;delete Db[b];Cb.hasOwnProperty(b)&&(a=Cb[b],delete Cb[b],a.forEach(g=>g()))}function V(b,a,c={}){return Fb(b,a,c)}var Gb=b=>{throw new P(b.g.o.h.name+" instance already deleted");},Hb=[];function Ib(){}
var Jb={},Kb=(b,a,c)=>{if(void 0===b[a].A){var d=b[a];b[a]=function(...g){if(!b[a].A.hasOwnProperty(g.length))throw new P(`Function '${c}' called with an invalid number of arguments (${g.length}) - expects one of (${b[a].A})!`);return b[a].A[g.length].apply(this,g)};b[a].A=[];b[a].A[d.R]=d}},Lb=(b,a,c)=>{if(k.hasOwnProperty(b)){if(void 0===c||void 0!==k[b].A&&void 0!==k[b].A[c])throw new P(`Cannot register public name '${b}' twice`);Kb(k,b,b);if(k[b].A.hasOwnProperty(c))throw new P(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`);
k[b].A[c]=a}else k[b]=a,k[b].R=c},Mb=b=>{b=b.replace(/[^a-zA-Z0-9_]/g,"$");var a=b.charCodeAt(0);return 48<=a&&57>=a?`_${b}`:b};function Nb(b,a,c,d,g,l,n,f){this.name=b;this.constructor=a;this.O=c;this.P=d;this.C=g;this.Nb=l;this.ga=n;this.Ib=f;this.eb=[]}
var Ob=(b,a,c)=>{for(;a!==c;){if(!a.ga)throw new P(`Expected null or instance of ${c.name}, got an instance of ${a.name}`);b=a.ga(b);a=a.C}return b},Pb=b=>{if(null===b)return"null";var a=typeof b;return"object"===a||"array"===a||"function"===a?b.toString():""+b};
function Qb(b,a){if(null===a){if(this.Fa)throw new P(`null is not a valid ${this.name}`);return 0}if(!a.g)throw new P(`Cannot pass "${Pb(a)}" as a ${this.name}`);if(!a.g.l)throw new P(`Cannot pass deleted object as a pointer of type ${this.name}`);return Ob(a.g.l,a.g.o.h,this.h)}
function Rb(b,a){if(null===a){if(this.Fa)throw new P(`null is not a valid ${this.name}`);if(this.na){var c=this.Ja();null!==b&&b.push(this.P,c);return c}return 0}if(!a||!a.g)throw new P(`Cannot pass "${Pb(a)}" as a ${this.name}`);if(!a.g.l)throw new P(`Cannot pass deleted object as a pointer of type ${this.name}`);if(!this.ma&&a.g.o.ma)throw new P(`Cannot convert argument of type ${a.g.K?a.g.K.name:a.g.o.name} to parameter type ${this.name}`);c=Ob(a.g.l,a.g.o.h,this.h);if(this.na){if(void 0===a.g.D)throw new P("Passing raw pointer to smart pointer is illegal");
switch(this.bc){case 0:if(a.g.K===this)c=a.g.D;else throw new P(`Cannot convert argument of type ${a.g.K?a.g.K.name:a.g.o.name} to parameter type ${this.name}`);break;case 1:c=a.g.D;break;case 2:if(a.g.K===this)c=a.g.D;else{var d=a.clone();c=this.Xb(c,kb(()=>d["delete"]()));null!==b&&b.push(this.P,c)}break;default:throw new P("Unsupported sharing policy");}}return c}
function Sb(b,a){if(null===a){if(this.Fa)throw new P(`null is not a valid ${this.name}`);return 0}if(!a.g)throw new P(`Cannot pass "${Pb(a)}" as a ${this.name}`);if(!a.g.l)throw new P(`Cannot pass deleted object as a pointer of type ${this.name}`);if(a.g.o.ma)throw new P(`Cannot convert argument of type ${a.g.o.name} to parameter type ${this.name}`);return Ob(a.g.l,a.g.o.h,this.h)}
var Tb=(b,a,c)=>{if(a===c)return b;if(void 0===c.C)return null;b=Tb(b,a,c.C);return null===b?null:c.Ib(b)},Ub=(b,a)=>{a=nb(b,a);return mb[a]},Vb=(b,a)=>{if(!a.o||!a.l)throw new Eb("makeClassHandle requires ptr and ptrType");if(!!a.K!==!!a.D)throw new Eb("Both smartPtrType and smartPtr must be specified");a.count={value:1};return yb(Object.create(b,{g:{value:a,writable:!0}}))};
function Wb(b,a,c,d,g,l,n,f,m,q,z){this.name=b;this.h=a;this.Fa=c;this.ma=d;this.na=g;this.Wb=l;this.bc=n;this.fb=f;this.Ja=m;this.Xb=q;this.P=z;g||void 0!==a.C?this.B=Rb:(this.B=d?Qb:Sb,this.H=null)}
var Xb=(b,a,c)=>{if(!k.hasOwnProperty(b))throw new Eb("Replacing nonexistent public symbol");void 0!==k[b].A&&void 0!==c?k[b].A[c]=a:(k[b]=a,k[b].R=c)},Yb={},$b=(b,a,c=[])=>{b.includes("j")?(b=b.replace(/p/g,"i"),a=(0,Yb[b])(a,...c)):a=Zb.get(a)(...c);return a},ac=(b,a)=>(...c)=>$b(b,a,c),X=(b,a)=>{b=U(b);var c=b.includes("j")?ac(b,a):Zb.get(a);if("function"!=typeof c)throw new P(`unknown function pointer with signature ${b}: ${a}`);return c};class bc extends Error{}
var jc=(b,a)=>{function c(l){g[l]||ob[l]||(Db[l]?Db[l].forEach(c):(d.push(l),g[l]=!0))}var d=[],g={};a.forEach(c);throw new bc(`${b}: `+d.map(rb).join([", "]));};function kc(b){for(var a=1;a<b.length;++a)if(null!==b[a]&&void 0===b[a].H)return!0;return!1}
function lc(b,a,c,d,g){var l=a.length;if(2>l)throw new P("argTypes array size mismatch! Must at least get return value and 'this' types!");var n=null!==a[1]&&null!==c,f=kc(a),m=!a[0].Tb,q=l-2,z=Array(q),r=[],u=[];return hb(b,function(...p){u.length=0;r.length=n?2:1;r[0]=g;if(n){var y=a[1].B(u,this);r[1]=y}for(var C=0;C<q;++C)z[C]=a[C+2].B(u,p[C]),r.push(z[C]);p=d(...r);if(f)Ab(u);else for(C=n?1:2;C<a.length;C++){var G=1===C?y:z[C-2];null!==a[C].H&&a[C].H(G)}y=m?a[0].j(p):void 0;return y})}
var mc=(b,a)=>{for(var c=[],d=0;d<b;d++)c.push(O[a+4*d>>2]);return c},nc=b=>{b=b.trim();const a=b.indexOf("(");return-1===a?b:b.slice(0,a)},oc=(b,a,c)=>{if(!(b instanceof Object))throw new P(`${c} with invalid "this": ${b}`);if(!(b instanceof a.h.constructor))throw new P(`${c} incompatible with "this" of type ${b.constructor.name}`);if(!b.g.l)throw new P(`cannot call emscripten binding method ${c} on deleted object`);return Ob(b.g.l,b.g.o.h,a.h)},pc=b=>{9<b&&0===--jb[b+1]&&(jb[b]=void 0,ib.push(b))},
qc={name:"emscripten::val",j:b=>{var a=Q(b);pc(b);return a},B:(b,a)=>kb(a),J:Bb,H:null},rc=(b,a,c)=>{switch(a){case 1:return c?function(d){return this.j(Ma[d])}:function(d){return this.j(N[d])};case 2:return c?function(d){return this.j(Na[d>>1])}:function(d){return this.j(Oa[d>>1])};case 4:return c?function(d){return this.j(Pa[d>>2])}:function(d){return this.j(O[d>>2])};default:throw new TypeError(`invalid integer width (${a}): ${b}`);}},sc=(b,a)=>{switch(a){case 4:return function(c){return this.j(Qa[c>>
2])};case 8:return function(c){return this.j(Ra[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${b}`);}},tc=(b,a,c)=>{switch(a){case 1:return c?d=>Ma[d]:d=>N[d];case 2:return c?d=>Na[d>>1]:d=>Oa[d>>1];case 4:return c?d=>Pa[d>>2]:d=>O[d>>2];default:throw new TypeError(`invalid integer width (${a}): ${b}`);}},uc=globalThis.TextDecoder&&new TextDecoder,vc=(b,a,c,d)=>{c=a+c;if(d)return c;for(;b[a]&&!(a>=c);)++a;return a},wc=(b,a=0,c,d)=>{c=vc(b,a,c,d);if(16<c-a&&b.buffer&&uc)return uc.decode(b.subarray(a,
c));for(d="";a<c;){var g=b[a++];if(g&128){var l=b[a++]&63;if(192==(g&224))d+=String.fromCharCode((g&31)<<6|l);else{var n=b[a++]&63;g=224==(g&240)?(g&15)<<12|l<<6|n:(g&7)<<18|l<<12|n<<6|b[a++]&63;65536>g?d+=String.fromCharCode(g):(g-=65536,d+=String.fromCharCode(55296|g>>10,56320|g&1023))}}else d+=String.fromCharCode(g)}return d},xc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,yc=(b,a,c)=>{b>>=1;a=vc(Oa,b,a/2,c);if(16<a-b&&xc)return xc.decode(Oa.subarray(b,a));for(c="";b<a;++b)c+=String.fromCharCode(Oa[b]);
return c},zc=(b,a,c)=>{c??=2147483647;if(2>c)return 0;c-=2;var d=a;c=c<2*b.length?c/2:b.length;for(var g=0;g<c;++g)Na[a>>1]=b.charCodeAt(g),a+=2;Na[a>>1]=0;return a-d},Ac=b=>2*b.length,Bc=(b,a,c)=>{var d="";b>>=2;for(var g=0;!(g>=a/4);g++){var l=O[b+g];if(!l&&!c)break;d+=String.fromCodePoint(l)}return d},Cc=(b,a,c)=>{c??=2147483647;if(4>c)return 0;var d=a;c=d+c-4;for(var g=0;g<b.length;++g){var l=b.codePointAt(g);65535<l&&g++;Pa[a>>2]=l;a+=4;if(a+4>c)break}Pa[a>>2]=0;return a-d},Dc=b=>{for(var a=
0,c=0;c<b.length;++c)65535<b.codePointAt(c)&&c++,a+=4;return a},Ec=[],Fc=b=>{var a=Ec.length;Ec.push(b);return a},Gc=(b,a)=>{for(var c=Array(b),d=0;d<b;++d)c[d]=sb(O[a+4*d>>2],`parameter ${d}`);return c},Hc={},Ic=b=>{var a=Hc[b];return void 0===a?U(b):a},Jc=[null,[],[]];
(()=>{let b=Ib.prototype;Object.assign(b,{isAliasOf:function(c){if(!(this instanceof Ib&&c instanceof Ib))return!1;var d=this.g.o.h,g=this.g.l;c.g=c.g;var l=c.g.o.h;for(c=c.g.l;d.C;)g=d.ga(g),d=d.C;for(;l.C;)c=l.ga(c),l=l.C;return d===l&&g===c},clone:function(){this.g.l||Gb(this);if(this.g.ca)return this.g.count.value+=1,this;var c=yb,d=Object,g=d.create,l=Object.getPrototypeOf(this),n=this.g;c=c(g.call(d,l,{g:{value:{count:n.count,fa:n.fa,ca:n.ca,l:n.l,o:n.o,D:n.D,K:n.K}}}));c.g.count.value+=1;c.g.fa=
!1;return c},["delete"](){this.g.l||Gb(this);if(this.g.fa&&!this.g.ca)throw new P("Object already scheduled for deletion");wb(this);var c=this.g;--c.count.value;0===c.count.value&&(c.D?c.K.P(c.D):c.o.h.P(c.l));this.g.ca||(this.g.D=void 0,this.g.l=void 0)},isDeleted:function(){return!this.g.l},deleteLater:function(){this.g.l||Gb(this);if(this.g.fa&&!this.g.ca)throw new P("Object already scheduled for deletion");Hb.push(this);this.g.fa=!0;return this}});const a=Symbol.dispose;a&&(b[a]=b["delete"])})();
Object.assign(Wb.prototype,{Ob(b){this.fb&&(b=this.fb(b));return b},Ua(b){this.P?.(b)},J:Bb,j:function(b){function a(){return this.na?Vb(this.h.O,{o:this.Wb,l:c,K:this,D:b}):Vb(this.h.O,{o:this,l:b})}var c=this.Ob(b);if(!c)return this.Ua(b),null;var d=Ub(this.h,c);if(void 0!==d){if(0===d.g.count.value)return d.g.l=c,d.g.D=b,d.clone();d=d.clone();this.Ua(b);return d}d=this.h.Nb(c);d=Jb[d];if(!d)return a.call(this);d=this.ma?d.Db:d.pointerType;var g=Tb(c,this.h,d.h);return null===g?a.call(this):this.na?
Vb(d.h.O,{o:d,l:g,K:this,D:b}):Vb(d.h.O,{o:d,l:g})}});k.print&&(Ga=k.print);k.printErr&&(Ha=k.printErr);k.wasmBinary&&(Ia=k.wasmBinary);if(k.preInit)for("function"==typeof k.preInit&&(k.preInit=[k.preInit]);0<k.preInit.length;)k.preInit.shift()();
var qb,Kc,pb,Ua,Zb,Lc={_abort_js:()=>Xa(""),_embind_create_inheriting_constructor:(b,a,c)=>{b=U(b);a=sb(a,"wrapper");c=Q(c);var d=a.h,g=d.O,l=d.C.O,n=d.C.constructor;b=hb(b,function(...f){for(var m of d.C.eb)if(this[m]===l[m])throw new lb(`Pure virtual function ${m} must be implemented in JavaScript`);Object.defineProperty(this,"__parent",{value:g});this.__construct(...f)});g.__construct=function(...f){if(this===g)throw new P("Pass correct 'this' to __construct");f=n.implement(this,...f);wb(f);var m=
f.g;f.notifyOnDestruction();m.ca=!0;Object.defineProperties(this,{g:{value:m}});yb(this);f=m.l;f=nb(d,f);if(mb.hasOwnProperty(f))throw new P(`Tried to register registered instance: ${f}`);mb[f]=this};g.__destruct=function(){if(this===g)throw new P("Pass correct 'this' to __destruct");wb(this);var f=this.g.l;f=nb(d,f);if(mb.hasOwnProperty(f))delete mb[f];else throw new P(`Tried to unregister unregistered instance: ${f}`);};b.prototype=Object.create(g);Object.assign(b.prototype,c);return kb(b)},_embind_finalize_value_object:b=>
{var a=zb[b];delete zb[b];var c=a.Ja,d=a.P,g=a.Xa,l=g.map(n=>n.Rb).concat(g.map(n=>n.$b));W([b],l,n=>{var f={},m,q;for([m,q]of g.entries()){const z=n[m],r=q.Pb,u=q.Qb,p=n[m+g.length],y=q.Zb,C=q.ac;f[q.Lb]={read:G=>z.j(r(u,G)),write:(G,E)=>{var J=[];y(C,G,p.B(J,E));Ab(J)},optional:z.optional}}return[{name:a.name,j:z=>{var r={},u;for(u in f)r[u]=f[u].read(z);d(z);return r},B:(z,r)=>{for(var u in f)if(!(u in r||f[u].optional))throw new TypeError(`Missing field: "${u}"`);var p=c();for(u in f)f[u].write(p,
r[u]);null!==z&&z.push(d,p);return p},J:Bb,H:d}]})},_embind_register_bigint:()=>{},_embind_register_bool:(b,a,c,d)=>{a=U(a);V(b,{name:a,j:function(g){return!!g},B:function(g,l){return l?c:d},J:function(g){return this.j(N[g])},H:null})},_embind_register_class:(b,a,c,d,g,l,n,f,m,q,z,r,u)=>{z=U(z);l=X(g,l);f&&=X(n,f);q&&=X(m,q);u=X(r,u);var p=Mb(z);Lb(p,function(){jc(`Cannot construct ${z} due to unbound types`,[d])});W([b,a,c],d?[d]:[],y=>{y=y[0];if(d){var C=y.h;var G=C.O}else G=Ib.prototype;y=hb(z,
function(...R){if(Object.getPrototypeOf(this)!==E)throw new P(`Use 'new' to construct ${z}`);if(void 0===J.U)throw new P(`${z} has no accessible constructor`);var K=J.U[R.length];if(void 0===K)throw new P(`Tried to invoke ctor of ${z} with invalid number of parameters (${R.length}) - expected (${Object.keys(J.U).toString()}) parameters instead!`);return K.apply(this,R)});var E=Object.create(G,{constructor:{value:y}});y.prototype=E;var J=new Nb(z,y,E,u,C,l,f,q);if(J.C){var M;(M=J.C).ha??(M.ha=[]);
J.C.ha.push(J)}C=new Wb(z,J,!0,!1,!1);M=new Wb(z+"*",J,!1,!1,!1);G=new Wb(z+" const*",J,!1,!0,!1);Jb[b]={pointerType:M,Db:G};Xb(p,y);return[C,M,G]})},_embind_register_class_class_function:(b,a,c,d,g,l,n)=>{var f=mc(c,d);a=U(a);a=nc(a);l=X(g,l);W([],[b],m=>{function q(){jc(`Cannot call ${z} due to unbound types`,f)}m=m[0];var z=`${m.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var r=m.h.constructor;void 0===r[a]?(q.R=c-1,r[a]=q):(Kb(r,a,z),r[a].A[c-1]=q);W([],f,u=>{u=lc(z,[u[0],null].concat(u.slice(1)),
null,l,n);void 0===r[a].A?(u.R=c-1,r[a]=u):r[a].A[c-1]=u;if(m.h.ha)for(const p of m.h.ha)p.constructor.hasOwnProperty(a)||(p.constructor[a]=u);return[]});return[]})},_embind_register_class_class_property:(b,a,c,d,g,l,n,f)=>{a=U(a);l=X(g,l);W([],[b],m=>{m=m[0];var q=`${m.name}.${a}`,z={get(){jc(`Cannot access ${q} due to unbound types`,[c])},enumerable:!0,configurable:!0};z.set=f?()=>{jc(`Cannot access ${q} due to unbound types`,[c])}:()=>{throw new P(`${q} is a read-only property`);};Object.defineProperty(m.h.constructor,
a,z);W([],[c],r=>{r=r[0];var u={get(){return r.j(l(d))},enumerable:!0};f&&(f=X(n,f),u.set=p=>{var y=[];f(d,r.B(y,p));Ab(y)});Object.defineProperty(m.h.constructor,a,u);return[]});return[]})},_embind_register_class_constructor:(b,a,c,d,g,l)=>{var n=mc(a,c);g=X(d,g);W([],[b],f=>{f=f[0];var m=`constructor ${f.name}`;void 0===f.h.U&&(f.h.U=[]);if(void 0!==f.h.U[a-1])throw new P(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${f.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
f.h.U[a-1]=()=>{jc(`Cannot construct ${f.name} due to unbound types`,n)};W([],n,q=>{q.splice(1,0,null);f.h.U[a-1]=lc(m,q,null,g,l);return[]});return[]})},_embind_register_class_function:(b,a,c,d,g,l,n,f)=>{var m=mc(c,d);a=U(a);a=nc(a);l=X(g,l);W([],[b],q=>{function z(){jc(`Cannot call ${r} due to unbound types`,m)}q=q[0];var r=`${q.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]);f&&q.h.eb.push(a);var u=q.h.O,p=u[a];void 0===p||void 0===p.A&&p.className!==q.name&&p.R===c-2?(z.R=c-2,z.className=
q.name,u[a]=z):(Kb(u,a,r),u[a].A[c-2]=z);W([],m,y=>{y=lc(r,y,q,l,n);void 0===u[a].A?(y.R=c-2,u[a]=y):u[a].A[c-2]=y;return[]});return[]})},_embind_register_class_property:(b,a,c,d,g,l,n,f,m,q)=>{a=U(a);g=X(d,g);W([],[b],z=>{z=z[0];var r=`${z.name}.${a}`,u={get(){jc(`Cannot access ${r} due to unbound types`,[c,n])},enumerable:!0,configurable:!0};u.set=m?()=>jc(`Cannot access ${r} due to unbound types`,[c,n]):()=>{throw new P(r+" is a read-only property");};Object.defineProperty(z.h.O,a,u);W([],m?[c,
n]:[c],p=>{var y=p[0],C={get(){var E=oc(this,z,r+" getter");return y.j(g(l,E))},enumerable:!0};if(m){m=X(f,m);var G=p[1];C.set=function(E){var J=oc(this,z,r+" setter"),M=[];m(q,J,G.B(M,E));Ab(M)}}Object.defineProperty(z.h.O,a,C);return[]});return[]})},_embind_register_emval:b=>V(b,qc),_embind_register_enum:(b,a,c,d,g)=>{a=U(a);g=0===g?"object":1===g?"number":"string";switch(g){case "object":function n(){}n.values={};V(b,{name:a,constructor:n,valueType:g,j:function(f){return this.constructor.values[f]},
B:(f,m)=>m.value,J:rc(a,c,d),H:null});Lb(a,n);break;case "number":var l={};V(b,{name:a,Ga:l,valueType:g,j:f=>f,B:(f,m)=>m,J:rc(a,c,d),H:null});Lb(a,l);delete k[a].R;break;case "string":l={},V(b,{name:a,mb:{},gb:{},Ga:l,valueType:g,j:function(f){return this.gb[f]},B:function(f,m){return this.mb[m]},J:rc(a,c,d),H:null}),Lb(a,l),delete k[a].R}},_embind_register_enum_value:(b,a,c)=>{var d=sb(b,"enum");a=U(a);switch(d.valueType){case "object":b=d.constructor;d=Object.create(d.constructor.prototype,{value:{value:c},
constructor:{value:hb(`${d.name}_${a}`,function(){})}});b.values[c]=d;b[a]=d;break;case "number":d.Ga[a]=c;break;case "string":d.mb[a]=c,d.gb[c]=a,d.Ga[a]=a}},_embind_register_float:(b,a,c)=>{a=U(a);V(b,{name:a,j:d=>d,B:(d,g)=>g,J:sc(a,c),H:null})},_embind_register_function:(b,a,c,d,g,l)=>{var n=mc(a,c);b=U(b);b=nc(b);g=X(d,g);Lb(b,function(){jc(`Cannot call ${b} due to unbound types`,n)},a-1);W([],n,f=>{Xb(b,lc(b,[f[0],null].concat(f.slice(1)),null,g,l),a-1);return[]})},_embind_register_integer:(b,
a,c,d,g)=>{a=U(a);let l=f=>f;if(0===d){var n=32-8*c;l=f=>f<<n>>>n;g=l(g)}V(b,{name:a,j:l,B:(f,m)=>m,J:tc(a,c,0!==d),H:null})},_embind_register_memory_view:(b,a,c)=>{function d(l){return new g(Ma.buffer,O[l+4>>2],O[l>>2])}var g=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array][a];c=U(c);V(b,{name:c,j:d,J:d},{Sb:!0})},_embind_register_std_string:(b,a)=>{a=U(a);V(b,{name:a,j(c){var d=(d=c+4)?wc(N,d,O[c>>2],!0):"";qb(c);return d},B(c,d){d instanceof ArrayBuffer&&
(d=new Uint8Array(d));var g,l="string"==typeof d;if(!(l||ArrayBuffer.isView(d)&&1==d.BYTES_PER_ELEMENT))throw new P("Cannot pass non-string to std::string");var n;if(l)for(g=n=0;g<d.length;++g){var f=d.charCodeAt(g);127>=f?n++:2047>=f?n+=2:55296<=f&&57343>=f?(n+=4,++g):n+=3}else n=d.length;g=n;n=Kc(4+g+1);f=n+4;O[n>>2]=g;if(l){if(l=f,f=g+1,g=N,0<f){f=l+f-1;for(var m=0;m<d.length;++m){var q=d.codePointAt(m);if(127>=q){if(l>=f)break;g[l++]=q}else if(2047>=q){if(l+1>=f)break;g[l++]=192|q>>6;g[l++]=128|
q&63}else if(65535>=q){if(l+2>=f)break;g[l++]=224|q>>12;g[l++]=128|q>>6&63;g[l++]=128|q&63}else{if(l+3>=f)break;g[l++]=240|q>>18;g[l++]=128|q>>12&63;g[l++]=128|q>>6&63;g[l++]=128|q&63;m++}}g[l]=0}}else N.set(d,f);null!==c&&c.push(qb,n);return n},J:Bb,H(c){qb(c)}})},_embind_register_std_wstring:(b,a,c)=>{c=U(c);if(2===a){var d=yc;var g=zc;var l=Ac}else d=Bc,g=Cc,l=Dc;V(b,{name:c,j:n=>{var f=d(n+4,O[n>>2]*a,!0);qb(n);return f},B:(n,f)=>{if("string"!=typeof f)throw new P(`Cannot pass non-string to C++ string type ${c}`);
var m=l(f),q=Kc(4+m+a);O[q>>2]=m/a;g(f,q+4,m+a);null!==n&&n.push(qb,q);return q},J:Bb,H(n){qb(n)}})},_embind_register_value_object:(b,a,c,d,g,l)=>{zb[b]={name:U(a),Ja:X(c,d),P:X(g,l),Xa:[]}},_embind_register_value_object_field:(b,a,c,d,g,l,n,f,m,q)=>{zb[b].Xa.push({Lb:U(a),Rb:c,Pb:X(d,g),Qb:l,$b:n,Zb:X(f,m),ac:q})},_embind_register_void:(b,a)=>{a=U(a);V(b,{Tb:!0,name:a,j:()=>{},B:()=>{}})},_emval_create_invoker:(b,a,c)=>{var [d,...g]=Gc(b,a),l=d.B.bind(d),n=g.map(m=>m.J.bind(m));b--;var f=Array(b);
a=`methodCaller<(${g.map(m=>m.name)}) => ${d.name}>`;return Fc(hb(a,(m,q,z,r)=>{for(var u=0,p=0;p<b;++p)f[p]=n[p](r+u),u+=8;switch(c){case 0:var y=Q(m).apply(null,f);break;case 2:y=Reflect.construct(Q(m),f);break;case 3:y=f[0];break;case 1:y=Q(m)[Ic(q)](...f)}m=[];y=l(m,y);m.length&&(O[z>>2]=kb(m));return y}))},_emval_decref:pc,_emval_get_module_property:b=>{b=Ic(b);return kb(k[b])},_emval_get_property:(b,a)=>{b=Q(b);a=Q(a);return kb(b[a])},_emval_incref:b=>{9<b&&(jb[b+1]+=1)},_emval_invoke:(b,a,
c,d,g)=>Ec[b](a,c,d,g),_emval_new_array:()=>kb([]),_emval_new_cstring:b=>kb(Ic(b)),_emval_new_object:()=>kb({}),_emval_run_destructors:b=>{var a=Q(b);Ab(a);pc(b)},_emval_set_property:(b,a,c)=>{b=Q(b);a=Q(a);c=Q(c);b[a]=c},clock_time_get:function(b,a,c,d){if(!(0<=b&&3>=b))return 28;b=Math.round(1E6*(0===b?Date.now():performance.now()));cb=[b>>>0,(bb=b,1<=+Math.abs(bb)?0<bb?+Math.floor(bb/4294967296)>>>0:~~+Math.ceil((bb-+(~~bb>>>0))/4294967296)>>>0:0)];Pa[d>>2]=cb[0];Pa[d+4>>2]=cb[1];return 0},emscripten_resize_heap:b=>
{var a=N.length;b>>>=0;if(2147483648<b)return!1;for(var c=1;4>=c;c*=2){var d=a*(1+.2/c);d=Math.min(d,b+100663296);a:{d=(Math.min(2147483648,65536*Math.ceil(Math.max(b,d)/65536))-Ua.buffer.byteLength+65535)/65536|0;try{Ua.grow(d);Ta();var g=1;break a}catch(l){}g=void 0}if(g)return!0}return!1},fd_close:()=>52,fd_seek:function(){return 70},fd_write:(b,a,c,d)=>{for(var g=0,l=0;l<c;l++){var n=O[a>>2],f=O[a+4>>2];a+=8;for(var m=0;m<f;m++){var q=b,z=N[n+m],r=Jc[q];0===z||10===z?((1===q?Ga:Ha)(wc(r)),r.length=
0):r.push(z)}g+=f}O[d>>2]=g;return 0}},Mc;
Mc=await (async function(){function b(c){c=Mc=c.exports;qb=c.free;Kc=c.malloc;pb=c.__getTypeName;Yb.vij=c.dynCall_vij;Yb.iij=c.dynCall_iij;Yb.ji=c.dynCall_ji;Yb.jiji=c.dynCall_jiji;Ua=c.memory;Zb=c.__indirect_function_table;Ta();return Mc}var a={env:Lc,wasi_snapshot_preview1:Lc};if(k.instantiateWasm)return new Promise(c=>{k.instantiateWasm(a,(d,g)=>{c(b(d,g))})});Ya??=k.locateFile?k.locateFile("canvas_advanced_c2d_only.wasm",Aa):Aa+"canvas_advanced_c2d_only.wasm";return b((await ab(a)).instance)}());
(function(){function b(){k.calledRun=!0;if(!Ja){Sa=!0;Mc.__wasm_call_ctors();Ka?.(k);k.onRuntimeInitialized?.();if(k.postRun)for("function"==typeof k.postRun&&(k.postRun=[k.postRun]);k.postRun.length;){var a=k.postRun.shift();eb.push(a)}db(eb)}}if(k.preRun)for("function"==typeof k.preRun&&(k.preRun=[k.preRun]);k.preRun.length;)gb();db(fb);k.setStatus?(k.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>k.setStatus(""),1);b()},1)):b()})();Sa?moduleRtn=k:moduleRtn=new Promise((b,a)=>{Ka=b;La=a});
;return moduleRtn}})();
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Rive);


/***/ }),
/* 7 */
/***/ (() => {

/* (ignored) */

/***/ }),
/* 8 */
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"name":"@rive-app/canvas-lite","version":"2.61.0","description":"Rive web runtime, lite version, canvas renderer. Rive is an agent-native 2D and 3D engine for games, apps, and interactive UI.","main":"rive.js","homepage":"https://rive.app","repository":{"type":"git","url":"https://github.com/rive-app/rive-wasm/tree/master/js"},"keywords":["rive","animation","interactive","ui","game-engine","graphics"],"author":"Rive","contributors":["Luigi Rosso <luigi@rive.app> (https://rive.app)","Maxwell Talbot <max@rive.app> (https://rive.app)","Arthur Vivian <arthur@rive.app> (https://rive.app)","Umberto Sonnino <umberto@rive.app> (https://rive.app)","Matthew Sullivan <matt.j.sullivan@gmail.com> (mailto:matt.j.sullivan@gmail.com)"],"license":"MIT","files":["rive.js","rive.js.map","rive.wasm","rive_fallback.wasm","rive.d.ts","rive_advanced.mjs.d.ts","runtimeLoader.d.ts","xr.d.ts","utils","semantics"],"typings":"rive.d.ts","dependencies":{},"browser":{"fs":false,"path":false}}');

/***/ }),
/* 9 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* reexport safe */ _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__.AccessibilityOverlay),
/* harmony export */   CHECK_STATE_MASK: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticMode),
/* harmony export */   SemanticRole: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole),
/* harmony export */   SemanticState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState),
/* harmony export */   SemanticTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait),
/* harmony export */   SemanticTreeModel: () => (/* reexport safe */ _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__.SemanticTreeModel),
/* harmony export */   checkStateOf: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf),
/* harmony export */   hasState: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasState),
/* harmony export */   hasTrait: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.hasTrait),
/* harmony export */   roleName: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.roleName),
/* harmony export */   stateNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.stateNames),
/* harmony export */   traitNames: () => (/* reexport safe */ _types__WEBPACK_IMPORTED_MODULE_2__.traitNames)
/* harmony export */ });
/* harmony import */ var _semanticTreeModel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(10);
/* harmony import */ var _accessibilityOverlay__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(12);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(11);





/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SemanticTreeModel: () => (/* binding */ SemanticTreeModel)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(11);

/**
 * Maintains an in-memory semantic tree built from incremental
 * {@link SemanticsDiff} updates received each frame from the WASM runtime.
 *
 * Processing order within {@link applyDiff} follows the contract defined in
 * `semantic_snapshot.hpp`: removed → added → moved → childrenUpdated →
 * updatedSemantic → updatedGeometry.
 */
class SemanticTreeModel {
    constructor() {
        this._nodesById = new Map();
        this._roots = [];
        this._semanticVersion = 0;
        this._geometryVersion = 0;
        this._geometryChangedIds = new Set();
        this._semanticChangedIds = new Set();
        this._debug = false;
    }
    get nodeCount() {
        return this._nodesById.size;
    }
    /** Bumped when semantic content or tree structure changes. */
    get semanticVersion() {
        return this._semanticVersion;
    }
    /** Bumped when node bounds change without a semantic/structural change. */
    get geometryVersion() {
        return this._geometryVersion;
    }
    /** Node IDs whose bounds changed in the most recent {@link applyDiff}. */
    get geometryChangedIds() {
        return this._geometryChangedIds;
    }
    /**
     * Node IDs whose semantic fields (role/label/value/hint/flags/headingLevel)
     * changed in the most recent {@link applyDiff}. Structural changes (moves,
     * child reorders, removals) bump {@link semanticVersion} but don't mark
     * nodes here — element attributes don't depend on tree position.
     */
    get semanticChangedIds() {
        return this._semanticChangedIds;
    }
    /** Root node IDs in sibling order. */
    get roots() {
        return this._roots;
    }
    /** Look up a node by its ID, or undefined if not in the tree. */
    nodeById(id) {
        return this._nodesById.get(id);
    }
    /** The node with SemanticState.Focused, or undefined. */
    focusedNode() {
        // Manual iteration: runs every frame and must stop at the first hit (the
        // TS target forbids for-of over Map iterators).
        const it = this._nodesById.values();
        for (let r = it.next(); !r.done; r = it.next()) {
            if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.hasState)(r.value.stateFlags, _types__WEBPACK_IMPORTED_MODULE_0__.SemanticState.Focused))
                return r.value;
        }
        return;
    }
    /** Current index of a node among its siblings (or roots), or -1 if absent. */
    siblingIndexOf(id) {
        const node = this._nodesById.get(id);
        if (!node)
            return -1;
        if (node.parentId < 0)
            return this._roots.indexOf(id);
        const parent = this._nodesById.get(node.parentId);
        return parent ? parent.children.indexOf(id) : -1;
    }
    /** Detach a node from its current parent (or from roots). */
    detach(id) {
        const node = this._nodesById.get(id);
        if (!node)
            return;
        if (node.parentId < 0) {
            const idx = this._roots.indexOf(id);
            if (idx !== -1)
                this._roots.splice(idx, 1);
        }
        else {
            const parent = this._nodesById.get(node.parentId);
            if (parent) {
                const idx = parent.children.indexOf(id);
                if (idx !== -1)
                    parent.children.splice(idx, 1);
            }
        }
    }
    /** Attach a node under a parent at a given sibling index (or as root). */
    attach(id, parentId, siblingIndex) {
        const node = this._nodesById.get(id);
        if (!node)
            return;
        if (parentId < 0) {
            node.parentId = -1;
            const idx = clamp(siblingIndex, 0, this._roots.length);
            this._roots.splice(idx, 0, id);
        }
        else {
            const parent = this._nodesById.get(parentId);
            if (!parent) {
                node.parentId = -1;
                this._roots.push(id);
            }
            else {
                node.parentId = parentId;
                const idx = clamp(siblingIndex, 0, parent.children.length);
                parent.children.splice(idx, 0, id);
            }
        }
    }
    /** Recursively remove a node and all descendants. */
    removeSubtree(id) {
        const node = this._nodesById.get(id);
        if (!node)
            return;
        // Copy children array — we're mutating during traversal
        const kids = [...node.children];
        for (const child of kids) {
            this.removeSubtree(child);
        }
        this.detach(id);
        this._nodesById.delete(id);
    }
    /**
     * Apply an incremental diff to the tree. Bumps version counters and notifies
     * listeners only when the tree actually changed.
     *
     * No-op diffs (field values identical to current model) do not bump
     * versions — the native side guards against emitting these, but applyDiff
     * defends its subscribers regardless.
     */
    applyDiff(diff) {
        this._geometryChangedIds.clear();
        this._semanticChangedIds.clear();
        let semanticChanged = false;
        let geometryChanged = false;
        const markSemantic = () => {
            semanticChanged = true;
        };
        const markSemanticNode = (id) => {
            semanticChanged = true;
            this._semanticChangedIds.add(id);
        };
        const markGeometry = (id) => {
            geometryChanged = true;
            this._geometryChangedIds.add(id);
        };
        // 1. removed
        for (const id of diff.removed) {
            if (this._nodesById.has(id)) {
                this.removeSubtree(id);
                markSemantic();
            }
        }
        // 2. added
        for (const n of diff.added) {
            const existing = this._nodesById.get(n.id);
            if (existing) {
                if (semanticFieldsDiffer(existing, n)) {
                    applySemantic(existing, n);
                    markSemanticNode(n.id);
                }
                if (geometryFieldsDiffer(existing, n)) {
                    applyGeometry(existing, n);
                    markGeometry(n.id);
                }
            }
            else {
                this._nodesById.set(n.id, nodeFromDiff(n));
                markSemanticNode(n.id);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
        }
        // 3. moved
        // The runtime emits a node as "moved" when its parentId OR siblingIndex
        // changes, so a reorder-only move (same parent, new index) is still a
        // structural/semantic change. Compare the actual position before and after
        // re-attaching so that geometry-only or no-op moves don't bump the semantic
        // version (which would defeat the semantic/geometry version split).
        for (const n of diff.moved) {
            const existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            const parentChanged = existing.parentId !== n.parentId;
            const oldIndex = this.siblingIndexOf(n.id);
            const geomChanged = geometryFieldsDiffer(existing, n);
            if (geomChanged) {
                applyGeometry(existing, n);
                markGeometry(n.id);
            }
            this.detach(n.id);
            this.attach(n.id, n.parentId, n.siblingIndex);
            if (parentChanged || this.siblingIndexOf(n.id) !== oldIndex) {
                markSemantic();
            }
        }
        // 4. childrenUpdated
        for (const update of diff.childrenUpdated) {
            if (update.parentId < 0) {
                const next = update.childIds.filter((id) => this._nodesById.has(id));
                if (!arraysEqual(this._roots, next)) {
                    this._roots.length = 0;
                    this._roots.push(...next);
                    for (const id of this._roots) {
                        const node = this._nodesById.get(id);
                        if (node)
                            node.parentId = -1;
                    }
                    markSemantic();
                }
            }
            else {
                const parent = this._nodesById.get(update.parentId);
                if (!parent)
                    continue;
                const next = update.childIds.filter((id) => this._nodesById.has(id));
                if (!arraysEqual(parent.children, next)) {
                    parent.children.length = 0;
                    parent.children.push(...next);
                    for (const id of parent.children) {
                        const node = this._nodesById.get(id);
                        if (node)
                            node.parentId = update.parentId;
                    }
                    markSemantic();
                }
            }
        }
        // 5. updatedSemantic — semantic fields updated
        for (const n of diff.updatedSemantic) {
            const existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!semanticFieldsDiffer(existing, n))
                continue;
            applySemantic(existing, n);
            markSemanticNode(n.id);
        }
        // 6. updatedGeometry — bounds of a semantic node updated
        for (const n of diff.updatedGeometry) {
            const existing = this._nodesById.get(n.id);
            if (!existing)
                continue;
            if (!geometryFieldsDiffer(existing, n))
                continue;
            applyGeometry(existing, n);
            markGeometry(n.id);
        }
        if (!semanticChanged && !geometryChanged)
            return;
        if (semanticChanged)
            this._semanticVersion++;
        if (geometryChanged)
            this._geometryVersion++;
        if (this._debug) {
            this.logDiff(diff, semanticChanged, geometryChanged);
        }
    }
    /** Enable/disable debug logging of diffs to the console. */
    set debug(enabled) {
        this._debug = enabled;
    }
    logDiff(diff, semanticChanged, geometryChanged) {
        const lines = [
            `[rive:semantics] semantic v${this._semanticVersion}` +
                (geometryChanged ? ` geometry v${this._geometryVersion}` : "") +
                (semanticChanged ? "" : " (geometry-only)"),
        ];
        for (const id of diff.removed) {
            lines.push(`  - removed #${id}`);
        }
        for (const n of diff.added) {
            lines.push(`  + added #${n.id} ${(0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)}` +
                (n.label ? ` "${n.label}"` : "") +
                ` bounds:(${n.minX.toFixed(1)},${n.minY.toFixed(1)})-(${n.maxX.toFixed(1)},${n.maxY.toFixed(1)})` +
                ` states=[${(0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags)}]` +
                ` traits=[${(0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags)}]`);
        }
        for (const n of diff.moved) {
            lines.push(`  ~ moved #${n.id} → parent=${n.parentId} idx=${n.siblingIndex}` +
                ` bounds:(${n.minX.toFixed(1)},${n.minY.toFixed(1)})-(${n.maxX.toFixed(1)},${n.maxY.toFixed(1)})`);
        }
        for (const u of diff.childrenUpdated) {
            lines.push(`  ↕ children of ${u.parentId < 0 ? "root" : "#" + u.parentId}: [${u.childIds.join(", ")}]`);
        }
        for (const n of diff.updatedSemantic) {
            lines.push(`  ✎ semantic #${n.id} ${(0,_types__WEBPACK_IMPORTED_MODULE_0__.roleName)(n.role)}` +
                (n.label ? ` "${n.label}"` : "") +
                ` states=[${(0,_types__WEBPACK_IMPORTED_MODULE_0__.stateNames)(n.stateFlags)}]` +
                ` traits=[${(0,_types__WEBPACK_IMPORTED_MODULE_0__.traitNames)(n.traitFlags)}]`);
        }
        for (const n of diff.updatedGeometry) {
            lines.push(`  ⊞ geometry #${n.id} (${n.minX.toFixed(1)},${n.minY.toFixed(1)})-(${n.maxX.toFixed(1)},${n.maxY.toFixed(1)})`);
        }
        console.log(lines.join("\n"));
    }
    /**
     * Returns every node in depth-first order, paired with its depth level.
     * Useful for debug logging / rendering a flat list.
     */
    flattened() {
        const out = [];
        const walk = (id, depth) => {
            const node = this._nodesById.get(id);
            if (!node)
                return;
            out.push({ depth, node });
            for (const child of node.children) {
                walk(child, depth + 1);
            }
        };
        for (const root of this._roots) {
            walk(root, 0);
        }
        return out;
    }
}
function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
}
function arraysEqual(a, b) {
    if (a.length !== b.length)
        return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i])
            return false;
    }
    return true;
}
function nodeFromDiff(n) {
    return {
        id: n.id,
        parentId: -1,
        role: n.role,
        label: n.label,
        value: n.value,
        hint: n.hint,
        stateFlags: n.stateFlags,
        traitFlags: n.traitFlags,
        headingLevel: n.headingLevel,
        minX: n.minX,
        minY: n.minY,
        maxX: n.maxX,
        maxY: n.maxY,
        children: [],
    };
}
/** Compare role/label/value/hint/stateFlags/traitFlags/headingLevel. */
function semanticFieldsDiffer(a, b) {
    return (a.role !== b.role ||
        a.label !== b.label ||
        a.value !== b.value ||
        a.hint !== b.hint ||
        a.stateFlags !== b.stateFlags ||
        a.traitFlags !== b.traitFlags ||
        a.headingLevel !== b.headingLevel);
}
/** Compare only bounds (minX/minY/maxX/maxY). */
function geometryFieldsDiffer(a, b) {
    return (a.minX !== b.minX ||
        a.minY !== b.minY ||
        a.maxX !== b.maxX ||
        a.maxY !== b.maxY);
}
function applySemantic(target, src) {
    target.role = src.role;
    target.label = src.label;
    target.value = src.value;
    target.hint = src.hint;
    target.stateFlags = src.stateFlags;
    target.traitFlags = src.traitFlags;
    target.headingLevel = src.headingLevel;
}
function applyGeometry(target, src) {
    target.minX = src.minX;
    target.minY = src.minY;
    target.maxX = src.maxX;
    target.maxY = src.maxY;
}


/***/ }),
/* 11 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CHECK_STATE_MASK: () => (/* binding */ CHECK_STATE_MASK),
/* harmony export */   CHECK_STATE_OFFSET: () => (/* binding */ CHECK_STATE_OFFSET),
/* harmony export */   SemanticActionType: () => (/* binding */ SemanticActionType),
/* harmony export */   SemanticCheckState: () => (/* binding */ SemanticCheckState),
/* harmony export */   SemanticMode: () => (/* binding */ SemanticMode),
/* harmony export */   SemanticRole: () => (/* binding */ SemanticRole),
/* harmony export */   SemanticState: () => (/* binding */ SemanticState),
/* harmony export */   SemanticTrait: () => (/* binding */ SemanticTrait),
/* harmony export */   checkStateOf: () => (/* binding */ checkStateOf),
/* harmony export */   hasState: () => (/* binding */ hasState),
/* harmony export */   hasTrait: () => (/* binding */ hasTrait),
/* harmony export */   roleName: () => (/* binding */ roleName),
/* harmony export */   stateNames: () => (/* binding */ stateNames),
/* harmony export */   traitNames: () => (/* binding */ traitNames)
/* harmony export */ });
// ---------------------------------------------------------------------------
// SemanticRole — mirrors rive::SemanticRole
// ---------------------------------------------------------------------------
const SemanticRole = {
    none: 0,
    button: 1,
    link: 2,
    checkbox: 3,
    switchControl: 4,
    slider: 5,
    textField: 6,
    text: 7,
    image: 8,
    group: 9,
    list: 10,
    listItem: 11,
    tab: 12,
    tabList: 13,
    dialog: 14,
    alertDialog: 15,
    radioGroup: 16,
    radioButton: 17,
};
// ---------------------------------------------------------------------------
// SemanticState — mirrors rive::SemanticState bitmask
//
// Bits 0-7 are trait-gated (only meaningful when the corresponding
// SemanticTrait is set). Bits 8-13 are non-trait states.
//
// Check state is the exception: it is a two-bit *field* at bits 2-3 rather
// than a flag, because a checkbox is tri-state. It is not a member of this
// table — read it with checkStateOf().
// ---------------------------------------------------------------------------
const SemanticState = {
    None: 0,
    // Trait-gated
    Expanded: 1 << 0, // requires Expandable
    Selected: 1 << 1, // requires Selectable
    // Bits 2-3 are the check state field, not independent flags -- see SemanticCheckState.
    Toggled: 1 << 4, // requires Toggleable
    Required: 1 << 5, // requires Requirable
    Disabled: 1 << 6, // requires Enablable
    Focused: 1 << 7, // requires Focusable
    // Non-trait
    Hidden: 1 << 8,
    LiveRegion: 1 << 9,
    ReadOnly: 1 << 10,
    Modal: 1 << 11,
    Obscured: 1 << 12,
    Multiline: 1 << 13,
};
function hasState(flags, state) {
    return (flags & state) !== 0;
}
// SemanticCheckState — mirrors rive::SemanticCheckState
//
// The tri-state of a checkable node. Occupies two bits of stateFlags at
// CHECK_STATE_OFFSET, so it is read as a value rather than tested as a flag.
// Only meaningful when the Checkable trait is set.
const SemanticCheckState = {
    Unchecked: 0,
    Checked: 1,
    Mixed: 2,
};
/** Bit offset of the check field within stateFlags. */
const CHECK_STATE_OFFSET = 2;
/** Mask of the check field within stateFlags. */
const CHECK_STATE_MASK = 0b11 << CHECK_STATE_OFFSET;
/**
 * Decodes the check field out of `flags`. The field is two bits. Returns 0, 1, or 2
 * per the mapping in SemanticCheckState.
 */
function checkStateOf(flags) {
    const value = (flags & CHECK_STATE_MASK) >> CHECK_STATE_OFFSET;
    return value >= SemanticCheckState.Mixed
        ? SemanticCheckState.Mixed
        : value;
}
/**
 * Controls when the instance builds semantic trees and accessibility overlays.
 *
 * - `disabled`: no semantics work.
 * - `enabled`: semantics and overlay are active immediately after load.
 */
const SemanticMode = {
    Disabled: "disabled",
    Enabled: "enabled",
};
// ---------------------------------------------------------------------------
// SemanticTrait — mirrors rive::SemanticTrait bitmask
//
// Traits declare what *capabilities* a node has. A state flag is only
// meaningful when its corresponding trait is set.
// ---------------------------------------------------------------------------
const SemanticTrait = {
    None: 0,
    Expandable: 1 << 0,
    Selectable: 1 << 1,
    Checkable: 1 << 2,
    Toggleable: 1 << 3,
    Requirable: 1 << 4,
    Enablable: 1 << 5,
    Focusable: 1 << 6,
};
function hasTrait(flags, trait) {
    return (flags & trait) !== 0;
}
// ---------------------------------------------------------------------------
// SemanticActionType — mirrors rive::SemanticActionType
// ---------------------------------------------------------------------------
const SemanticActionType = {
    tap: 0,
    increase: 1,
    decrease: 2,
};
// ---------------------------------------------------------------------------
// Helpers — readable names for bitmask flags
// ---------------------------------------------------------------------------
const _roleNames = {};
for (const [name, val] of Object.entries(SemanticRole)) {
    _roleNames[val] = name;
}
const _stateEntries = Object.entries(SemanticState).filter(([, v]) => v !== 0);
const _traitEntries = Object.entries(SemanticTrait).filter(([, v]) => v !== 0);
function roleName(role) {
    return _roleNames[role] ?? `unknown(${role})`;
}
function stateNames(flags) {
    if (flags === 0)
        return "none";
    const active = [];
    for (const [name, bit] of _stateEntries) {
        if (flags & bit)
            active.push(name);
    }
    switch (checkStateOf(flags)) {
        case SemanticCheckState.Checked:
            active.push("Checked");
            break;
        case SemanticCheckState.Mixed:
            active.push("Mixed");
            break;
    }
    return active.join(", ") || "none";
}
function traitNames(flags) {
    if (flags === 0)
        return "none";
    const active = [];
    for (const [name, bit] of _traitEntries) {
        if (flags & bit)
            active.push(name);
    }
    return active.join(", ") || "none";
}


/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AccessibilityOverlay: () => (/* binding */ AccessibilityOverlay)
/* harmony export */ });
/* harmony import */ var _claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
/* harmony import */ var _utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(14);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(11);



let warnedUnpositionedWrapper = false;
/**
 * Warns once per page when no positioned element sits at or inside the canvas's
 * nearest scroll container: the overlay then can't scroll with the canvas. Reads only.
 */
function warnIfWrapperUnpositioned(canvas) {
    if (warnedUnpositionedWrapper)
        return;
    // Null when detached (or display:none / fixed); nothing to judge yet.
    const offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return;
    const scrolls = (v) => v === "auto" || v === "scroll" || v === "overlay";
    let scroller = null;
    let el = canvas.parentElement;
    // Bounds pathological nesting.
    const MAX_ANCESTOR_WALK = 32;
    for (let i = 0; el && el !== document.documentElement && i < MAX_ANCESTOR_WALK; i++, el = el.parentElement) {
        const style = getComputedStyle(el);
        if (scrolls(style.overflowX) || scrolls(style.overflowY)) {
            scroller = el;
            break;
        }
    }
    // Only the viewport scrolls: any offsetParent scrolls with the page.
    if (!scroller || scroller.contains(offsetParent))
        return;
    warnedUnpositionedWrapper = true;
    console.warn('[Rive] Semantics: give the element wrapping the <canvas> "position: relative" (or another positioned value) so the semantic overlay scrolls with the canvas. Without it, screen readers may scroll to stale positions when the canvas is inside a scrolling container.');
}
/**
 * Creates and manages an invisible DOM tree overlaying a Rive canvas. This is for
 * screen readers to discover and interact with the Rive content.
 *
 * Each semantic node in the {@link SemanticTreeModel} gets a corresponding
 * DOM element with appropriate ARIA role, states, and action handlers so
 * assistive technologies (i.e. screen readers) can discover
 * and interact with the Rive content.
 *
 * Each node receives a prefixed ID (`id=rive-{instanceId}-sem-{nodeId}`) to avoid host-page ID collisions.
 * The nodeID is Rive's semantic node ID from core runtime.
 * Each node is styled with `pointer-events: none`. Interactive nodes can receive
 * programmatic focus and keydown events without entering the browser Tab order.
 */
class AccessibilityOverlay {
    constructor(options) {
        this.elements = new Map();
        /** Visually-hidden description spans keyed by node ID, referenced by aria-describedby. */
        this.descElements = new Map();
        this.lastSemanticVersion = -1;
        this.lastGeometryVersion = -1;
        /** Text elements whose fit-scale needs recomputing, batched per update (see flushTextGeometry). */
        this.pendingTextGeometry = [];
        /** Last measured box-size|text key per text element, to skip redundant re-measures. */
        this.textGeometryKeys = new WeakMap();
        /** Node data last passed to applyAttributes per element; see {@link setEditingHostNode}. */
        this.appliedNodes = new WeakMap();
        this.lastCanvasPositioning = {
            width: -1, height: -1, offsetTop: -1, offsetLeft: -1,
        };
        /**
         * Set when a ResizeObserver/window-resize signals the canvas geometry may have
         * changed, cleared once the transform is re-synced. Lets {@link needsUpdate}
         * report geometry changes without a per-frame `getBoundingClientRect()` reflow.
         * Starts true so the first update computes the transform.
         */
        this._geometryDirty = true;
        /** True while reconciling the DOM (reserved for future focus-sync guards). */
        this.isUpdating = false;
        /** Node whose element the editing host stands in for, or null. */
        this.editingHostNodeId = null;
        /** Semantic version last folded into the editing host's decoration. */
        this.editingHostSemanticVersion = -1;
        /**
         * Single child div of the overlay container that carries the artboard→CSS
         * transform. All semantic node elements are children of this div and express
         * their positions in raw artboard-space coordinates. The CSS transform on
         * this container maps artboard units to CSS pixels in one GPU pass — no
         * per-node matrix multiplication required.
         */
        this.transformContainer = null;
        this._artboardBounds = { minX: 0, minY: 0, maxX: 0, maxY: 0 };
        this.repositionTimer = null;
        this.canvasResizeObserver = null;
        this.parentResizeObserver = null;
        /**
         * Detects canvas *position* drift. See {@link observePosition}.
         */
        this.positionObserver = null;
        this._onWindowResize = () => this.scheduleReposition();
        this.instanceId = options.instanceId;
        this.fireAction = options.fireAction;
        this.requestFocus = options.requestFocus;
        this.clearFocus = options.clearFocus;
        this.canvas = options.canvas;
        this.semanticsOptions = options.semanticsOptions;
        this.allowFocusInterrupt = options.allowFocusInterrupt ?? false;
        this.isEditingHostFocused = options.isEditingHostFocused ?? (() => false);
        this.container = this.createContainer(options.canvas);
        this.attachPositionObservers();
        warnIfWrapperUnpositioned(options.canvas);
    }
    /**
     * Hide the stood-in node's element (no duplicate textbox for AT); re-derive the previous
     * one's aria-hidden.
     */
    setEditingHostNode(nodeId) {
        if (this.editingHostNodeId === nodeId)
            return;
        const previous = this.editingHostNodeId;
        this.editingHostNodeId = nodeId;
        if (previous !== null) {
            const previousEl = this.elements.get(previous);
            // Re-derive rather than un-hide: the node may have become Hidden mid-session.
            if (previousEl) {
                const previousNode = this.appliedNodes.get(previousEl);
                if (previousNode && this.isAriaHidden(previousNode)) {
                    setAttr(previousEl, "aria-hidden", "true");
                }
                else {
                    removeAttr(previousEl, "aria-hidden");
                }
            }
        }
        if (nodeId !== null) {
            const el = this.elements.get(nodeId);
            if (el)
                setAttr(el, "aria-hidden", "true");
        }
    }
    /**
     * Describe the focused text field on the host and hide its element; no-op unless
     * semantics changed.
     * @param force - apply even if semantics are unchanged (session start).
     */
    syncEditingHost(tree, host, force) {
        if (!force && tree.semanticVersion === this.editingHostSemanticVersion)
            return;
        this.editingHostSemanticVersion = tree.semanticVersion;
        const node = tree.focusedNode();
        if (node === undefined || node.role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            // Nothing to describe; drop the stale description rather than misname the host.
            if (this.editingHostNodeId !== null) {
                host.resetDecoration();
                this.setEditingHostNode(null);
            }
            return;
        }
        // Every key is passed on every call, nulls included, so nothing survives from
        // the previously described field.
        host.setSecure((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured));
        host.decorate({
            "aria-label": node.label || null,
            "aria-readonly": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly) ? "true" : null,
            "aria-multiline": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline) ? "true" : null,
            // Trait-gated to match applyAttributes.
            "aria-required": (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(node.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required)
                ? "true"
                : null,
            // The hint span applyAttributes maintains (update() runs earlier in the frame).
            "aria-describedby": (node.hint && this.descElements.get(node.id)?.id) || null,
        });
        this.setEditingHostNode(node.id);
    }
    /** True while the editing host stands in for a node's element. */
    hasEditingHost() {
        return this.editingHostNodeId !== null;
    }
    /**
     * Undo the stand-in; if the host still has DOM focus, move it to the focused node's
     * element so AT announces it.
     */
    releaseEditingHost(tree, host) {
        host?.resetDecoration();
        this.setEditingHostNode(null);
        this.editingHostSemanticVersion = -1;
        if (!host?.hasDomFocus())
            return;
        const focusedNodeId = tree?.focusedNode()?.id;
        if (focusedNodeId !== undefined)
            this.focusNodeElement(focusedNodeId);
    }
    /** Move DOM focus onto a node's element. No-op for a node with no element. */
    focusNodeElement(nodeId) {
        const el = this.elements.get(nodeId);
        if (!el)
            return;
        this.focusElementInPlace(el);
    }
    // The overlay is positioned outside the canvas's scroll chain, so a plain focus()
    // would scroll the root instead; scroll the canvas into view through its real ancestors.
    focusElementInPlace(el) {
        this.syncContainerBeforeFocus();
        el.focus({ preventScroll: true });
        this.canvas.scrollIntoView?.({
            block: "nearest",
            inline: "nearest",
            behavior: "instant",
        });
        // The scroll moved the canvas; re-align now rather than after the observer throttle.
        this.syncContainerGeometry();
        this.observePosition();
    }
    getSemanticOverlayContainer() {
        return this.container;
    }
    // ---- Container lifecycle ----
    // Keep the a11y tree overlay matched to the canvas's position and size:
    // 1. The canvas resized           — ResizeObserver
    // 2. The canvas's parent resized   — ResizeObserver
    // 3. The window resized            — resize event
    // 4. The canvas moved/drifted      — IntersectionObserver (see observePosition)
    attachPositionObservers() {
        this.canvasResizeObserver = new ResizeObserver(() => this.scheduleReposition());
        this.canvasResizeObserver.observe(this.canvas);
        const parent = this.canvas.parentElement;
        if (parent) {
            this.parentResizeObserver = new ResizeObserver(() => this.scheduleReposition());
            this.parentResizeObserver.observe(parent);
        }
        window.addEventListener("resize", this._onWindowResize);
        this.observePosition();
    }
    /**
     * Arms an IntersectionObserver whose root box is bounded to the canvas, so it
     * fires when the canvas moves relative to the viewport — position drift that
     * no ResizeObserver reports. Lets us re-sync the overlay container on a move
     * instead of recalculating the canvas bounding box every frame.
     */
    observePosition() {
        if (typeof IntersectionObserver === "undefined")
            return;
        this.positionObserver?.disconnect();
        this.positionObserver = null;
        const rect = this.canvas.getBoundingClientRect();
        // Can't frame a zero-area element; it will re-arm on the next reposition.
        if (!rect.width || !rect.height)
            return;
        // Shrink the viewport root box down to exactly the canvas: a negative inset
        // from each viewport edge to the matching canvas edge, in CSS shorthand
        // order (top, right, bottom, left). Rounded so sub-pixel jitter doesn't trip
        // the 1.0 threshold.
        const insetToPx = (v) => `${-Math.round(v)}px`;
        const rootMargin = [
            rect.top, // top:    viewport top → canvas top
            window.innerWidth - rect.right, // right:  viewport right → canvas right
            window.innerHeight - rect.bottom, // bottom: viewport bottom → canvas bottom
            rect.left, // left:   viewport left → canvas left
        ]
            .map(insetToPx)
            .join(" ");
        // The observer emits an initial notification for the current (contained)
        // state; ignore that and only react to a subsequent move.
        let armed = false;
        this.positionObserver = new IntersectionObserver(() => {
            if (!armed) {
                armed = true;
                return;
            }
            this.scheduleReposition();
        }, { threshold: 1.0, rootMargin });
        this.positionObserver.observe(this.canvas);
    }
    scheduleReposition() {
        // A resize/move may have changed canvas size/scale/position; force a
        // transform recompute on the next frame's update.
        this._geometryDirty = true;
        if (this.repositionTimer !== null)
            return;
        this.repositionTimer = setTimeout(() => {
            this.repositionTimer = null;
            this.syncContainerGeometry();
            // Re-arm the position observer at the canvas's new location.
            this.observePosition();
        }, 500); // Throttle to avoid rapid style recalculations
    }
    /** Returns true when the container's size changed (node transforms need recomputing). */
    syncContainerGeometry() {
        const rect = this.canvas.getBoundingClientRect();
        const { top, left } = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas);
        const sizeChanged = rect.width !== this.lastCanvasPositioning.width ||
            rect.height !== this.lastCanvasPositioning.height;
        if (!sizeChanged &&
            top === this.lastCanvasPositioning.offsetTop &&
            left === this.lastCanvasPositioning.offsetLeft)
            return false;
        this.container.style.top = top + "px";
        this.container.style.left = left + "px";
        this.container.style.width = rect.width + "px";
        this.container.style.height = rect.height + "px";
        this.container.tabIndex = -1;
        this.lastCanvasPositioning.width = rect.width;
        this.lastCanvasPositioning.height = rect.height;
        this.lastCanvasPositioning.offsetTop = top;
        this.lastCanvasPositioning.offsetLeft = left;
        return sizeChanged;
    }
    /**
     * Re-align the container right before focusing one of its elements. The position
     * observer re-syncs after scrolling on a throttle; focusing an element while the
     * container is stale would make the browser scroll the page to where it sits.
     */
    syncContainerBeforeFocus() {
        if (this.syncContainerGeometry())
            this._geometryDirty = true;
    }
    createContainer(canvas) {
        const container = document.createElement("div");
        container.id = `rive-a11y-${this.instanceId}`;
        container.setAttribute("role", "region");
        container.setAttribute("aria-label", this.semanticsOptions?.riveCanvasLabel ?? "Rive animation");
        // Size to the canvas's CSS layout box, not the parent container.
        const rect = canvas.getBoundingClientRect();
        const { top, left } = (0,_utils_canvasOffset__WEBPACK_IMPORTED_MODULE_1__.canvasOffset)(this.canvas);
        container.style.cssText = [
            "position:absolute",
            `top:${top}px`,
            `left:${left}px`,
            "line-height:normal",
            "font-size:16px",
            `width:${rect.width}px`,
            `height:${rect.height}px`,
            "overflow:hidden",
            "pointer-events:none",
            // Visually hidden but still in the accessibility tree.
            // `display:none` and `visibility:hidden` would hide from AT.
            "opacity:0",
        ].join(";");
        canvas.insertAdjacentElement("afterend", container);
        return container;
    }
    /**
     * Returns what changed since the last update, or null if nothing changed.
     *
     * Callers use this to avoid recomputing the (relatively expensive)
     * artboard→canvas transform on frames where only node bounds changed in the
     * tree: the transform only needs recomputing when `layoutChanged` is true.
     */
    needsUpdate(tree) {
        const semanticChanged = tree.semanticVersion !== this.lastSemanticVersion;
        const nodeGeometryChanged = tree.geometryVersion !== this.lastGeometryVersion;
        const layoutChanged = this._geometryDirty || !this.transformContainer;
        if (!semanticChanged && !nodeGeometryChanged && !layoutChanged)
            return null;
        return { semanticChanged, nodeGeometryChanged, layoutChanged };
    }
    /**
     * Update the overlay DOM to reflect the current state of the semantic tree.
     * Call once per frame after `applyDiff` when {@link needsUpdate} reports a
     * change, when layout/transform inputs are dirty, or when a fresh
     * `forwardMat` is supplied (even if the tree versions are unchanged).
     *
     * @param tree           The in-memory semantic tree model
     * @param forwardMat     Artboard→canvas-pixel transform from `computeAlignment`,
     *                       or null to reuse the existing CSS transform on the
     *                       transform container
     * @param dpr            Device pixel ratio used for the canvas backing store
     * @param artboardBounds The artboard's own bounding rectangle
     */
    update(tree, forwardMat, dpr, artboardBounds, change) {
        let overlayChange = change ?? this.needsUpdate(tree);
        if (!overlayChange && forwardMat) {
            overlayChange = {
                semanticChanged: false,
                nodeGeometryChanged: false,
                layoutChanged: true,
            };
        }
        if (!overlayChange)
            return;
        this.performUpdate(tree, forwardMat, dpr, artboardBounds, overlayChange);
    }
    performUpdate(tree, forwardMat, dpr, artboardBounds, change) {
        const { semanticChanged, nodeGeometryChanged } = change;
        // Per-node change sets only describe the most recent applyDiff. If more
        // than one semantic version elapsed since our last update (first build,
        // or a diff we never consumed), fall back to re-applying attributes on
        // every node rather than trusting an incomplete set.
        const reapplyAllAttributes = tree.semanticVersion - this.lastSemanticVersion > 1;
        this.lastSemanticVersion = tree.semanticVersion;
        this.lastGeometryVersion = tree.geometryVersion;
        this.isUpdating = true;
        this._artboardBounds = artboardBounds;
        // Container box + artboard transform only run when a fresh forwardMat was
        // supplied (layout/transform dirty). Node-only bounds updates reuse the
        // existing CSS transform and go through updateGeometryForChangedNodes.
        // Skipping syncContainerGeometry here on semantic-only frames avoids a
        // getBoundingClientRect() reflow on every animation frame. The throttled
        // scheduleReposition() path still keeps the container aligned when the page
        // layout shifts.
        if (forwardMat) {
            this.syncContainerGeometry();
            this.syncTransformContainer(forwardMat, dpr, artboardBounds);
            // Transform is now in sync with the latest layout.
            this._geometryDirty = false;
        }
        if (semanticChanged) {
            const rootEl = this.transformContainer ?? this.container;
            const activeIds = new Set();
            this.rebuildChildren(rootEl, tree.roots, tree, 0, // parentLeft in artboard space (transform container origin)
            0, // parentTop  in artboard space
            activeIds, reapplyAllAttributes);
            const staleIds = [];
            this.elements.forEach((_el, id) => {
                if (!activeIds.has(id))
                    staleIds.push(id);
            });
            for (const id of staleIds) {
                const el = this.elements.get(id);
                if (el && el.parentNode)
                    el.parentNode.removeChild(el);
                this.elements.delete(id);
                const desc = this.descElements.get(id);
                if (desc && desc.parentNode)
                    desc.parentNode.removeChild(desc);
                this.descElements.delete(id);
            }
        }
        else if (nodeGeometryChanged) {
            this.updateGeometryForChangedNodes(tree);
        }
        // Text scaling needs layout reads; batch them into one pass after all
        // position/attribute writes so each frame forces at most one reflow.
        this.flushTextGeometry();
        this.isUpdating = false;
    }
    /** Remove the overlay from the DOM entirely. */
    destroy() {
        if (this.repositionTimer !== null) {
            clearTimeout(this.repositionTimer);
            this.repositionTimer = null;
        }
        window.removeEventListener("resize", this._onWindowResize);
        this.canvasResizeObserver?.disconnect();
        this.parentResizeObserver?.disconnect();
        this.positionObserver?.disconnect();
        if (this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        this.elements.clear();
        this.descElements.clear();
        this.pendingTextGeometry.length = 0;
    }
    // ---- Tree → DOM reconciliation ----
    /**
     * Reconcile a parent DOM element's children with an ordered list of
     * semantic node IDs. Creates, updates, and reorders elements as needed.
     *
     * Node positions are expressed in artboard-space coordinates. The CSS
     * transform on the transform container maps artboard units to CSS pixels,
     * so no per-node matrix multiplication is required here.
     *
     * @param parentArtboardLeft  Absolute artboard minX of the parent node (0 for roots)
     * @param parentArtboardTop   Absolute artboard minY of the parent node (0 for roots)
     */
    rebuildChildren(parentEl, childIds, tree, parentArtboardLeft, parentArtboardTop, activeIds, applyAllAttributes) {
        for (let i = 0; i < childIds.length; i++) {
            const nodeId = childIds[i];
            const nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            activeIds.add(nodeId);
            let el = this.elements.get(nodeId);
            const isNew = !el;
            if (!el) {
                el = this.createElement(nodeData);
                this.elements.set(nodeId, el);
            }
            // Attributes are only applied to new elements and nodes whose semantic
            // fields changed in the latest diff. Skipping redundant setAttribute
            // calls eliminates WebKit AX notifications that knock VoiceOver off its
            // current element.
            if (isNew || applyAllAttributes || tree.semanticChangedIds.has(nodeId)) {
                this.applyAttributes(el, nodeData);
            }
            this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
            // Only touch the DOM tree if the element isn't already in the correct
            // position. Moving a focused element can blur it and knock AT off the
            // current node.
            const currentChild = parentEl.children[i];
            if (currentChild !== el) {
                if (currentChild) {
                    parentEl.insertBefore(el, currentChild);
                }
                else {
                    parentEl.appendChild(el);
                }
            }
            // Reflect the runtime Focused state into DOM focus. Runs after insertion
            // so the element is attached, and skips elements that already hold focus.
            // The cheap trait/state flag checks gate the (per-node) DOM queries below,
            // so the activeElement/closest/contains walks only run for a node that is
            // actually focusable + focused — not for every node on every frame.
            if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(nodeData.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) &&
                (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(nodeData.stateFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Focused)) {
                const active = document.activeElement;
                // While focus is inside one of our modal dialogs, don't pull it back
                // out to a background node.
                const focusedModal = active?.closest('[aria-modal="true"]');
                const trappedByModal = !!focusedModal &&
                    this.container.contains(focusedModal) &&
                    !focusedModal.contains(el);
                // Not while the proxy has focus (would steal the caret, drop the keyboard) nor onto
                // its aria-hidden stand-in.
                if (nodeId !== this.editingHostNodeId &&
                    active !== el &&
                    !trappedByModal &&
                    !this.isEditingHostFocused() &&
                    this.canMoveFocus()) {
                    // No scrollIntoView: this runs on semantic diffs and must not drag the page.
                    this.syncContainerBeforeFocus();
                    el.focus({ preventScroll: true });
                }
            }
            // Recurse into children with this node's absolute artboard position.
            if (nodeData.children.length > 0) {
                this.rebuildChildren(el, nodeData.children, tree, nodeData.minX, nodeData.minY, activeIds, applyAllAttributes);
            }
            // Focus a modal/alert dialog when it first appears (after children are
            // built so the focus target can be resolved from the subtree).
            if (isNew)
                this.autoFocusDialogOnAppear(el, nodeData, tree);
        }
    }
    /**
     * Reposition only the subtrees whose bounds changed in the latest diff.
     * Descendants are included because node CSS positions are parent-relative.
     */
    updateGeometryForChangedNodes(tree) {
        for (const nodeId of Array.from(tree.geometryChangedIds)) {
            const nodeData = tree.nodeById(nodeId);
            if (!nodeData)
                continue;
            let parentLeft = 0;
            let parentTop = 0;
            let parentEl = this.transformContainer ?? this.container;
            if (nodeData.parentId >= 0) {
                const parent = tree.nodeById(nodeData.parentId);
                if (parent) {
                    parentLeft = parent.minX;
                    parentTop = parent.minY;
                    parentEl = this.elements.get(nodeData.parentId) ?? parentEl;
                }
            }
            this.updateNodeGeometrySubtree(tree, nodeId, parentLeft, parentTop, parentEl);
        }
    }
    updateNodeGeometrySubtree(tree, nodeId, parentArtboardLeft, parentArtboardTop, _parentEl) {
        const nodeData = tree.nodeById(nodeId);
        if (!nodeData)
            return;
        const el = this.elements.get(nodeId);
        if (!el)
            return;
        this.applyPosition(el, nodeData, parentArtboardLeft, parentArtboardTop);
        for (const childId of nodeData.children) {
            this.updateNodeGeometrySubtree(tree, childId, nodeData.minX, nodeData.minY, el);
        }
    }
    /**
     * Whether the overlay may move focus now. Following focus already inside this
     * instance is always allowed; pulling it in from the host page is gated behind
     * allowFocusInterrupt (from the Rive class).
     */
    canMoveFocus() {
        const active = document.activeElement;
        const focusAlreadyInScope = active === this.canvas || this.container.contains(active);
        return focusAlreadyInScope || this.allowFocusInterrupt;
    }
    /**
     * Move focus into a newly appeared modal/alert dialog so screen readers
     * announce and read its content (web ATs don't auto-enter a freshly mounted
     * dialog). Skips when focus can't move (see canMoveFocus) or a descendant
     * already holds it. The dialog's aria-modal keeps focus trapped inside.
     */
    autoFocusDialogOnAppear(el, node, tree) {
        if (!isModalDialogRole(node.role, node.stateFlags))
            return;
        if (!this.canMoveFocus())
            return;
        // A descendant already holds focus — don't override it.
        const active = document.activeElement;
        if (active && active !== el && el.contains(active))
            return;
        const target = this.routeDefaultFocusTarget(node, tree) ?? el;
        if (!target.hasAttribute("tabindex"))
            target.setAttribute("tabindex", "-1");
        if (document.activeElement !== target)
            target.focus({ preventScroll: true });
    }
    /**
     * Resolve the element assistive technologies (AT) should focus on appearance. Walks the subtree
     * depth-first and returns the first focusable node's host element, else the
     * inner <span> of the first labeled leaf. Container and unlabeled nodes are
     * descended into but never focused. Returns null if nothing qualifies.
     */
    routeDefaultFocusTarget(node, tree) {
        for (const childId of node.children) {
            const child = tree.nodeById(childId);
            if (!child)
                continue;
            const childEl = this.elements.get(childId);
            // Focusable node → its host element (even if it has children).
            if (childEl && isFocusableNode(child))
                return childEl;
            // Container or unlabeled node → descend without focusing it.
            if (child.children.length > 0 || !child.label) {
                const nested = this.routeDefaultFocusTarget(child, tree);
                if (nested)
                    return nested;
                continue;
            }
            // Labeled leaf → its inner label span.
            if (childEl) {
                return childEl.querySelector(":scope > span") ?? childEl;
            }
        }
        return null;
    }
    // ---- Element creation ----
    /** Shared `id` prefix for all semantic node elements of this instance. */
    get nodeIdPrefix() {
        return `rive-${this.instanceId}-sem-`;
    }
    /** Recover the semantic node ID from an overlay element, or null. */
    nodeIdFromElement(el) {
        if (!el.id.startsWith(this.nodeIdPrefix))
            return null;
        const raw = el.id.slice(this.nodeIdPrefix.length);
        // Guard the empty string explicitly: Number("") is 0, not NaN.
        if (!raw)
            return null;
        const id = Number(raw);
        return Number.isNaN(id) ? null : id;
    }
    createElement(node) {
        const tag = tagForRole(node.role);
        const el = document.createElement(tag);
        el.id = `${this.nodeIdPrefix}${node.id}`;
        el.style.cssText = BASE_NODE_STYLE;
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            // The positioned outer div is the AX element
            // VoiceOver uses for its highlight box; an inner <span> carries the text
            // without position:absolute (which would strip the span from VoiceOver's
            // bounds calculation).
            const textSpan = document.createElement("span");
            textSpan.style.cssText = SPAN_EXP;
            el.appendChild(textSpan);
        }
        this.attachActionHandlers(el, node);
        return el;
    }
    // ---- Action handlers ----
    /**
     * Wire arrow-key roving focus for a group member (tab, radio). Arrow keys
     * move focus to the next/previous member (wrapping), optionally Home/End jump
     * to first/last, and the newly focused member receives a tap action.
     */
    attachRovingNav(el, opts) {
        el.addEventListener("keydown", (e) => {
            let target = null;
            if (e.key === "ArrowRight" || e.key === "ArrowDown")
                target = "next";
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
                target = "prev";
            else if (opts.includeHomeEnd && e.key === "Home")
                target = "first";
            else if (opts.includeHomeEnd && e.key === "End")
                target = "last";
            if (!target)
                return;
            (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
            const members = opts.members();
            const idx = members.indexOf(el);
            if (idx < 0)
                return;
            const n = members.length;
            const next = target === "next" ? members[(idx + 1) % n]
                : target === "prev" ? members[(idx - 1 + n) % n]
                    : target === "first" ? members[0]
                        : members[n - 1];
            if (next && next !== el) {
                this.focusElementInPlace(next);
                const nextId = this.nodeIdFromElement(next);
                if (nextId !== null)
                    this.fireAction(nextId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            }
        });
    }
    attachActionHandlers(el, node) {
        const role = node.role;
        const nodeId = node.id;
        if (isClickableRole(role)) {
            el.addEventListener("click", () => {
                this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
            });
            // Links activate on Enter only (Space scrolls the page per browser
            // convention). All other clickable roles accept both Enter and Space.
            const activationKeys = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link ? ["Enter"] : ["Enter", " "];
            el.addEventListener("keydown", (e) => {
                if (activationKeys.includes(e.key)) {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.tap);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            el.addEventListener("keydown", (e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.increase);
                }
                else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    (0,_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_0__.claimKeyEvent)(e);
                    this.fireAction(nodeId, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticActionType.decrease);
                }
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            this.attachRovingNav(el, {
                includeHomeEnd: true,
                members: () => {
                    const parent = el.parentElement;
                    if (!parent)
                        return [];
                    return Array.from(parent.children).filter((c) => c instanceof HTMLElement && c.getAttribute("role") === "tab");
                },
            });
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton) {
            this.attachRovingNav(el, {
                includeHomeEnd: false,
                members: () => {
                    const group = el.closest('[role="radiogroup"]') ?? el.parentElement;
                    if (!group)
                        return [];
                    return Array.from(group.querySelectorAll('[role="radio"]'));
                },
            });
        }
        // Focus handler for nodes with the Focusable trait. When AT focuses an
        // element, notify the C++ runtime so it can update internal focus state
        // (visual focus rings, etc.). Gated on Focusable trait
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable)) {
            el.addEventListener("focus", () => {
                this.requestFocus(nodeId);
            });
        }
    }
    // ---- Attribute application ----
    isAriaHidden(node) {
        const role = node.role;
        const flags = node.stateFlags;
        // Hide from AT when explicitly hidden, or when an image has no accessible
        // name — a nameless role="img" is a WCAG 1.1.1 violation; treat it as
        // decorative instead.
        const isDecorativeImage = role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image && !node.label;
        // The <input> proxy is the accessible element for the node it stands in for.
        const isEditingHostStandIn = node.id === this.editingHostNodeId;
        return ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Hidden) ||
            // Obscured text fields stay reachable (value withheld, like a native password input).
            ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) && role !== _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) ||
            isDecorativeImage ||
            isEditingHostStandIn);
    }
    applyAttributes(el, node) {
        this.appliedNodes.set(el, node);
        const role = node.role;
        const flags = node.stateFlags;
        const traits = node.traitFlags;
        // Role
        const ariaRole = ariaRoleForSemantic(role);
        if (ariaRole) {
            setAttr(el, "role", ariaRole);
        }
        else {
            removeAttr(el, "role");
        }
        // Links: a bare <a> with no href has no link semantics, so set the role
        // explicitly (ariaRoleForSemantic returns null for link → native <a>).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link) {
            setAttr(el, "role", "link");
        }
        // Tabindex — keep the screen-reader overlay out of the browser's sequential
        // Tab order. Interactive/focusable nodes remain programmatically focusable
        // so AT/runtime focus sync can still target them when needed. List items are
        // included because Mobile Safari won't iterate them otherwise.
        if (isInteractiveRole(role) ||
            (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable) ||
            role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem) {
            setAttr(el, "tabindex", "-1");
        }
        else {
            removeAttr(el, "tabindex");
        }
        // Label / value / hint
        if (node.label) {
            setAttr(el, "aria-label", node.label);
        }
        else {
            removeAttr(el, "aria-label");
        }
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider) {
            if (node.value) {
                // aria-valuenow must be numeric; keep the display string (e.g. "75%")
                // in aria-valuetext only.
                const numericValue = parseFloat(node.value);
                if (Number.isFinite(numericValue)) {
                    setAttr(el, "aria-valuenow", String(numericValue));
                }
                else {
                    removeAttr(el, "aria-valuenow");
                }
                setAttr(el, "aria-valuetext", node.value);
            }
            else {
                removeAttr(el, "aria-valuenow");
                removeAttr(el, "aria-valuetext");
            }
            // TODO: aria-valuemin / aria-valuemax are required by ARIA.
            // Defaulting to horizontal; vertical sliders need orientation data from C++.
            setAttr(el, "aria-orientation", "horizontal");
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
        }
        else {
            removeAttr(el, "aria-valuenow");
            removeAttr(el, "aria-valuetext");
            removeAttr(el, "aria-orientation");
            removeAttr(el, "aria-readonly");
        }
        if (node.hint) {
            const descId = `rive-${this.instanceId}-desc-${node.id}`;
            let descEl = this.descElements.get(node.id);
            if (!descEl) {
                descEl = document.createElement("span");
                descEl.id = descId;
                descEl.style.cssText = DESC_SPAN_STYLE;
                this.container.appendChild(descEl);
                this.descElements.set(node.id, descEl);
            }
            if (descEl.textContent !== node.hint)
                descEl.textContent = node.hint;
            setAttr(el, "aria-describedby", descId);
        }
        else {
            removeAttr(el, "aria-describedby");
            const staleDesc = this.descElements.get(node.id);
            if (staleDesc) {
                if (staleDesc.parentNode)
                    staleDesc.parentNode.removeChild(staleDesc);
                this.descElements.delete(node.id);
            }
        }
        // Text nodes: use textContent rather than aria-label so screen readers
        // announce the text in virtual/browse mode (aria-label on a bare <span>
        // with no widget role is ignored by some AT in document browse mode).
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            const textSpan = el.querySelector(":scope > span") ?? el;
            const text = node.label ?? "";
            if (textSpan.textContent !== text)
                textSpan.textContent = text;
            removeAttr(el, "aria-label");
            if (node.headingLevel > 0) {
                setAttr(el, "role", "heading");
                setAttr(el, "aria-level", String(node.headingLevel));
            }
            else {
                // The generic role branch above already cleared role="heading";
                // aria-level must go with it when a heading reverts to plain text.
                removeAttr(el, "aria-level");
            }
        }
        // ---- Trait-gated states ----
        // Only set the ARIA property when the trait is present. When the trait
        // is absent, remove the attribute so AT sees "not applicable" rather
        // than "false".
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Expandable) && ARIA_EXPANDED_ROLES.has(role)) {
            setBoolAttr(el, "aria-expanded", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Expanded));
        }
        else {
            removeAttr(el, "aria-expanded");
        }
        // aria-selected is required on ALL tabs per ARIA spec regardless of trait;
        // for other roles it is trait-gated and guarded to ARIA_SELECTED_ROLES.
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Selectable) && ARIA_SELECTED_ROLES.has(role)) {
            setBoolAttr(el, "aria-selected", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Selected));
        }
        else {
            removeAttr(el, "aria-selected");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Checkable) && ARIA_CHECKED_ROLES.has(role)) {
            // Check state is a tri-state field, but not every checkable role
            // accepts all three values — see ARIA_MIXED_ROLES.
            const checkState = (0,_types__WEBPACK_IMPORTED_MODULE_2__.checkStateOf)(flags);
            if (checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Mixed &&
                ARIA_MIXED_ROLES.has(role)) {
                setAttr(el, "aria-checked", "mixed");
            }
            else {
                setBoolAttr(el, "aria-checked", checkState === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticCheckState.Checked);
            }
        }
        else {
            removeAttr(el, "aria-checked");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Toggleable)) {
            if (ARIA_PRESSED_ROLES.has(role)) {
                setBoolAttr(el, "aria-pressed", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
            else {
                removeAttr(el, "aria-pressed");
            }
            // switch uses aria-checked (not aria-pressed) for its on/off state.
            if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl) {
                setBoolAttr(el, "aria-checked", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Toggled));
            }
        }
        else {
            removeAttr(el, "aria-pressed");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Requirable) && ARIA_REQUIRED_ROLES.has(role)) {
            setBoolAttr(el, "aria-required", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Required));
        }
        else {
            removeAttr(el, "aria-required");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(traits, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Enablable)) {
            setBoolAttr(el, "aria-disabled", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Disabled));
        }
        else {
            removeAttr(el, "aria-disabled");
        }
        // ---- Non-trait states ----
        if (this.isAriaHidden(node)) {
            setAttr(el, "aria-hidden", "true");
        }
        else {
            removeAttr(el, "aria-hidden");
        }
        if ((0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.LiveRegion)) {
            setAttr(el, "aria-live", "polite");
        }
        else {
            removeAttr(el, "aria-live");
        }
        // textField-specific
        // TODO: Details here may change once we implement text inputs
        if (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField) {
            setBoolAttr(el, "aria-readonly", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.ReadOnly));
            setBoolAttr(el, "aria-multiline", (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Multiline));
            // Surface the current field value as DOM text so screen readers can
            // announce it. Only safe when the node has no semantic children —
            // setting textContent would remove any child elements from the DOM.
            if (node.children.length === 0) {
                const value = (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Obscured) ? "" : (node.value ?? "");
                if (el.textContent !== value)
                    el.textContent = value;
            }
            else {
                // A value rendered earlier (before the node had children) must not linger,
                // least of all once the field turns Obscured.
                for (const child of Array.from(el.childNodes)) {
                    if (child.nodeType === Node.TEXT_NODE)
                        child.remove();
                }
            }
        }
        else {
            removeAttr(el, "aria-multiline");
        }
        // alertDialog is always modal per WAI-ARIA; a plain dialog only when the Modal state flag is set.
        if (isModalDialogRole(role, flags)) {
            setAttr(el, "aria-modal", "true");
        }
        else {
            removeAttr(el, "aria-modal");
        }
    }
    // ---- Positioning ----
    /**
     * Positions an element in artboard-space coordinates relative to its parent.
     *
     * Node bounds stay in raw artboard units — the CSS `transform: matrix(...)`
     * on the transform container maps artboard units to CSS pixels in one GPU
     * pass. No per-node forwardMat multiplication or DPR division needed here.
     *
     * Round to whole artboard units before comparing to avoid triggering AX
     * layout notifications from sub-unit floating-point animation jitter.
     */
    applyPosition(el, node, parentArtboardLeft, parentArtboardTop) {
        // Clamp each node's rect to the artboard viewport before computing CSS.
        // Without this, nodes whose artboard bounds exceed the artboard (e.g. a
        // scroll list container whose height is the full content, not the viewport)
        // produce CSS heights that overflow the transform container. WebKit then
        // unions all descendant AX rects and extends the container's AX origin
        // above the canvas regardless of overflow:hidden on ancestors.
        const ab = this._artboardBounds;
        const clampedMinX = Math.max(node.minX, ab.minX);
        const clampedMinY = Math.max(node.minY, ab.minY);
        const clampedMaxX = Math.min(node.maxX, ab.maxX);
        const clampedMaxY = Math.min(node.maxY, ab.maxY);
        const elLeft = clampedMinX - parentArtboardLeft;
        const elTop = clampedMinY - parentArtboardTop;
        const elWidth = Math.max(0, clampedMaxX - clampedMinX);
        const elHeight = Math.max(0, clampedMaxY - clampedMinY);
        const tx = Math.round(elLeft);
        const ty = Math.round(elTop);
        const pxWidth = Math.round(elWidth) + "px";
        const pxHeight = Math.round(elHeight) + "px";
        // Use left/top layout properties for positioning. VoiceOver reliably
        // handles layout position + a single ancestor CSS transform (the transform
        // container). Chaining CSS transforms across multiple stacking contexts
        // (transform container → node identity → item translate) caused VoiceOver
        // to compute the correct SIZE but wrong POSITION. Artboard clamping above
        // guarantees tx/ty are always ≥ 0, so the negative-top overflow problem
        // that originally prompted the switch to CSS transforms no longer applies.
        const pxLeft = tx + "px";
        const pxTop = ty + "px";
        if (el.style.left !== pxLeft)
            el.style.left = pxLeft;
        if (el.style.top !== pxTop)
            el.style.top = pxTop;
        if (el.style.width !== pxWidth)
            el.style.width = pxWidth;
        if (el.style.height !== pxHeight)
            el.style.height = pxHeight;
        // Clear any CSS transform from a previous render pass.
        if (el.style.transform)
            el.style.transform = "";
        if (node.role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text) {
            this.pendingTextGeometry.push(el);
        }
    }
    /**
     * Scale each queued text span to fit its layout box, batched so a frame
     * pays at most one synchronous layout: all measurement-reset writes first,
     * then all rect reads, then all transform writes. Interleaving
     * write→read→write per node would force a reflow per text node instead.
     *
     * Nodes whose box size and text are unchanged since the last pass are
     * skipped entirely (their existing transform is still correct — the scale
     * is a ratio of two rects, so ancestor transform changes cancel out).
     */
    flushTextGeometry() {
        if (this.pendingTextGeometry.length === 0)
            return;
        // Phase 1 — writes: reset spans to their natural size for measurement.
        // The previous pass's scale must be cleared, or the rect reads below
        // would measure the scaled span and compound the correction.
        const toMeasure = [];
        for (const host of this.pendingTextGeometry) {
            const span = host.querySelector(":scope > span") ?? host;
            const key = `${host.style.width}|${host.style.height}|${span.textContent}`;
            if (this.textGeometryKeys.get(host) === key)
                continue;
            span.style.width = "auto";
            span.style.height = "auto";
            span.style.transformOrigin = "0 0";
            span.style.transform = "";
            toMeasure.push({ host, span, key });
        }
        this.pendingTextGeometry.length = 0;
        // Phase 2 — reads: one layout pass covers every rect measurement.
        const transforms = toMeasure.map(({ host, span }) => {
            const parentRect = host.getBoundingClientRect();
            const natural = span.getBoundingClientRect();
            if (natural.width > 0 && natural.height > 0) {
                const scaleX = parentRect.width / natural.width;
                const scaleY = parentRect.height / natural.height;
                return `scale(${scaleX}, ${scaleY})`;
            }
            return "none";
        });
        // Phase 3 — writes: apply all transforms.
        for (let i = 0; i < toMeasure.length; i++) {
            const { host, span, key } = toMeasure[i];
            span.style.transform = transforms[i];
            this.textGeometryKeys.set(host, key);
        }
    }
    // ---- Transform container ----
    /**
     * Creates (on first call) and updates the artboard-space transform container.
     *
     * The container is sized to the artboard dimensions and carries a CSS
     * `transform: matrix(...)` that maps artboard coordinates to the canvas's CSS box
     * (forwardMat in backing-store pixels, scaled by CSS size / backing-store size). All semantic
     * node elements are children of this container and use raw artboard
     * coordinates as their CSS `left/top/width/height`, so the CSS compositor
     * applies the artboard→screen mapping in one pass.
     */
    syncTransformContainer(forwardMat, dpr, artboardBounds) {
        if (!this.transformContainer) {
            const tc = document.createElement("div");
            tc.style.cssText = [
                "position:absolute",
                "top:0",
                "left:0",
                // overflow:visible — artboard viewport clamping is done per-node in
                // applyPosition
                "overflow:visible",
                "pointer-events:none",
                "transform-origin:0 0",
            ].join(";");
            this.container.appendChild(tc);
            this.transformContainer = tc;
        }
        const w = artboardBounds.maxX - artboardBounds.minX;
        const h = artboardBounds.maxY - artboardBounds.minY;
        this.transformContainer.style.width = Math.round(w) + "px";
        this.transformContainer.style.height = Math.round(h) + "px";
        // Backing-store pixels → CSS pixels. Measured rather than 1/dpr: a canvas can be
        // stretched by CSS, or have a stale backing store after a resize, and the drawn
        // content follows the CSS box either way. Equal to 1/dpr when they match.
        const cssWidth = this.lastCanvasPositioning.width;
        const cssHeight = this.lastCanvasPositioning.height;
        const fallback = 1 / (dpr || 1);
        const sx = this.canvas.width > 0 && cssWidth > 0 ? cssWidth / this.canvas.width : fallback;
        const sy = this.canvas.height > 0 && cssHeight > 0 ? cssHeight / this.canvas.height : fallback;
        const a = forwardMat.xx * sx;
        const b = forwardMat.xy * sy;
        const c = forwardMat.yx * sx;
        const d = forwardMat.yy * sy;
        const tx = forwardMat.tx * sx;
        const ty = forwardMat.ty * sy;
        this.transformContainer.style.transform =
            `matrix(${a},${b},${c},${d},${tx},${ty})`;
    }
}
// ---------------------------------------------------------------------------
// Static helpers (module-private)
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// ARIA attribute eligibility — role sets
//
// Each set lists the Rive roles for which a given ARIA attribute is valid per
// WAI-ARIA 1.2 ("Used in roles" + "Inherits into roles"). The trait-gated
// blocks in applyAttributes check these before setting an attribute so that
// C++ nodes with unexpected trait combinations never produce invalid markup.
//
// To add a new role: append it to the relevant set(s) here — no other changes
// needed in applyAttributes.
// ---------------------------------------------------------------------------
/** aria-expanded: button, link, checkbox, switch (inherits button), tab. */
const ARIA_EXPANDED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/**
 * aria-selected: tab is the only role in our current set that natively
 * supports it. Tab is also handled by an explicit unconditional branch in
 * applyAttributes (ARIA requires it there regardless of Selectable trait), but
 * the set still lists it so the constraint is visible in one place.
 */
const ARIA_SELECTED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab,
]);
/** aria-checked: checkbox, radio, switch. */
const ARIA_CHECKED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl,
]);
/**
 * aria-checked="mixed": checkbox only. ARIA defines checkbox as three-valued
 * (true/false/mixed) but radio and switch as two-valued (true/false), so an
 * indeterminate check state degrades to false for those roles rather than
 * emitting a value they do not support.
 */
const ARIA_MIXED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
]);
/**
 * aria-pressed: button only. switch is a button subclass in ARIA but uses
 * aria-checked (not aria-pressed) for its on/off state — it is intentionally
 * excluded here and handled separately in the Toggleable block.
 */
const ARIA_PRESSED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button,
]);
/** aria-required: checkbox, textbox, radiogroup. */
const ARIA_REQUIRED_ROLES = new Set([
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField,
    _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup,
]);
// ---------------------------------------------------------------------------
/** Style for visually-hidden description spans used with aria-describedby. */
const DESC_SPAN_STYLE = [
    "position:absolute",
    "width:1px",
    "height:1px",
    "overflow:hidden",
    "pointer-events:none",
    "left:-9999px",
].join(";");
const BASE_NODE_STYLE = [
    "position:absolute",
    "pointer-events:none",
    "box-sizing:border-box",
    "overflow:visible",
    "margin:0",
    "padding:0",
    "transform-origin: 0px 0px 0px",
    "border:none",
    "background:transparent",
    "color:transparent",
    // "list-style:none",
].join(";");
const SPAN_EXP = [
    "display:inline-block",
    "white-space:nowrap",
    "pointer-events:none",
].join(";");
/**
 * Attribute writers that skip same-value mutations. Even a no-op setAttribute
 * fires a mutation record, and whether AX layers dedupe those is
 * browser-specific — skipping the write is the only browser-proof guard.
 */
function setAttr(el, attr, value) {
    if (el.getAttribute(attr) !== value)
        el.setAttribute(attr, value);
}
function removeAttr(el, attr) {
    if (el.hasAttribute(attr))
        el.removeAttribute(attr);
}
function setBoolAttr(el, attr, value) {
    setAttr(el, attr, value ? "true" : "false");
}
/** Roles that receive click/Enter/Space action handlers. */
function isClickableRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return true;
        default:
            return false;
    }
}
/** Roles that receive tabindex="-1" for programmatic/AT focus (not Tab order). */
function isInteractiveRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return true;
        default:
            return false;
    }
}
/**
 * A modal/alert dialog: alertDialog is always modal per WAI-ARIA, a plain
 * dialog only when the Modal state flag is set.
 */
function isModalDialogRole(role, flags) {
    return (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog ||
        (role === _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog && (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasState)(flags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticState.Modal)));
}
/** Whether a node can receive focus: an interactive role or the Focusable trait. */
function isFocusableNode(node) {
    return (isInteractiveRole(node.role) ||
        (0,_types__WEBPACK_IMPORTED_MODULE_2__.hasTrait)(node.traitFlags, _types__WEBPACK_IMPORTED_MODULE_2__.SemanticTrait.Focusable));
}
/**
 * Choose an HTML tag for a given role. Prefer native semantic elements
 * where they exist — screen readers treat them more reliably than
 * generic elements with ARIA role overrides.
 */
function tagForRole(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return "a";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // The outer div is the positioned AX element VoiceOver measures for its
            // highlight box. The text itself lives in a child <span> (see createElement).
            return "div";
        default:
            return "div";
    }
}
/**
 * Maps a Rive SemanticRole to an ARIA `role` attribute value.
 * Returns null for roles that don't need an explicit role attribute here
 * (e.g. text nodes use an outer div + inner span with textContent; heading
 * role is applied separately when headingLevel > 0).
 */
function ariaRoleForSemantic(role) {
    switch (role) {
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.none:
            // TODO: Role "none" removes the node from the accessibility tree. For now, setting to Group, but maybe we want to switch to "none"
            // or "presentation".
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.button:
            return "button";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.link:
            return null; // native <a>
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.checkbox:
            return "checkbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.switchControl:
            return "switch";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.slider:
            return "slider";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.textField:
            return "textbox";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.image:
            return "img";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.group:
            return "group";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.list:
            return "list";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.listItem:
            return "listitem";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tab:
            return "tab";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.tabList:
            return "tablist";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.dialog:
            return "dialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.alertDialog:
            return "alertdialog";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioGroup:
            return "radiogroup";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.radioButton:
            return "radio";
        case _types__WEBPACK_IMPORTED_MODULE_2__.SemanticRole.text:
            // Text nodes use <span>; heading role is applied separately
            // when headingLevel > 0.
            return null;
        default:
            return null;
    }
}


/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   claimKeyEvent: () => (/* binding */ claimKeyEvent),
/* harmony export */   isKeyEventClaimed: () => (/* binding */ isKeyEventClaimed)
/* harmony export */ });
const claimed = new WeakSet();
/**
 * Marks a key event as handled by a semantic overlay widget (and prevents its
 * default), so the Rive keyboard handler leaves it alone. A plain
 * `defaultPrevented` check can't tell these apart from host-page handlers.
 */
function claimKeyEvent(event) {
    event.preventDefault();
    claimed.add(event);
}
function isKeyEventClaimed(event) {
    return claimed.has(event);
}


/***/ }),
/* 14 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   canvasOffset: () => (/* binding */ canvasOffset)
/* harmony export */ });
/**
 * Canvas offset within its offsetParent, minus the scroll of ancestors in between (they
 * move the canvas, not absolutely positioned siblings).
 */
function canvasOffset(canvas) {
    let top = canvas.offsetTop;
    let left = canvas.offsetLeft;
    const offsetParent = canvas.offsetParent;
    if (!offsetParent)
        return { top, left };
    for (let el = canvas.parentElement; el && el !== offsetParent; el = el.parentElement) {
        top -= el.scrollTop;
        left -= el.scrollLeft;
    }
    return { top, left };
}


/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.AudioWrapper),
/* harmony export */   BLANK_URL: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.BLANK_URL),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FileFinalizer),
/* harmony export */   FocusSessionState: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.FocusSessionState),
/* harmony export */   FontAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.FontWrapper),
/* harmony export */   GamepadInteractions: () => (/* reexport safe */ _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__.GamepadInteractions),
/* harmony export */   ImageAssetWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.ImageWrapper),
/* harmony export */   KeyboardInteractions: () => (/* reexport safe */ _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__.KeyboardInteractions),
/* harmony export */   RiveFont: () => (/* reexport safe */ _riveFont__WEBPACK_IMPORTED_MODULE_5__.RiveFont),
/* harmony export */   createFinalization: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.createFinalization),
/* harmony export */   finalizationRegistry: () => (/* reexport safe */ _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__.finalizationRegistry),
/* harmony export */   registerTouchInteractions: () => (/* reexport safe */ _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__.registerTouchInteractions),
/* harmony export */   sanitizeUrl: () => (/* reexport safe */ _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__.sanitizeUrl)
/* harmony export */ });
/* harmony import */ var _registerTouchInteractions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(16);
/* harmony import */ var _registerKeyboardInteractions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(18);
/* harmony import */ var _gamepadInteractions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(21);
/* harmony import */ var _sanitizeUrl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(23);
/* harmony import */ var _finalizationRegistry__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(24);
/* harmony import */ var _riveFont__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(25);








/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   registerTouchInteractions: () => (/* binding */ registerTouchInteractions)
/* harmony export */ });
/* harmony import */ var _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(17);

// A detented wheel reports lines; the runtime wants pixels.
const PIXELS_PER_LINE = 16;
// ScrollPhase.update and ScrollPhase.momentum. The DOM reports no gesture
// phase, so the runtime closes the gesture once it goes quiet.
const SCROLL_PHASE_UPDATE = 1;
const SCROLL_PHASE_MOMENTUM = 3;
/**
 * Pointer state per canvas. It outlives a single registration, because Rive
 * re-registers the listeners (on play and pause) while a finger can still be
 * down, or between a right press and its context menu event.
 */
const touchStateByCanvas = new WeakMap();
/**
 * Extracts ClientCoordinates from a TouchList, respecting multi-touch vs.
 * single-touch mode. In single-touch mode, only the touch matching
 * primaryTouchId is returned (or the first touch when primaryTouchId is null).
 */
const getTouchCoordinates = (changedTouches, enableMultiTouch, primaryTouchId) => {
    const coordinates = [];
    if (enableMultiTouch) {
        for (let i = 0; i < changedTouches.length; i++) {
            const touch = changedTouches[i];
            coordinates.push({
                clientX: touch.clientX,
                clientY: touch.clientY,
                identifier: touch.identifier,
            });
        }
    }
    else {
        // In "single-touch mode", only track the primary finger identified at touchstart.
        // Search changedTouches for the touch matching the recorded primary touch identifier, or (on initial touchstart)
        // take the first available touch identifier.
        let primaryTouch = primaryTouchId !== null
            ? Array.from(changedTouches).find((t) => t.identifier === primaryTouchId) ?? null
            : changedTouches[0];
        if (primaryTouch) {
            coordinates.push({
                clientX: primaryTouch.clientX,
                clientY: primaryTouch.clientY,
                identifier: primaryTouch.identifier,
            });
        }
    }
    return coordinates;
};
/** Rive's PointerButton values, which differ from the DOM's MouseEvent.button. */
const RivePointerButton = {
    primary: 0,
    secondary: 1,
    middle: 2,
};
/**
 * The runtime's PointerButton for each DOM MouseEvent.button (left 0,
 * middle 1, right 2), which numbers middle and right the other way round.
 */
const DOM_TO_POINTER_BUTTON = [
    RivePointerButton.primary, // DOM 0: left
    RivePointerButton.middle, // DOM 1: middle
    RivePointerButton.secondary, // DOM 2: right
];
/**
 * The pointer button a press or release is for, as the runtime numbers them.
 * Touch is always primary. Null for buttons a listener can't be bound to, such
 * as back and forward.
 */
const pointerButtonOf = (event) => event instanceof MouseEvent
    ? (DOM_TO_POINTER_BUTTON[event.button] ?? null)
    : RivePointerButton.primary;
/**
 * Returns the clientX and clientY properties from touch or mouse events. Also
 * calls preventDefault() on the event if it is a touchstart or touchmove to prevent
 * scrolling the page on mobile devices
 * @param event - Either a TouchEvent or a MouseEvent
 * @param isTouchScrollEnabled - Whether touch scrolling is enabled
 * @param enableMultiTouch - Whether to process multiple simultaneous touches
 * @param primaryTouchId - When working with single touches, only process the touch
 *   with this identifier. Pass null to accept any touch (used during touchstart to
 *   capture the first finger down).
 * @returns - Coordinates of the clientX and clientY properties from the touch/mouse event
 */
const getClientCoordinates = (event, isTouchScrollEnabled, enableMultiTouch, primaryTouchId) => {
    const touchEvent = event;
    if (touchEvent.changedTouches?.length) {
        // This flag, if false, prevents touch events on the canvas default behavior
        // which may prevent scrolling if a drag motion on the canvas is performed
        if (!isTouchScrollEnabled && ["touchstart", "touchmove"].includes(event.type)) {
            event.preventDefault();
        }
        return getTouchCoordinates(touchEvent.changedTouches, enableMultiTouch, primaryTouchId);
    }
    return [
        {
            clientX: event.clientX,
            clientY: event.clientY,
            identifier: 0,
        },
    ];
};
/**
 * Registers mouse move/up/down and wheel callback handlers on the canvas to send meaningful
 * coordinates to the state machine pointer move/up/down/scroll functions based on cursor
 * interaction
 */
const registerTouchInteractions = ({ canvas, artboard, stateMachines = [], renderer, rive, fit, alignment, isTouchScrollEnabled = false, dispatchPointerExit = true, enableMultiTouch = false, layoutScaleFactor = 1.0, advanceAndDrain, wake, summonKeyboard, isTextProxyFocused, }) => {
    if (!canvas ||
        !stateMachines.length ||
        !renderer ||
        !rive ||
        !artboard ||
        typeof window === "undefined") {
        return null;
    }
    // A gesture latched before the previous listeners came down (a pause, say)
    // never reached its idle timeout, and would take the next wheel wherever
    // it lands. These instances are live here; at teardown they may not be.
    for (const stateMachine of stateMachines) {
        stateMachine.cancelScroll();
    }
    /**
     * After a touchend event, some browsers may fire synthetic mouse events
     * (mouseover, mousedown, mousemove, mouseup) if the touch interaction did not cause
     * any default action (such as scrolling).
     *
     * This is done to simulate the behavior of a mouse for applications that do not support
     * touch events.
     *
     * We're keeping track of the previous event to not send the synthetic mouse events if the
     * touch event was a click (touchstart -> touchend).
     *
     * Emulated events only occur when `isTouchScrollEnabled` is true; when false,
     * touchstart is default-prevented, which suppresses them.
     * Emulated mousedown is prevented while the proxy is focused, or it would blur it and
     * drop the keyboard.
     **/
    let _prevEventType = null;
    let _syntheticEventsActive = false;
    /**
     * primaryTouchId: when enableMultiTouch is false ("single-touch mode"),
     * we track the identifier of the first finger that touched down. All
     * subsequent touch events are filtered to this identifier so that a second
     * finger moving cannot displace the tracked pointer position. Reset to null
     * when the primary finger lifts (or touchcancel is called).
     *
     * touches: a cancel may report no position, or none at all for some
     * touches, so it ends them where they were last seen.
     */
    const _touchState = touchStateByCanvas.get(canvas) ?? {
        touches: new Map(),
        primaryTouchId: null,
        secondaryPressTaken: false,
    };
    touchStateByCanvas.set(canvas, _touchState);
    const _activeTouches = _touchState.touches;
    /**
     * A finger can lift while no listeners are registered (after stop(), say),
     * so its touchend never arrives. A touchstart or touchmove lists every
     * finger still down in `touches`; forget the rest.
     */
    const forgetLiftedTouches = ({ touches, changedTouches }) => {
        if (!touches) {
            return;
        }
        const down = new Set();
        for (let i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        for (let i = 0; i < (changedTouches?.length ?? 0); i++) {
            down.add(changedTouches[i].identifier);
        }
        _activeTouches.forEach((_, identifier) => {
            if (!down.has(identifier)) {
                _activeTouches.delete(identifier);
            }
        });
        if (_touchState.primaryTouchId !== null &&
            !down.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
    };
    /**
     * Maps client-space points into Artboard space through the fit and alignment
     * of the canvas.
     */
    const mapToArtboard = (boundingRect, points) => {
        const forwardMatrix = rive.computeAlignment(fit, alignment, {
            minX: 0,
            minY: 0,
            maxX: boundingRect.width,
            maxY: boundingRect.height,
        }, artboard.bounds, layoutScaleFactor);
        const invertedMatrix = new rive.Mat2D();
        forwardMatrix.invert(invertedMatrix);
        const mapped = points.map(({ clientX, clientY }) => {
            const canvasX = clientX - boundingRect.left;
            const canvasY = clientY - boundingRect.top;
            const canvasCoordinatesVector = new rive.Vec2D(canvasX, canvasY);
            const transformedVector = rive.mapXY(invertedMatrix, canvasCoordinatesVector);
            const point = { x: transformedVector.x(), y: transformedVector.y() };
            transformedVector.delete();
            canvasCoordinatesVector.delete();
            return point;
        });
        invertedMatrix.delete();
        forwardMatrix.delete();
        return mapped;
    };
    const processEventCallback = (event) => {
        // Exit early out of all synthetic mouse events
        // https://stackoverflow.com/questions/9656990/how-to-prevent-simulated-mouse-events-in-mobile-browsers
        // https://stackoverflow.com/questions/25572070/javascript-touchend-versus-click-dilemma
        if (_syntheticEventsActive && event instanceof MouseEvent) {
            if (event.type === "mousedown" && isTextProxyFocused?.()) {
                event.preventDefault();
            }
            // Synthetic event finished
            if (event.type == "mouseup") {
                _syntheticEventsActive = false;
            }
            return;
        }
        // Test if it's a "touch click". This could cause the browser to send
        // synthetic mouse events.
        _syntheticEventsActive =
            isTouchScrollEnabled &&
                event.type === "touchend" &&
                _prevEventType === "touchstart";
        _prevEventType = event.type;
        const boundingRect = event.currentTarget.getBoundingClientRect();
        if (event.type === "touchstart" || event.type === "touchmove") {
            forgetLiftedTouches(event);
        }
        // On touchstart in single-touch mode, record the first new finger as the primary
        // touch if we aren't already tracking one.
        if (!enableMultiTouch && event.type === "touchstart" && _touchState.primaryTouchId === null) {
            const firstTouch = event.changedTouches?.[0];
            if (firstTouch) {
                _touchState.primaryTouchId = firstTouch.identifier;
            }
        }
        const coordinateSets = getClientCoordinates(event, isTouchScrollEnabled, enableMultiTouch, enableMultiTouch ? null : _touchState.primaryTouchId);
        const positionedSets = coordinateSets.filter((coordinateSet) => coordinateSet.clientX || coordinateSet.clientY);
        mapToArtboard(boundingRect, positionedSets).forEach((point, i) => {
            positionedSets[i].transformedX = point.x;
            positionedSets[i].transformedY = point.y;
        });
        // Only a touchstart the scene saw starts tracking a touch, so a finger
        // that single-touch mode ignored can never be ended by a cancel. Any
        // finger that lifts stops being tracked, whether or not the scene saw it.
        if (event.type === "touchend") {
            const lifted = event.changedTouches ?? [];
            for (let i = 0; i < lifted.length; i++) {
                _activeTouches.delete(lifted[i].identifier);
            }
        }
        else if (event.type === "touchstart" || event.type === "touchmove") {
            coordinateSets.forEach(({ clientX, clientY, identifier }) => {
                const tracked = _activeTouches.has(identifier);
                if (event.type === "touchstart" && !tracked) {
                    _activeTouches.set(identifier, { clientX, clientY });
                }
                else if (tracked && (clientX || clientY)) {
                    _activeTouches.set(identifier, { clientX, clientY });
                }
            });
        }
        const button = pointerButtonOf(event);
        switch (event.type) {
            /**
             * There's a 2px buffer for a hitRadius when translating the pointer coordinates
             * down to the state machine. In cases where the hitbox is about that much away
             * from the Artboard border, we don't have exact precision on determining pointer
             * exit. We're therefore adding to the translated coordinates on mouseout of a canvas
             * to ensure that we report the mouse has truly exited the hitarea.
             * https://github.com/rive-app/rive-cpp/blob/master/src/animation/state_machine_instance.cpp#L336
             *
             */
            case "mouseout":
                for (const stateMachine of stateMachines) {
                    if (dispatchPointerExit) {
                        coordinateSets.forEach((coordinateSet) => {
                            stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                    else {
                        coordinateSets.forEach((coordinateSet) => {
                            stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        });
                    }
                }
                wake?.();
                break;
            // Pointer moving/hovering on the canvas
            case "touchmove":
            case "mouseover":
            case "mousemove": {
                for (const stateMachine of stateMachines) {
                    coordinateSets.forEach((coordinateSet) => {
                        stateMachine.pointerMove(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                }
                wake?.();
                break;
            }
            // Pointer click initiated but not released yet on the canvas
            case "touchstart":
            case "mousedown": {
                if (button === null) {
                    break;
                }
                _touchState.secondaryPressTaken = false;
                for (const stateMachine of stateMachines) {
                    coordinateSets.forEach(({ transformedX, transformedY, identifier }) => {
                        // Another button's press goes only where something listens for
                        // it. Elsewhere it belongs to the browser, whose context menu
                        // can keep the release, and would hold the pointer down.
                        if (button !== RivePointerButton.primary &&
                            !stateMachine.listensToButtonAt(transformedX, transformedY, button)) {
                            return;
                        }
                        stateMachine.pointerDown(transformedX, transformedY, identifier, button);
                        _touchState.secondaryPressTaken || (_touchState.secondaryPressTaken = button === RivePointerButton.secondary);
                    });
                }
                // Advance the state machine immediately so pointer down(s) takes effect synchronously
                advanceAndDrain(0, { pointerDown: true });
                break;
            }
            // Pointer click released on the canvas
            case "touchend": {
                for (const stateMachine of stateMachines) {
                    coordinateSets.forEach((coordinateSet) => {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                        stateMachine.pointerExit(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier);
                    });
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                // Still inside the touch gesture — summon the keyboard if the tap focused a
                // text input
                summonKeyboard?.();
                // Release the primary touch lock once that finger lifts so the next
                // touchstart can claim a new primary finger.
                if (!enableMultiTouch &&
                    coordinateSets.some((c) => c.identifier === _touchState.primaryTouchId)) {
                    _touchState.primaryTouchId = null;
                }
                break;
            }
            case "mouseup": {
                if (button === null) {
                    break;
                }
                for (const stateMachine of stateMachines) {
                    coordinateSets.forEach((coordinateSet) => {
                        stateMachine.pointerUp(coordinateSet.transformedX, coordinateSet.transformedY, coordinateSet.identifier, button);
                    });
                }
                // Advance the state machine immediately so pointer up(s) takes effect synchronously
                advanceAndDrain(0);
                summonKeyboard?.();
                break;
            }
            default:
        }
    };
    /**
     * The browser cancels a touch when the system takes the gesture: a home
     * indicator or edge swipe, an app switch, an alert. Each cancelled touch
     * gets pointerUp then pointerExit, like a lifted finger, so anything
     * waiting for the release doesn't stay pressed. It skips the tap-only side
     * effects (keyboard, emulated mouse events). A page scroll does not cancel
     * the touch in iOS Safari or Android Chrome (it ends with a touchend), so
     * this holds with touch scrolling enabled too.
     */
    const touchCancelCallback = (event) => {
        const cancelled = new Set();
        const changedTouches = event.changedTouches ?? [];
        for (let i = 0; i < changedTouches.length; i++) {
            const { identifier, clientX, clientY } = changedTouches[i];
            // Touches the scene never saw (a secondary finger in single-touch
            // mode, or one that already ended) are not tracked.
            if (!_activeTouches.has(identifier)) {
                continue;
            }
            cancelled.add(identifier);
            if (clientX || clientY) {
                _activeTouches.set(identifier, { clientX, clientY });
            }
        }
        // A cancel can name only some of the touches, or none. `touches` lists
        // every finger still down, so end any tracked touch missing from it.
        const down = new Set();
        const touches = event.touches ?? [];
        for (let i = 0; i < touches.length; i++) {
            down.add(touches[i].identifier);
        }
        _activeTouches.forEach((_, identifier) => {
            if (!down.has(identifier)) {
                cancelled.add(identifier);
            }
        });
        if (_touchState.primaryTouchId === null ||
            cancelled.has(_touchState.primaryTouchId)) {
            _touchState.primaryTouchId = null;
        }
        if (!cancelled.size) {
            return;
        }
        const identifiers = Array.from(cancelled);
        const points = mapToArtboard(event.currentTarget.getBoundingClientRect(), identifiers.map((identifier) => _activeTouches.get(identifier)));
        identifiers.forEach((identifier) => _activeTouches.delete(identifier));
        for (const stateMachine of stateMachines) {
            identifiers.forEach((identifier, i) => {
                const { x, y } = points[i];
                stateMachine.pointerUp(x, y, identifier);
                stateMachine.pointerExit(x, y, identifier);
            });
        }
        // Advance immediately so the release takes effect synchronously
        advanceAndDrain(0);
    };
    /**
     * Keeps the browser's context menu from opening where the content listens
     * to the secondary button, so a right click there goes to Rive alone.
     * Elsewhere the menu opens as usual.
     */
    const contextMenuCallback = (event) => {
        // The press may have moved or hidden its listener before this event, so
        // a right press Rive took keeps the menu closed even with nothing there now.
        if (_touchState.secondaryPressTaken) {
            _touchState.secondaryPressTaken = false;
            event.preventDefault();
            return;
        }
        const [point] = mapToArtboard(event.currentTarget.getBoundingClientRect(), [event]);
        if (stateMachines.some((stateMachine) => stateMachine.listensToButtonAt(point.x, point.y, RivePointerButton.secondary))) {
            event.preventDefault();
        }
    };
    /**
     * Forwards wheel and trackpad scrolling to the state machines. The page keeps
     * the wheel unless a scroll view actually moves, so it still scrolls when
     * Rive has nothing to scroll or a view sits at its edge.
     */
    const wheelMomentum = new _wheelMomentum__WEBPACK_IMPORTED_MODULE_0__.WheelMomentumDetector();
    const wheelCallback = (event) => {
        // Pinch zoom arrives as a ctrl+wheel and belongs to the page. A wheel that
        // can't be cancelled is part of a sequence the page is already scrolling;
        // taking it too would move both.
        if (event.ctrlKey || !event.cancelable) {
            wheelMomentum.reset();
            return;
        }
        // Read before the deltas: Firefox reports pixels once a delta has been
        // read first.
        const deltaMode = event.deltaMode;
        let deltaX = event.deltaX;
        let deltaY = event.deltaY;
        // Shift+wheel scrolls sideways. Most browsers already report it on the x
        // axis; a vertical-only view would decline it on y.
        if (event.shiftKey && !deltaX) {
            deltaX = deltaY;
            deltaY = 0;
        }
        const boundingRect = event.currentTarget.getBoundingClientRect();
        // A page is the canvas's visible size, the nearest the host can get to the
        // scroll view's own.
        const toPixelsX = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.width
                : 1;
        const toPixelsY = deltaMode === WheelEvent.DOM_DELTA_LINE
            ? PIXELS_PER_LINE
            : deltaMode === WheelEvent.DOM_DELTA_PAGE
                ? boundingRect.height
                : 1;
        // The DOM reports how far to scroll; the runtime wants how far content
        // travels.
        const scrollX = -deltaX * toPixelsX;
        const scrollY = -deltaY * toPixelsY;
        if (!scrollX && !scrollY) {
            return;
        }
        // Mapping both ends of the delta keeps only the scale of the fit.
        const [position, moved] = mapToArtboard(boundingRect, [
            { clientX: event.clientX, clientY: event.clientY },
            { clientX: event.clientX + scrollX, clientY: event.clientY + scrollY },
        ]);
        // The DOM never says whether a pixel delta came from a trackpad, so it
        // counts as precise either way, as it does in the browser's own scrolling.
        const precise = deltaMode === WheelEvent.DOM_DELTA_PIXEL;
        const timeStamp = event.timeStamp / 1000;
        // Momentum bounces at the end of a scroll view; the fingers stretch it.
        let phase = SCROLL_PHASE_UPDATE;
        if (!precise) {
            wheelMomentum.reset();
        }
        else if (wheelMomentum.isMomentum(event, deltaX, deltaY)) {
            phase = SCROLL_PHASE_MOMENTUM;
        }
        // A latched state machine owns the rest of its gesture, even past its edge.
        const latched = stateMachines.filter((sm) => sm.hasScrollLatch());
        const ordered = latched.concat(stateMachines.filter((sm) => latched.indexOf(sm) === -1));
        const consumed = ordered.some((stateMachine) => stateMachine.pointerScroll(position.x, position.y, moved.x - position.x, moved.y - position.y, phase, precise, timeStamp, 0) !== 0);
        if (!consumed) {
            return;
        }
        event.preventDefault();
        // Advance now so the scroll lands on the next frame drawn.
        advanceAndDrain(0);
    };
    const callback = processEventCallback.bind(undefined);
    canvas.addEventListener("mouseover", callback);
    canvas.addEventListener("mouseout", callback);
    canvas.addEventListener("mousemove", callback);
    canvas.addEventListener("mousedown", callback);
    canvas.addEventListener("mouseup", callback);
    canvas.addEventListener("touchmove", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchstart", callback, {
        passive: isTouchScrollEnabled,
    });
    canvas.addEventListener("touchend", callback);
    canvas.addEventListener("touchcancel", touchCancelCallback);
    canvas.addEventListener("contextmenu", contextMenuCallback);
    // Not passive, or preventDefault could not keep the page from scrolling.
    canvas.addEventListener("wheel", wheelCallback, { passive: false });
    return () => {
        canvas.removeEventListener("mouseover", callback);
        canvas.removeEventListener("mouseout", callback);
        canvas.removeEventListener("mousemove", callback);
        canvas.removeEventListener("mousedown", callback);
        canvas.removeEventListener("mouseup", callback);
        canvas.removeEventListener("touchmove", callback);
        canvas.removeEventListener("touchstart", callback);
        canvas.removeEventListener("touchend", callback);
        canvas.removeEventListener("touchcancel", touchCancelCallback);
        canvas.removeEventListener("contextmenu", contextMenuCallback);
        canvas.removeEventListener("wheel", wheelCallback);
    };
};


/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WheelMomentumDetector: () => (/* binding */ WheelMomentumDetector)
/* harmony export */ });
// The runtime closes a scroll gesture after this long without events.
const GESTURE_GAP_MS = 100;
// Falls, and how far below the peak, before a stream counts as momentum.
const FALLING_EVENTS = 3;
const FALL_FROM_PEAK = 0.15;
// Rises in a row that mean fingers. One alone is two merged events.
const RISING_EVENTS = 2;
// Pixel deltas arrive rounded.
const JITTER = 1;
// Assumed slowest share momentum loses a second; a delta held longer is fingers.
const SLOWEST_DECAY = 0.6;
const HOLD_MARGIN = 1.5;
const SHORTEST_HOLD_MS = 50;
/** Tells the platform's momentum from the fingers in pixel wheel events. */
class WheelMomentumDetector {
    constructor() {
        this.lastTime = -Infinity;
        this.lastX = 0;
        this.lastY = 0;
        // The lowest delta since the last rise, and the peak it fell from.
        this.base = 0;
        this.peak = 0;
        this.falls = 0;
        this.rises = 0;
        this.heldSince = 0;
        this.momentum = false;
    }
    reset() {
        this.lastTime = -Infinity;
        this.momentum = false;
    }
    isMomentum(event, deltaX, deltaY) {
        // Browsers with WheelEvent.momentum know; the rest leave it to the deltas.
        if ("momentum" in event) {
            return event.momentum === true;
        }
        // Each axis rounds on its own, so the larger one is the size.
        const size = Math.max(Math.abs(deltaX), Math.abs(deltaY));
        const time = event.timeStamp;
        const newGesture = time - this.lastTime > GESTURE_GAP_MS ||
            deltaX * this.lastX + deltaY * this.lastY < 0;
        this.lastTime = time;
        this.lastX = deltaX;
        this.lastY = deltaY;
        if (newGesture) {
            this.restart(size, time);
            return false;
        }
        if (size > this.base + JITTER) {
            if (++this.rises >= RISING_EVENTS) {
                this.restart(size, time);
            }
            return this.momentum;
        }
        this.rises = 0;
        const longestHold = (HOLD_MARGIN * 1000) / (SLOWEST_DECAY * size);
        if (size < this.base) {
            this.falls++;
            this.base = size;
            this.heldSince = time;
        }
        else if (time - this.heldSince >
            Math.max(SHORTEST_HOLD_MS, longestHold)) {
            this.restart(size, time);
        }
        if (this.falls >= FALLING_EVENTS &&
            size <= this.peak - Math.max(2 * JITTER, FALL_FROM_PEAK * this.peak)) {
            this.momentum = true;
        }
        return this.momentum;
    }
    restart(size, time) {
        this.base = this.peak = size;
        this.falls = this.rises = 0;
        this.heldSince = time;
        this.momentum = false;
    }
}


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FocusSessionState: () => (/* binding */ FocusSessionState),
/* harmony export */   KeyboardInteractions: () => (/* binding */ KeyboardInteractions)
/* harmony export */ });
/* harmony import */ var _keyMap__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(19);
/* harmony import */ var _semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(13);
/* harmony import */ var _textInputProxy__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(20);



/**
 * Defaults suppressed while typing (scroll/navigate/submit). Tab is traversal's; proxy
 * Space returns earlier as a printable.
 */
const EDITING_NAV_CODES = new Set([
    "Space",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Backspace",
    "Delete",
    "Home",
    "End",
    "Enter",
    "NumpadEnter",
]);
/** A keystroke that types a character (not a Ctrl/Cmd shortcut). */
function isPrintable(event) {
    return event.key.length === 1 && !event.ctrlKey && !event.metaKey;
}
function isArrowKey(key) {
    return (key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up || key === _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down);
}
/**
 * Alt/Ctrl/Meta arrows are browser/OS shortcuts (Alt+Left = back, Cmd+Arrow, etc.).
 * Shift is allowed: it is the spatial-navigation chord in Vivaldi/Opera.
 */
function hasShortcutModifier(event) {
    return event.altKey || event.ctrlKey || event.metaKey;
}
/**
 * Tracks the relationship between DOM focus inside this Rive focus domain (canvas or semantic overlay)
 * and Rive's internal focus for the current focus session.
 *
 * NotFocused   — DOM focus left the domain, Rive released focus internally, or Tab walked
 *                off the end of the tree. Keyboard input isn't ours, so Tab is ignored and
 *                reaches the next page element.
 * EntryPending — DOM focus is inside the domain but Rive holds no node yet, so the next Tab
 *                enters the focus tree. Set by pointer focus on the canvas, by assistive technology (AT) focus landing
 *                in the overlay, and by keyboard focus whose entry attempt found no eligible node.
 * RiveFocused  — a Rive node holds focus. Tab/Shift+Tab route to the Rive focus manager and stay
 *                inside the domain until either Rive reports focus ended (pollFocusState) or
 *                Tab walks off the edge of the tree (focusNext()/focusPrevious() returns false and
 *                Rive no longer holds focus).
 *
 * Keyboard focus on the canvas enters the tree immediately: onCanvasFocus infers direction from
 * where focus came from and goes straight to RiveFocused when a node accepts.
 */
var FocusSessionState;
(function (FocusSessionState) {
    FocusSessionState["NotFocused"] = "notFocused";
    FocusSessionState["EntryPending"] = "entryPending";
    FocusSessionState["RiveFocused"] = "riveFocused";
})(FocusSessionState || (FocusSessionState = {}));
/**
 * Manages keyboard and DOM focus interactions for Rive's focus domain (<canvas>, semantic
 * overlay, text input proxy). Owns the proxy and the text input session state.
 * Because keyboard events can apply on either part of the domain, we need to track what events we should
 * handle/intercept, and when to release focus back to the page outside of the domain.
 *
 * Tracks the canvas focus session state (focusSessionState) and routes
 * Tab/Shift+Tab to the Rive state machine's focus manager. Exposes shared
 * state as properties so the Rive render loop can read them directly.
 */
class KeyboardInteractions {
    constructor({ canvas, stateMachine, hasFocusNodes, getOverlayElement, onInput, }) {
        this.focusSessionState = FocusSessionState.NotFocused;
        /** Whether the canvas currently has browser DOM focus. */
        this.canvasHasFocus = false;
        /** After Tab exits the last Rive node, ignore keydowns until focus re-enters the focus domain. */
        this.focusDomainReleased = false;
        /** Overlay element currently wired with focusin/keydown listeners, if any. */
        this.currentOverlayElement = null;
        /** Codes whose keydown an overlay widget took, so their keyup is skipped too. */
        this.claimedKeyCodes = new Set();
        this.textInputSessionActive = false;
        /**
         * The proxy is always empty: copy Rive's selection; always preventDefault.
         */
        this.onCopy = (event) => {
            event.preventDefault();
            const selected = this.mainSm.selectedText();
            if (selected)
                event.clipboardData?.setData("text/plain", selected);
        };
        /**
         * Handles the canvas gaining browser focus. The behavior differs based on how focus was gained -
         *
         * Pointer-driven focus: the canvas now has focus but Rive holds nothing yet, so we move to EntryPending — this lets the
         * next Tab enter the focus tree even when the focus is pointer-driven
         *
         * Keyboard-driven focus: we enter the Rive focus tree immediately once canvas gains focus.
         * The direction is inferred from where focus came from: an element before the canvas in DOM order
         * means a forward Tab (focusNext), one after means a Shift+Tab (focusPrevious). :focus-visible
         * gates this so a click doesn't yank Rive focus to the first node on the focus event itself.
         */
        this.onCanvasFocus = (event) => {
            this.onInput();
            this.syncOverlayListener();
            this.canvasHasFocus = true;
            this.focusDomainReleased = false;
            if (this.isInFocusDomain(event.relatedTarget) ||
                !this.hasFocusNodes ||
                this.mainSm.focusState().hasFocus) {
                return;
            }
            this.focusSessionState = FocusSessionState.EntryPending;
            // Pointer focus waits for the user's next Tab (handled in onKeyDown). Keyboard focus enters now.
            if (!this.isKeyboardDrivenFocus())
                return;
            const forward = this.cameFromBeforeCanvas(event.relatedTarget);
            if (forward ? this.mainSm.focusNext() : this.mainSm.focusPrevious()) {
                this.focusSessionState = FocusSessionState.RiveFocused;
            }
        };
        /**
         * Marks internal state that the canvas has lost DOM focus. Do not actually clear
         * Rive focus though if:
         * 1. DOM focus is still within Rive domain (i.e., semantic overlay)
         * 2. Document just lost focus (i.e. tab switching)
         *
         * When we're not in either of those buckets, it's safe to call `clearFocus()` on the SMI.
         */
        this.onCanvasBlur = (event) => {
            this.onInput();
            // Must stay before the state reset because beginTextInputSession sets the session state and
            // then focuses the proxy, which synchronously blurs the canvas.
            if (this.inputProxy.owns(event.relatedTarget))
                return;
            this.focusSessionState = FocusSessionState.NotFocused;
            this.canvasHasFocus = false;
            if (this.blurStaysWithRive(event.relatedTarget))
                return;
            this.mainSm.clearFocus();
        };
        /**
         * Assistive technology (AT) focus landing inside the overlay is DOM focus inside the Rive focus domain, so open a
         * session even when no Rive node holds focus yet. shouldRiveHandleKeyEvent treats NotFocused
         * as authoritative, so without this the overlay's Tab keydowns reach onKeyDown and get dropped
         * at that gate — the browser would move focus out of Rive instead of to the next focus node.
         */
        this.onOverlayFocusIn = (event) => {
            if (!this.isInOverlay(event.target))
                return;
            this.onInput();
            this.focusDomainReleased = false;
            if (!this.hasFocusNodes)
                return;
            if (this.focusSessionState !== FocusSessionState.NotFocused)
                return;
            this.focusSessionState = this.mainSm.focusState().hasFocus
                ? FocusSessionState.RiveFocused
                : FocusSessionState.EntryPending;
        };
        /** Overlay listeners attach lazily, so the first focusin only ever lands here. */
        this.onFocusDomainHostFocusIn = (event) => {
            this.syncOverlayListener();
            this.onOverlayFocusIn(event);
            // Focus entering the proxy re-enters the focus domain, so clear any earlier Tab-out
            // release, or onKeyDown would drop the session's keystrokes.
            if (this.inputProxy.owns(event.target)) {
                this.focusDomainReleased = false;
            }
        };
        /**
         * Handles keydown events in the Rive focus domain. We route certain keys to different functions, with the following
         * fallback behavior:
         * 1. Tab/Shift+Tab - check if keyInput() takes this key, if not, call focusNext/Previous traversal if there are focus nodes
         * 2. Check - if a semantic overlay element's key handler claimed the event, don't intercept the key event further
         * 3. Send key to `keyInput()` on Rive state machine if applicable.
         * 4. If the keyInput returned false, and the key is directional arrow keys, call directional focus methods on state machine
         * 5. Printables: in a session the proxy's input event supplies text; otherwise textInput().
         *    A printable fires both keyInput and textInput even if a listener claims it.
         * @param event KeyboardEvent
         * @returns void
         */
        this.onKeyDown = (event) => {
            this.onInput();
            this.syncOverlayListener();
            // Keys that are part of an IME composition belong to the IME (candidate
            // navigation, commit). Safari reports the first one as keyCode 229 with
            // isComposing still false.
            if (event.isComposing || event.keyCode === 229)
                return;
            // After Tab exits the last Rive node, ignore keys until focus re-enters the focus domain.
            if (this.focusDomainReleased)
                return;
            if (!this.shouldRiveHandleKeyEvent(event))
                return;
            if (event.key === "Tab" && this.hasFocusNodes) {
                // Tab listeners are matched per phase (down/repeat/up), as in the editor, so
                // each event is offered on its own; one that isn't claimed traverses.
                if (this.mainSm.focusState().hasFocus &&
                    this.mainSm.keyInput(_keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.tab, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat)) {
                    event.preventDefault();
                    return;
                }
                const forward = !event.shiftKey;
                const focusMoved = forward ? this.mainSm.focusNext() : this.mainSm.focusPrevious();
                const focusState = this.mainSm.focusState();
                // focusMoved is false both at a Stop edge (focus stays put) and after walking off
                // the tree (focus cleared), so hasFocus discerns Stop edge from Rive releasing focus
                if (focusMoved || focusState.hasFocus) {
                    // A Rive node holds focus — keep trapping Tab inside Rive.
                    this.focusSessionState = FocusSessionState.RiveFocused;
                    event.preventDefault();
                }
                else {
                    // No more traversable nodes — release Tab to the page.
                    if (document.activeElement !== this.canvas &&
                        this.isInFocusDomain(document.activeElement)) {
                        // The browser's default Tab starts from the focused element; from an overlay element,
                        // the nearest stop backward is the canvas itself. Start it from the
                        // canvas instead, so a Shift+Tab goes to the proper element before Rive.
                        this.canvas.focus({ preventScroll: true });
                    }
                    this.focusSessionState = FocusSessionState.NotFocused;
                    this.focusDomainReleased = true;
                    this.canvasHasFocus = false;
                }
                this.syncOverlayListener();
                return;
            }
            // A semantic overlay widget (roving radio/tab group, slider, Enter/Space activation)
            // already acted on this key at its target, so don't act on it twice.
            if ((0,_semantics_claimedKeyEvents__WEBPACK_IMPORTED_MODULE_1__.isKeyEventClaimed)(event)) {
                this.claimedKeyCodes.add(event.code);
                return;
            }
            // A new unclaimed press: drop any claim whose keyup never arrived.
            this.claimedKeyCodes.delete(event.code);
            const fromProxy = this.textInputSessionActive && this.inputProxy.owns(event.target);
            const expectsKeyboardInput = this.mainSm.focusState().expectsKeyboardInput;
            // The focused node gets first refusal (a TextInput's caret, or a keyboard listener
            // on that key). Keys with no Rive equivalent map to null and aren't dispatched.
            const key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            let consumed = key !== null &&
                this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), true, event.repeat);
            // An arrow key with no consumed key input moves focus spatially. While a Rive node holds focus,
            // arrows never scroll the page
            if (!consumed && key !== null && isArrowKey(key) && !hasShortcutModifier(event)) {
                consumed =
                    this.focusInDirection(key) || this.mainSm.focusState().hasFocus;
            }
            if (isPrintable(event)) {
                // During a session the printable must reach the proxy: its input event is the
                // (IME- and dead-key-correct) text source, and C++ inserts nothing from keyInput.
                if (fromProxy)
                    return;
                // Session live but focus elsewhere in Rive: refocus the proxy so the default inserts there.
                if (this.textInputSessionActive && this.isInFocusDomain(event.target)) {
                    this.inputProxy.focus();
                    return;
                }
                if (!this.textInputSessionActive && expectsKeyboardInput) {
                    this.mainSm.textInput(event.key);
                }
            }
            // Rive consumed it, or an unmodified editing key while typing (would scroll/submit).
            const typing = fromProxy || expectsKeyboardInput;
            if (consumed ||
                (typing && !hasShortcutModifier(event) && EDITING_NAV_CODES.has(event.code))) {
                event.preventDefault();
            }
        };
        this.onKeyUp = (event) => {
            this.onInput();
            if (event.isComposing || event.keyCode === 229)
                return;
            if (this.claimedKeyCodes.delete(event.code))
                return;
            if (this.focusSessionState === FocusSessionState.NotFocused)
                return;
            const key = (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.keyboardEventToRiveKey)(event);
            if (key === null)
                return;
            this.mainSm.keyInput(key, (0,_keyMap__WEBPACK_IMPORTED_MODULE_0__.modifiersFromEvent)(event), false, false);
        };
        this.canvas = canvas;
        this.onInput = onInput ?? (() => { });
        this.mainSm = stateMachine;
        this.hasFocusNodes = hasFocusNodes;
        this.getOverlayElement = getOverlayElement;
        this.focusDomainHost = canvas.parentElement ?? document;
        canvas.addEventListener("focus", this.onCanvasFocus);
        canvas.addEventListener("blur", this.onCanvasBlur);
        canvas.addEventListener("keydown", this.onKeyDown);
        canvas.addEventListener("keyup", this.onKeyUp);
        this.focusDomainHost.addEventListener("focusin", this.onFocusDomainHostFocusIn);
        this.syncOverlayListener();
        this.inputProxy = new _textInputProxy__WEBPACK_IMPORTED_MODULE_2__.TextInputProxy({
            container: canvas.parentElement ?? document.body,
            canvas,
            textInput: (text) => {
                this.onInput();
                return this.mainSm.textInput(text);
            },
            // Proxy keystrokes go through the same handlers as the canvas.
            onKeyDown: this.onKeyDown,
            onKeyUp: this.onKeyUp,
            onCopy: this.onCopy,
            onBlur: (relatedTarget) => this.handleProxyBlur(relatedTarget),
        });
    }
    isTextInputSessionActive() {
        return this.textInputSessionActive;
    }
    /** Session active and the proxy holds DOM focus. */
    isEditingHostFocused() {
        return this.textInputSessionActive && this.inputProxy.hasDomFocus();
    }
    /** @param focusProxy move DOM focus to the proxy; false leaves it where it is. */
    beginTextInputSession(focusProxy) {
        this.textInputSessionActive = true;
        this.focusSessionState = FocusSessionState.RiveFocused;
        if (focusProxy)
            this.inputProxy.focus();
    }
    /** @param fromBlur focus is already leaving; don't park it on the canvas. */
    endTextInputSession(fromBlur = false) {
        if (!this.textInputSessionActive)
            return;
        this.textInputSessionActive = false;
        this.inputProxy.endSession();
        if (fromBlur || !this.inputProxy.hasDomFocus())
            return;
        // Nothing took DOM focus from the proxy (e.g. semantics is off). Park it on the
        // canvas so keys keep reaching Rive; onCanvasFocus ignores focus from the input proxy.
        this.canvas.focus({ preventScroll: true });
    }
    /** Must run synchronously in the pointer gesture or mobile keyboards won't open. */
    summonForPointer() {
        if (this.textInputSessionActive)
            this.inputProxy.focus();
        else
            this.beginTextInputSession(true);
    }
    /** The text-input proxy, for the semantics layer to decorate while editing. */
    get editingHost() {
        return this.inputProxy;
    }
    handleProxyBlur(relatedTarget) {
        this.onInput();
        // Teardown already in progress (endTextInputSession blurred the proxy).
        if (!this.textInputSessionActive)
            return;
        // Still in Rive or the document blurred: keep the session (pollFocusState tears down).
        if (this.blurStaysWithRive(relatedTarget))
            return;
        // Blurred out of Rive entirely: release C++ focus and end the session.
        this.mainSm.clearFocus();
        this.endTextInputSession(true);
        this.focusSessionState = FocusSessionState.NotFocused;
    }
    /**
     * Set the FocusSessionState. Useful for invoking a Rive "blur" without actually blurring from the <canvas>. This
     * helps put the DOM focus state on the canvas rather than the <body>, so the user doesn't lose the spot in page navigation
     *
     * @param state FocusSessionState enum
     */
    setFocusSessionState(state) {
        this.focusSessionState = state;
    }
    /**
     * Called by pollFocusState on the Rive instance when it observes hasFocus=true. Rive acquired
     * focus internally (e.g. via a listener action or state transition) without a DOM focus event,
     * so mark the session RiveFocused. This cannot resurrect a session that a DOM blur ended,
     * because onCanvasBlur clears Rive's focus alongside it.
     */
    notifyRiveFocused() {
        this.focusSessionState = FocusSessionState.RiveFocused;
    }
    /** Blur into the focus domain, or the whole document losing focus (tab/window switch). */
    blurStaysWithRive(relatedTarget) {
        return (this.isInFocusDomain(relatedTarget) ||
            (relatedTarget === null && !document.hasFocus()));
    }
    /** Arrow keys map to directional focus; anything else is not a focus move. */
    focusInDirection(key) {
        switch (key) {
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.left:
                return this.mainSm.focusLeft();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.right:
                return this.mainSm.focusRight();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.up:
                return this.mainSm.focusUp();
            case _keyMap__WEBPACK_IMPORTED_MODULE_0__.Key.down:
                return this.mainSm.focusDown();
            default:
                return false;
        }
    }
    /**
     * Determine if Rive should handle keyboard input. If session state is `NotFocused` - no.
     * DOM focus stays parked on the canvas after Rive releases focus internally, and that Tab
     * has to reach the page rather than re-enter the tree.
     *
     * Otherwise, the event still has to belong to Rive:
     * 1. If the current DOM focus is in Rive domain (canvas or semantic overlay)
     * 2. If the target for the key input is for the semantic overlay, or the canvas
     */
    shouldRiveHandleKeyEvent(event) {
        if (this.focusSessionState === FocusSessionState.NotFocused)
            return false;
        const inFocusDomain = this.isInFocusDomain(document.activeElement) ||
            this.isInOverlay(event.target);
        const eventOnCanvas = event.target === this.canvas;
        return inFocusDomain || this.canvasHasFocus || eventOnCanvas;
    }
    /** DOM that counts as inside Rive for focus: canvas, overlay subtree, text-input proxy. */
    isInFocusDomain(target) {
        if (target === this.canvas)
            return true;
        if (this.inputProxy.owns(target))
            return true;
        return this.isInOverlay(target);
    }
    /** Overlay only (excludes the canvas) — the accessibility overlay subtree. */
    isInOverlay(target) {
        if (!(target instanceof Node))
            return false;
        return this.getOverlayElement?.()?.contains(target) ?? false;
    }
    syncOverlayListener() {
        const nextOverlayElement = this.getOverlayElement?.() ?? null;
        if (nextOverlayElement === this.currentOverlayElement)
            return;
        this.currentOverlayElement?.removeEventListener("focusin", this.onOverlayFocusIn);
        this.currentOverlayElement?.removeEventListener("keydown", this.onKeyDown);
        this.currentOverlayElement?.removeEventListener("keyup", this.onKeyUp);
        this.currentOverlayElement = nextOverlayElement;
        this.currentOverlayElement?.addEventListener("focusin", this.onOverlayFocusIn);
        // Bubble phase, so a semantic widget's own key handler runs first and can claim
        // the key via claimKeyEvent (see onKeyDown).
        this.currentOverlayElement?.addEventListener("keydown", this.onKeyDown);
        this.currentOverlayElement?.addEventListener("keyup", this.onKeyUp);
    }
    /**
     * Whether the canvas currently matches :focus-visible — the browser's heuristic for keyboard-
     * (vs pointer-) driven focus. For older browser versions that don't support this selector, return false
     * so that we don't incorrectly assume pointer vs keyboard focus. Next tab would enter the focus tree in those edge cases.
     */
    isKeyboardDrivenFocus() {
        try {
            return this.canvas.matches(":focus-visible");
        }
        catch {
            return false;
        }
    }
    cameFromBeforeCanvas(from) {
        if (!from)
            return true;
        const position = this.canvas.compareDocumentPosition(from);
        if (position & Node.DOCUMENT_POSITION_PRECEDING)
            return true;
        if (position & Node.DOCUMENT_POSITION_FOLLOWING)
            return false;
        return true;
    }
    cleanup() {
        this.canvas.removeEventListener("focus", this.onCanvasFocus);
        this.canvas.removeEventListener("blur", this.onCanvasBlur);
        this.canvas.removeEventListener("keydown", this.onKeyDown);
        this.canvas.removeEventListener("keyup", this.onKeyUp);
        this.claimedKeyCodes.clear();
        this.focusDomainHost.removeEventListener("focusin", this.onFocusDomainHostFocusIn);
        this.currentOverlayElement?.removeEventListener("focusin", this.onOverlayFocusIn);
        this.currentOverlayElement?.removeEventListener("keydown", this.onKeyDown);
        this.currentOverlayElement?.removeEventListener("keyup", this.onKeyUp);
        // Removing a focused element drops focus to <body> with no blur; park on the canvas.
        if (this.inputProxy.hasDomFocus()) {
            this.canvas.focus({ preventScroll: true });
        }
        this.inputProxy.cleanup();
        this.textInputSessionActive = false;
    }
}


/***/ }),
/* 19 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Key: () => (/* binding */ Key),
/* harmony export */   KeyModifiers: () => (/* binding */ KeyModifiers),
/* harmony export */   keyboardEventToRiveKey: () => (/* binding */ keyboardEventToRiveKey),
/* harmony export */   modifiersFromEvent: () => (/* binding */ modifiersFromEvent)
/* harmony export */ });
/*
 * Maps DOM keyboard events to the GLFW-style key codes and modifier bitmask
 * that StateMachineInstance.keyInput() expects. Values mirror `enum class Key`
 * and `enum class KeyModifiers` in rive-runtime focusable.hpp;
 * they are stable GLFW codes, so they live here as constants instead of an
 * embind enum.
 */
const Key = {
    space: 32,
    apostrophe: 39, // '
    comma: 44, // ,
    minus: 45, // -
    period: 46, // .
    slash: 47, // /
    key0: 48,
    key1: 49,
    key2: 50,
    key3: 51,
    key4: 52,
    key5: 53,
    key6: 54,
    key7: 55,
    key8: 56,
    key9: 57,
    semicolon: 59, // ;
    equal: 61, // =
    a: 65,
    b: 66,
    c: 67,
    d: 68,
    e: 69,
    f: 70,
    g: 71,
    h: 72,
    i: 73,
    j: 74,
    k: 75,
    l: 76,
    m: 77,
    n: 78,
    o: 79,
    p: 80,
    q: 81,
    r: 82,
    s: 83,
    t: 84,
    u: 85,
    v: 86,
    w: 87,
    x: 88,
    y: 89,
    z: 90,
    leftBracket: 91, // [
    backslash: 92, // \
    rightBracket: 93, // ]
    graveAccent: 96, // `
    world1: 161, // non-US #1
    world2: 162, // non-US #2
    escape: 256,
    enter: 257,
    tab: 258,
    backspace: 259,
    insert: 260,
    deleteKey: 261,
    right: 262,
    left: 263,
    down: 264,
    up: 265,
    pageUp: 266,
    pageDown: 267,
    home: 268,
    end: 269,
    capsLock: 280,
    scrollLock: 281,
    numLock: 282,
    printScreen: 283,
    pause: 284,
    f1: 290,
    f2: 291,
    f3: 292,
    f4: 293,
    f5: 294,
    f6: 295,
    f7: 296,
    f8: 297,
    f9: 298,
    f10: 299,
    f11: 300,
    f12: 301,
    f13: 302,
    f14: 303,
    f15: 304,
    f16: 305,
    f17: 306,
    f18: 307,
    f19: 308,
    f20: 309,
    f21: 310,
    f22: 311,
    f23: 312,
    f24: 313,
    f25: 314,
    kp0: 320,
    kp1: 321,
    kp2: 322,
    kp3: 323,
    kp4: 324,
    kp5: 325,
    kp6: 326,
    kp7: 327,
    kp8: 328,
    kp9: 329,
    kpDecimal: 330,
    kpDivide: 331,
    kpMultiply: 332,
    kpSubtract: 333,
    kpAdd: 334,
    kpEnter: 335,
    kpEqual: 336,
    leftShift: 340,
    leftControl: 341,
    leftAlt: 342,
    leftSuper: 343,
    rightShift: 344,
    rightControl: 345,
    rightAlt: 346,
    rightSuper: 347,
    menu: 348,
};
const KeyModifiers = {
    none: 0,
    shift: 1 << 0,
    ctrl: 1 << 1,
    alt: 1 << 2,
    meta: 1 << 3,
};
// Physical key (KeyboardEvent.code) to Rive key, by US-QWERTY position.
const CODE_TO_KEY = {
    // Modifiers are keys too (the editor sends them), and are also in the bitmask.
    ShiftLeft: Key.leftShift,
    ShiftRight: Key.rightShift,
    ControlLeft: Key.leftControl,
    ControlRight: Key.rightControl,
    AltLeft: Key.leftAlt,
    AltRight: Key.rightAlt,
    MetaLeft: Key.leftSuper,
    MetaRight: Key.rightSuper,
    KeyA: Key.a,
    KeyB: Key.b,
    KeyC: Key.c,
    KeyD: Key.d,
    KeyE: Key.e,
    KeyF: Key.f,
    KeyG: Key.g,
    KeyH: Key.h,
    KeyI: Key.i,
    KeyJ: Key.j,
    KeyK: Key.k,
    KeyL: Key.l,
    KeyM: Key.m,
    KeyN: Key.n,
    KeyO: Key.o,
    KeyP: Key.p,
    KeyQ: Key.q,
    KeyR: Key.r,
    KeyS: Key.s,
    KeyT: Key.t,
    KeyU: Key.u,
    KeyV: Key.v,
    KeyW: Key.w,
    KeyX: Key.x,
    KeyY: Key.y,
    KeyZ: Key.z,
    Digit0: Key.key0,
    Digit1: Key.key1,
    Digit2: Key.key2,
    Digit3: Key.key3,
    Digit4: Key.key4,
    Digit5: Key.key5,
    Digit6: Key.key6,
    Digit7: Key.key7,
    Digit8: Key.key8,
    Digit9: Key.key9,
    Numpad0: Key.kp0,
    Numpad1: Key.kp1,
    Numpad2: Key.kp2,
    Numpad3: Key.kp3,
    Numpad4: Key.kp4,
    Numpad5: Key.kp5,
    Numpad6: Key.kp6,
    Numpad7: Key.kp7,
    Numpad8: Key.kp8,
    Numpad9: Key.kp9,
    NumpadDecimal: Key.kpDecimal,
    NumpadDivide: Key.kpDivide,
    NumpadMultiply: Key.kpMultiply,
    NumpadSubtract: Key.kpSubtract,
    NumpadAdd: Key.kpAdd,
    NumpadEnter: Key.kpEnter,
    NumpadEqual: Key.kpEqual,
    Minus: Key.minus,
    Equal: Key.equal,
    BracketLeft: Key.leftBracket,
    BracketRight: Key.rightBracket,
    Backslash: Key.backslash,
    Semicolon: Key.semicolon,
    Quote: Key.apostrophe,
    Backquote: Key.graveAccent,
    Comma: Key.comma,
    Period: Key.period,
    Slash: Key.slash,
    IntlBackslash: Key.world1,
    IntlRo: Key.world2,
    Space: Key.space,
    Enter: Key.enter,
    Tab: Key.tab,
    Backspace: Key.backspace,
    Insert: Key.insert,
    Delete: Key.deleteKey,
    Escape: Key.escape,
    ArrowRight: Key.right,
    ArrowLeft: Key.left,
    ArrowDown: Key.down,
    ArrowUp: Key.up,
    PageUp: Key.pageUp,
    PageDown: Key.pageDown,
    Home: Key.home,
    End: Key.end,
    CapsLock: Key.capsLock,
    ScrollLock: Key.scrollLock,
    NumLock: Key.numLock,
    PrintScreen: Key.printScreen,
    Pause: Key.pause,
    ContextMenu: Key.menu,
    F1: Key.f1,
    F2: Key.f2,
    F3: Key.f3,
    F4: Key.f4,
    F5: Key.f5,
    F6: Key.f6,
    F7: Key.f7,
    F8: Key.f8,
    F9: Key.f9,
    F10: Key.f10,
    F11: Key.f11,
    F12: Key.f12,
    F13: Key.f13,
    F14: Key.f14,
    F15: Key.f15,
    F16: Key.f16,
    F17: Key.f17,
    F18: Key.f18,
    F19: Key.f19,
    F20: Key.f20,
    F21: Key.f21,
    F22: Key.f22,
    F23: Key.f23,
    F24: Key.f24,
    F25: Key.f25,
};
// Unshifted characters (event.key, lowercased) that name a Rive key.
const CHAR_TO_KEY = (() => {
    const map = {
        " ": Key.space,
        "'": Key.apostrophe,
        ",": Key.comma,
        "-": Key.minus,
        ".": Key.period,
        "/": Key.slash,
        ";": Key.semicolon,
        "=": Key.equal,
        "[": Key.leftBracket,
        "\\": Key.backslash,
        "]": Key.rightBracket,
        "`": Key.graveAccent,
    };
    for (let c = 0; c < 26; c++)
        map[String.fromCharCode(97 + c)] = Key.a + c;
    for (let d = 0; d <= 9; d++)
        map[String(d)] = Key.key0 + d;
    return map;
})();
// Non-printable event.key values; each shares its name with its code.
const NAMED_KEYS = new Set([
    "Enter",
    "Tab",
    "Backspace",
    "Insert",
    "Delete",
    "Escape",
    "ArrowRight",
    "ArrowLeft",
    "ArrowDown",
    "ArrowUp",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    "CapsLock",
    "ScrollLock",
    "NumLock",
    "PrintScreen",
    "Pause",
    "ContextMenu",
    ...Array.from({ length: 25 }, (_, i) => `F${i + 1}`),
]);
/**
 * Maps a KeyboardEvent to a Rive key, or null if Rive has no equivalent.
 *
 * Resolves the logical key: what the user's layout labels the key, ignoring
 * Shift, so a listener on "A" fires on AZERTY's A too. `event.key` is preferred;
 * `event.code` is the fallback when `key` isn't a plain unshifted character
 * (shifted symbols, Option/AltGr output, non-Latin letters, dead keys).
 * Digit-row and numpad keys skip the character lookup so AZERTY's digit row
 * still reports digits and numpad digits stay distinct from the digit row.
 */
function keyboardEventToRiveKey(event) {
    const { code, key } = event;
    if (NAMED_KEYS.has(key)) {
        // NumpadEnter reports key "Enter"; keep it distinct.
        return code === "NumpadEnter" ? Key.kpEnter : CODE_TO_KEY[key] ?? null;
    }
    if (!code.startsWith("Digit") && !code.startsWith("Numpad") && key) {
        const fromChar = CHAR_TO_KEY[key.toLowerCase()];
        if (fromChar !== undefined)
            return fromChar;
    }
    return CODE_TO_KEY[code] ?? null;
}
function modifiersFromEvent(event) {
    let modifiers = KeyModifiers.none;
    if (event.shiftKey)
        modifiers |= KeyModifiers.shift;
    if (event.ctrlKey)
        modifiers |= KeyModifiers.ctrl;
    if (event.altKey)
        modifiers |= KeyModifiers.alt;
    if (event.metaKey)
        modifiers |= KeyModifiers.meta;
    return modifiers;
}


/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextInputProxy: () => (/* binding */ TextInputProxy)
/* harmony export */ });
/* harmony import */ var _canvasOffset__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(14);

// 16px: the smallest font size at which iOS Safari doesn't zoom on focus
const FONT_SIZE_PX = 16;
/** Capture-critical attributes decorate() must not touch. */
const PROTECTED_ATTRS = new Set([
    "type",
    "value",
    "style",
    "tabindex",
    "autocapitalize",
    "autocomplete",
    "autocorrect",
    "spellcheck",
]);
/**
 * Invisible per-instance <input> capturing IME/dead-key/paste text; focusable inside a
 * gesture to raise mobile keyboards. Always empty: C++ owns value and caret. Decorated
 * for AT only while it holds DOM focus.
 */
class TextInputProxy {
    constructor(params) {
        // True between compositionstart/compositionend; we never commit mid-composition.
        this.composing = false;
        // Names set by decorate(), removed by resetDecoration().
        this.decoratedKeys = new Set();
        // Last written left/top, to skip no-op style writes.
        this.lastLeft = NaN;
        this.lastTop = NaN;
        /** Re-sync before input: the canvas may have scrolled since the session began. */
        this.reposition = () => this.positionOverCanvas();
        this.onCompositionStart = () => {
            this.composing = true;
        };
        this.onCompositionEnd = () => {
            this.composing = false;
            // The composed text is now committed in element.value; forward it here. A
            // trailing `input` event (order varies by browser) then sees an empty field.
            this.commit();
        };
        this.onInput = () => {
            if (this.composing)
                return;
            this.commit();
        };
        // An <input type=text> strips line breaks from its value, so forward the clipboard
        // text directly. Core's single-line fields strip them themselves.
        this.onPaste = (event) => {
            const text = event.clipboardData?.getData("text/plain");
            if (!text)
                return;
            event.preventDefault();
            this.params.textInput(text.replace(/\r\n?/g, "\n"));
        };
        this.onBlur = (event) => {
            this.params.onBlur(event.relatedTarget);
        };
        this.params = params;
        this.element = this.createElement();
        this.positionOverCanvas();
        // Order vs. the overlay is unspecified; fine, Tab release starts from the canvas.
        this.params.container.appendChild(this.element);
    }
    // Registered first so it runs before the key handler inserts or moves the caret.
    listeners() {
        return [
            ["keydown", this.reposition],
            ["beforeinput", this.reposition],
            ["keydown", this.params.onKeyDown],
            ["keyup", this.params.onKeyUp],
            ["input", this.onInput],
            ["compositionstart", this.onCompositionStart],
            ["compositionend", this.onCompositionEnd],
            ["paste", this.onPaste],
            ["copy", this.params.onCopy],
            ["blur", this.onBlur],
        ];
    }
    createElement() {
        const el = document.createElement("input");
        el.type = "text";
        // Focusable but never in native tab order (Rive drives traversal synthetically),
        // and invisible without display:none (which would forbid focus).
        el.tabIndex = -1;
        el.setAttribute("aria-hidden", "true");
        // Always empty, so autocapitalize/autocorrect would misfire.
        el.setAttribute("autocapitalize", "off");
        el.setAttribute("autocomplete", "off");
        el.setAttribute("autocorrect", "off");
        el.spellcheck = false;
        // Over the canvas (not display:none) so iOS doesn't scroll-jump on keyboard open.
        // font-size must stay 16px or iOS Safari zooms on focus.
        el.style.cssText =
            "position:absolute;width:1px;height:1px;padding:0;margin:0;border:0;" +
                "outline:none;opacity:0;background:transparent;color:transparent;" +
                "caret-color:transparent;overflow:hidden;resize:none;z-index:0;" +
                // Focused programmatically only; must not swallow clicks
                "pointer-events:none;" +
                `font-size:${FONT_SIZE_PX}px;line-height:1;`;
        for (const [type, listener] of this.listeners())
            el.addEventListener(type, listener);
        return el;
    }
    positionOverCanvas() {
        // Track the canvas (browsers scroll to the caret); clamp on-screen, one caret line box
        // (FONT_SIZE_PX) from the far edges, or the root scrolls to reveal it.
        let { top, left } = (0,_canvasOffset__WEBPACK_IMPORTED_MODULE_0__.canvasOffset)(this.params.canvas);
        if (window.innerHeight > 0) {
            const r = this.params.canvas.getBoundingClientRect();
            top += clamp(r.top, 0, window.innerHeight - FONT_SIZE_PX) - r.top;
            left += clamp(r.left, 0, window.innerWidth - FONT_SIZE_PX) - r.left;
        }
        if (left !== this.lastLeft) {
            this.element.style.left = `${left}px`;
            this.lastLeft = left;
        }
        if (top !== this.lastTop) {
            this.element.style.top = `${top}px`;
            this.lastTop = top;
        }
    }
    /**
     * Forward the field's text to Rive and clear it.
     *
     * TODO: iOS won't autorepeat Backspace in an empty field (needs a text mirror).
     * */
    commit() {
        const text = this.element.value;
        if (!text)
            return;
        this.element.value = "";
        this.params.textInput(text);
    }
    /** Clear any transient value and decoration. Does not blur the element. */
    endSession() {
        this.element.value = "";
        // Browsers fire compositionend on blur, but a stuck flag would drop every
        // keystroke of the next session.
        this.composing = false;
        // Also covers blur-out, which bypasses the overlay.
        this.resetDecoration();
    }
    /** Must be called synchronously inside a gesture on iOS to raise the keyboard. */
    focus() {
        // Reposition first: iOS scrolls the focused input into view when the keyboard opens.
        this.positionOverCanvas();
        this.element.focus({ preventScroll: true });
    }
    hasDomFocus() {
        return document.activeElement === this.element;
    }
    owns(target) {
        return target === this.element;
    }
    /** See EditingHost.decorate. */
    decorate(attrs) {
        // aria-hidden outranks every attribute set below, so it must come off before this
        // element can stand in as the accessible element for the focused node.
        this.element.removeAttribute("aria-hidden");
        for (const [name, value] of Object.entries(attrs)) {
            // Never override capture attrs.
            if (PROTECTED_ATTRS.has(name.toLowerCase()))
                continue;
            if (value === null) {
                this.element.removeAttribute(name);
                this.decoratedKeys.delete(name);
            }
            else {
                // Skip no-op writes: setting an attribute to the value it already has still
                // emits a mutation, and assistive tech is focused on this element mid-edit.
                if (this.element.getAttribute(name) !== value) {
                    this.element.setAttribute(name, value);
                }
                this.decoratedKeys.add(name);
            }
        }
    }
    /**
     * type=password for obscured fields so AT doesn't echo keys.
     * TODO: source "type" from Core, not semantics.
     */
    setSecure(secure) {
        const type = secure ? "password" : "text";
        if (this.element.type !== type)
            this.element.type = type;
    }
    /** Drop all decoration and return to the AT-invisible baseline. */
    resetDecoration() {
        this.setSecure(false);
        this.decoratedKeys.forEach((name) => this.element.removeAttribute(name));
        this.decoratedKeys.clear();
        this.element.setAttribute("aria-hidden", "true");
    }
    cleanup() {
        for (const [type, listener] of this.listeners()) {
            this.element.removeEventListener(type, listener);
        }
        this.element.remove();
    }
}
function clamp(v, min, max) {
    return Math.min(Math.max(v, min), Math.max(min, max));
}


/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GamepadInteractions: () => (/* binding */ GamepadInteractions)
/* harmony export */ });
/* harmony import */ var _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(22);

// Standard mapping: 17 buttons, 4 stick axes, plus triggers mirrored onto axes 4/5.
const STANDARD_BUTTON_COUNT = 17;
const STANDARD_STICK_AXIS_COUNT = 4;
const LEFT_TRIGGER_BUTTON = 6;
const RIGHT_TRIGGER_BUTTON = 7;
// Consecutive rejected batches before giving up on a state machine.
const MAX_SUBMIT_FAILURES = 3;
function zeros(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
        out.push(0);
    }
    return out;
}
function restState(pad) {
    return {
        deviceId: pad.deviceId,
        mapping: pad.mapping,
        buttons: zeros(pad.buttons.length),
        axes: zeros(pad.axes.length),
    };
}
function readNavigatorGamepads() {
    if (typeof navigator === "undefined" || !navigator.getGamepads) {
        return [];
    }
    try {
        return Array.prototype.slice.call(navigator.getGamepads());
    }
    catch {
        // Permissions-Policy or insecure-origin SecurityError.
        return [];
    }
}
function readButtons(pad, count) {
    const buttons = [];
    for (let i = 0; i < count; i++) {
        buttons.push(pad.buttons[i] ? pad.buttons[i].value : 0);
    }
    return buttons;
}
function toPadState(deviceId, pad) {
    if (pad.mapping !== "standard") {
        // Unknown layout: sent as reported, up to the core's caps.
        return {
            deviceId,
            mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Unknown,
            buttons: readButtons(pad, Math.min(pad.buttons.length, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_BUTTONS)),
            axes: pad.axes.slice(0, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GAMEPAD_MAX_AXES),
        };
    }
    const buttons = readButtons(pad, STANDARD_BUTTON_COUNT);
    const axes = [];
    for (let i = 0; i < STANDARD_STICK_AXIS_COUNT; i++) {
        axes.push(pad.axes[i] ?? 0);
    }
    axes.push(buttons[LEFT_TRIGGER_BUTTON], buttons[RIGHT_TRIGGER_BUTTON]);
    return { deviceId, mapping: _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadMappingKind.Standard, buttons, axes };
}
/**
 * Page-wide gamepad reader shared by every Rive instance: one `getGamepads()` per frame,
 * device ids allocated once (monotonic from 1, never reused), and a single window listener.
 */
class GamepadSource {
    constructor() {
        // One per subscribed instance; the window listener lives while any remain.
        this.connectListeners = new Set();
        this.hasPads = false;
        this.nextDeviceId = 1;
        this.slots = {};
        this.cachedTime = NaN;
        this.cached = [];
        this.onConnected = () => {
            this.hasPads = true;
            this.connectListeners.forEach((listener) => listener());
        };
    }
    subscribe(onConnected) {
        this.connectListeners.add(onConnected);
        if (this.connectListeners.size > 1 || typeof window === "undefined") {
            return;
        }
        window.addEventListener("gamepadconnected", this.onConnected);
        // The event doesn't re-fire for pads exposed before we started listening.
        this.hasPads = readNavigatorGamepads().some((pad) => !!pad);
    }
    unsubscribe(onConnected) {
        this.connectListeners.delete(onConnected);
        if (this.connectListeners.size > 0 || typeof window === "undefined") {
            return;
        }
        window.removeEventListener("gamepadconnected", this.onConnected);
        this.hasPads = false;
        this.cachedTime = NaN;
        this.cached = [];
    }
    /** A pad was connected at the last read, or has connected since. */
    get hasConnectedPads() {
        return this.hasPads;
    }
    /** Current pads; cached per rAF timestamp so instances share one read. */
    read(time) {
        if (!this.hasPads) {
            return [];
        }
        if (time === this.cachedTime) {
            return this.cached;
        }
        const pads = [];
        // Rebuilt each read so emptied slots drop out.
        const slots = {};
        const gamepads = readNavigatorGamepads();
        for (let i = 0; i < gamepads.length; i++) {
            const pad = gamepads[i];
            if (!pad || !pad.connected) {
                continue;
            }
            const prev = this.slots[pad.index];
            const slot = prev && prev.id === pad.id
                ? prev
                : { deviceId: this.nextDeviceId++, id: pad.id };
            slots[pad.index] = slot;
            pads.push(toPadState(slot.deviceId, pad));
        }
        this.slots = slots;
        this.hasPads = pads.length > 0;
        this.cachedTime = time;
        this.cached = pads;
        return pads;
    }
}
const gamepadSource = new GamepadSource();
/**
 * Per-Rive-instance gamepad bridge driving a single state machine. Tracks what that state
 * machine has been sent and submits only the difference, so after a pause it catches up
 * without duplicate connected events.
 */
class GamepadInteractions {
    constructor(params) {
        this.params = params;
        this.encoder = new _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadBatchEncoder();
        // deviceId -> values last sent to `stateMachine`.
        this.lastSentPads = new Map();
        this.submitFailures = 0;
        gamepadSource.subscribe(params.onPadConnected);
    }
    /** Whether pads need reading each frame: one is connected, or one still has to be disconnected. */
    get isPolling() {
        return (this.submitFailures < MAX_SUBMIT_FAILURES &&
            (gamepadSource.hasConnectedPads || this.lastSentPads.size > 0));
    }
    /**
     * Poll, diff and submit one batch. Call once per frame before advancing.
     * @returns true when a batch was sent to the state machine
     */
    handleGamepadInputs(time, stateMachine) {
        if (!stateMachine) {
            return false;
        }
        if (stateMachine !== this.stateMachine) {
            // A new state machine knows no devices yet; resend connected records.
            this.stateMachine = stateMachine;
            this.lastSentPads.clear();
            this.submitFailures = 0;
        }
        if (!this.isPolling) {
            return false;
        }
        let pads = gamepadSource.read(time);
        if (this.params.requireFocus && !this.params.isFocusWithin()) {
            // Keep devices connected but release everything they hold.
            pads = pads.map(restState);
        }
        this.encoder.begin();
        this.encodeDiff(pads);
        if (this.encoder.isEmpty) {
            return false;
        }
        if (stateMachine.submitGamepadsFromBuffer(this.encoder.end())) {
            this.submitFailures = 0;
            return true;
        }
        // The core stops at the first bad record, so resend connected records next
        // frame rather than updates for devices it may never have seen.
        this.lastSentPads.clear();
        if (++this.submitFailures >= MAX_SUBMIT_FAILURES) {
            console.error("[Rive] Gamepad input was rejected by the state machine " +
                `${MAX_SUBMIT_FAILURES} times in a row; gamepad input is disabled for it.`);
        }
        return false;
    }
    dispose() {
        this.stateMachine = undefined;
        this.lastSentPads.clear();
        gamepadSource.unsubscribe(this.params.onPadConnected);
    }
    /** Writes records that bring `lastSentPads` up to `pads`, updating it as it goes. */
    encodeDiff(pads) {
        const present = {};
        for (let i = 0; i < pads.length; i++) {
            const pad = pads[i];
            present[pad.deviceId] = true;
            let prev = this.lastSentPads.get(pad.deviceId);
            if (!prev) {
                // Connect at rest so inputs already held fire as updates.
                prev = restState(pad);
                this.encoder.connected(pad.deviceId, pad.mapping, prev.buttons, prev.axes);
                this.lastSentPads.set(pad.deviceId, prev);
            }
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Button, prev.buttons, pad.buttons);
            this.encodeChanges(pad.deviceId, _gamepadBatchEncoder__WEBPACK_IMPORTED_MODULE_0__.GamepadChangeKind.Axis, prev.axes, pad.axes);
        }
        this.lastSentPads.forEach((_, deviceId) => {
            if (!present[deviceId]) {
                this.encoder.disconnected(deviceId);
                this.lastSentPads.delete(deviceId);
            }
        });
    }
    encodeChanges(deviceId, kind, prev, next) {
        for (let i = 0; i < next.length; i++) {
            const value = next[i];
            if (value !== prev[i]) {
                this.encoder.update(deviceId, kind, i, value);
                prev[i] = value;
            }
        }
    }
}


/***/ }),
/* 22 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GAMEPAD_BATCH_VERSION: () => (/* binding */ GAMEPAD_BATCH_VERSION),
/* harmony export */   GAMEPAD_MAX_AXES: () => (/* binding */ GAMEPAD_MAX_AXES),
/* harmony export */   GAMEPAD_MAX_BUTTONS: () => (/* binding */ GAMEPAD_MAX_BUTTONS),
/* harmony export */   GamepadBatchEncoder: () => (/* binding */ GamepadBatchEncoder),
/* harmony export */   GamepadChangeKind: () => (/* binding */ GamepadChangeKind),
/* harmony export */   GamepadMappingKind: () => (/* binding */ GamepadMappingKind),
/* harmony export */   GamepadRecordType: () => (/* binding */ GamepadRecordType)
/* harmony export */ });
/** Must match `rive::kGamepadBatchWireVersion` (runtime/include/rive/input/gamepad_batch.hpp). */
const GAMEPAD_BATCH_VERSION = 2;
const GAMEPAD_MAX_BUTTONS = 32;
const GAMEPAD_MAX_AXES = 16;
// Byte sizes of the wire fields/records.
const VERSION_SIZE = 4; // u32
const VALUE_SIZE = 4; // f32 button/axis value
// type(1) + deviceId(4) + mapping(1) + nButtons(1) + nAxes(1) + padding(1); values follow
const CONNECTED_HEADER_SIZE = 9;
// type(1) + deviceId(4) + nChanges(1) + kind(1) + index(1) + value(4)
// Always 12B because we send one change per event, but we could revisit to send larger updates.
const UPDATE_RECORD_SIZE = 12;
// type(1) + deviceId(4)
const DISCONNECTED_RECORD_SIZE = 5;
/** C++ `rive::GamepadRecordType`. */
var GamepadRecordType;
(function (GamepadRecordType) {
    GamepadRecordType[GamepadRecordType["Connected"] = 0] = "Connected";
    GamepadRecordType[GamepadRecordType["Update"] = 1] = "Update";
    GamepadRecordType[GamepadRecordType["Disconnected"] = 2] = "Disconnected";
})(GamepadRecordType || (GamepadRecordType = {}));
/** C++ `rive::GamepadInputChangeKind`. */
var GamepadChangeKind;
(function (GamepadChangeKind) {
    GamepadChangeKind[GamepadChangeKind["Button"] = 0] = "Button";
    GamepadChangeKind[GamepadChangeKind["Axis"] = 1] = "Axis";
})(GamepadChangeKind || (GamepadChangeKind = {}));
/** C++ `rive::GamepadMappingKind`. */
var GamepadMappingKind;
(function (GamepadMappingKind) {
    GamepadMappingKind[GamepadMappingKind["Standard"] = 0] = "Standard";
    GamepadMappingKind[GamepadMappingKind["Unknown"] = 1] = "Unknown";
})(GamepadMappingKind || (GamepadMappingKind = {}));
/**
 * Builds buffer to send to the state machine for gamepad input connection/updates/disconnect.
 *
 * Each `update` record carries a single change: the core
 * applies and dispatches records in order, so N single-change records in one batch behave like
 * N separate submits.
 *
 * `end()` returns a view into a reused scratch buffer, valid until the next `begin()`.
 */
class GamepadBatchEncoder {
    constructor(initialCapacity = 256) {
        this.offset = 0;
        this.buffer = new ArrayBuffer(initialCapacity);
        this.view = new DataView(this.buffer);
        this.bytes = new Uint8Array(this.buffer);
    }
    begin() {
        this.offset = 0;
        this.ensure(VERSION_SIZE);
        this.writeU32(GAMEPAD_BATCH_VERSION);
    }
    /** True when no records were written since `begin()`. */
    get isEmpty() {
        return this.offset <= VERSION_SIZE;
    }
    /** Set up buffer size/initialized values for a connected device */
    connected(deviceId, mapping, buttonValues, axes) {
        const nButtons = Math.min(buttonValues.length, GAMEPAD_MAX_BUTTONS);
        const nAxes = Math.min(axes.length, GAMEPAD_MAX_AXES);
        this.ensure(CONNECTED_HEADER_SIZE + (nButtons + nAxes) * VALUE_SIZE);
        this.writeU8(GamepadRecordType.Connected);
        this.writeI32(deviceId);
        this.writeU8(mapping);
        this.writeU8(nButtons);
        this.writeU8(nAxes);
        this.writeU8(0); // padding
        for (let i = 0; i < nButtons; i++) {
            this.writeF32(buttonValues[i]);
        }
        for (let i = 0; i < nAxes; i++) {
            this.writeF32(axes[i]);
        }
    }
    /**  */
    update(deviceId, kind, index, value) {
        this.ensure(UPDATE_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Update);
        this.writeI32(deviceId);
        this.writeU8(1); // one change per record
        this.writeU8(kind);
        this.writeU8(index);
        this.writeF32(value);
    }
    disconnected(deviceId) {
        this.ensure(DISCONNECTED_RECORD_SIZE);
        this.writeU8(GamepadRecordType.Disconnected);
        this.writeI32(deviceId);
    }
    end() {
        return this.bytes.subarray(0, this.offset);
    }
    /** ---------------- Helper/private methods ---------------- */
    // The below write* methods write a value to the buffer and increment the offset position in our central buffer
    writeU8(value) {
        this.view.setUint8(this.offset, value);
        this.offset += 1;
    }
    writeU32(value) {
        this.view.setUint32(this.offset, value, true);
        this.offset += 4;
    }
    writeI32(value) {
        this.view.setInt32(this.offset, value, true);
        this.offset += 4;
    }
    writeF32(value) {
        this.view.setFloat32(this.offset, value, true);
        this.offset += 4;
    }
    // Increase the byte buffer size if necessary
    ensure(additional) {
        const required = this.offset + additional;
        if (required <= this.buffer.byteLength) {
            return;
        }
        let capacity = this.buffer.byteLength * 2;
        while (capacity < required) {
            capacity *= 2;
        }
        const grown = new ArrayBuffer(capacity);
        const grownBytes = new Uint8Array(grown);
        grownBytes.set(this.bytes.subarray(0, this.offset));
        this.buffer = grown;
        this.view = new DataView(grown);
        this.bytes = grownBytes;
    }
}


/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BLANK_URL: () => (/* binding */ BLANK_URL),
/* harmony export */   sanitizeUrl: () => (/* binding */ sanitizeUrl)
/* harmony export */ });
// Reference: https://github.com/braintree/sanitize-url/tree/main
const invalidProtocolRegex = /^([^\w]*)(javascript|data|vbscript)/im;
const htmlEntitiesRegex = /&#(\w+)(^\w|;)?/g;
const htmlCtrlEntityRegex = /&(newline|tab);/gi;
const ctrlCharactersRegex = /[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim;
const urlSchemeRegex = /^.+(:|&colon;)/gim;
const relativeFirstCharacters = [".", "/"];
const BLANK_URL = "about:blank";
function isRelativeUrlWithoutProtocol(url) {
    return relativeFirstCharacters.indexOf(url[0]) > -1;
}
// adapted from https://stackoverflow.com/a/29824550/2601552
function decodeHtmlCharacters(str) {
    const removedNullByte = str.replace(ctrlCharactersRegex, "");
    return removedNullByte.replace(htmlEntitiesRegex, (match, dec) => {
        return String.fromCharCode(dec);
    });
}
function sanitizeUrl(url) {
    if (!url) {
        return BLANK_URL;
    }
    const sanitizedUrl = decodeHtmlCharacters(url)
        .replace(htmlCtrlEntityRegex, "")
        .replace(ctrlCharactersRegex, "")
        .trim();
    if (!sanitizedUrl) {
        return BLANK_URL;
    }
    if (isRelativeUrlWithoutProtocol(sanitizedUrl)) {
        return sanitizedUrl;
    }
    const urlSchemeParseResults = sanitizedUrl.match(urlSchemeRegex);
    if (!urlSchemeParseResults) {
        return sanitizedUrl;
    }
    const urlScheme = urlSchemeParseResults[0];
    if (invalidProtocolRegex.test(urlScheme)) {
        return BLANK_URL;
    }
    return sanitizedUrl;
}


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AudioAssetWrapper: () => (/* binding */ AudioAssetWrapper),
/* harmony export */   AudioWrapper: () => (/* binding */ AudioWrapper),
/* harmony export */   CustomFileAssetLoaderWrapper: () => (/* binding */ CustomFileAssetLoaderWrapper),
/* harmony export */   FileAssetWrapper: () => (/* binding */ FileAssetWrapper),
/* harmony export */   FileFinalizer: () => (/* binding */ FileFinalizer),
/* harmony export */   FontAssetWrapper: () => (/* binding */ FontAssetWrapper),
/* harmony export */   FontWrapper: () => (/* binding */ FontWrapper),
/* harmony export */   ImageAssetWrapper: () => (/* binding */ ImageAssetWrapper),
/* harmony export */   ImageWrapper: () => (/* binding */ ImageWrapper),
/* harmony export */   createFinalization: () => (/* binding */ createFinalization),
/* harmony export */   finalizationRegistry: () => (/* binding */ finalizationRegistry)
/* harmony export */ });
class FileFinalizer {
    constructor(file, session = null) {
        this.selfUnref = false;
        this._file = file;
        this._session = session;
    }
    unref() {
        if (this._file) {
            this._file.unref();
        }
        // After the file, never before: the file's resources belong to the session.
        if (this._session) {
            this._session.delete();
            this._session = null;
        }
    }
    // Disarms the GC path for a file cleanup() already released.
    release() {
        this._file = null;
        this._session = null;
    }
}
class ObjectFinalizer {
    constructor(finalizableObject) {
        this._finalizableObject = finalizableObject;
    }
    unref() {
        this._finalizableObject.unref();
    }
}
class AssetWrapper {
    constructor() {
        this.selfUnref = false;
    }
    unref() { }
}
class ImageWrapper extends AssetWrapper {
    constructor(image, decoded = Promise.resolve()) {
        super();
        this._nativeImage = image;
        this.decoded = decoded;
    }
    get nativeImage() {
        return this._nativeImage;
    }
    unref() {
        if (this.selfUnref) {
            this._nativeImage.unref();
        }
    }
}
class AudioWrapper extends AssetWrapper {
    constructor(audio) {
        super();
        this._nativeAudio = audio;
    }
    get nativeAudio() {
        return this._nativeAudio;
    }
    unref() {
        if (this.selfUnref) {
            this._nativeAudio.unref();
        }
    }
}
class FontWrapper extends AssetWrapper {
    constructor(font) {
        super();
        this._nativeFont = font;
    }
    get nativeFont() {
        return this._nativeFont;
    }
    unref() {
        if (this.selfUnref) {
            this._nativeFont.unref();
        }
    }
}
class CustomFileAssetLoaderWrapper {
    constructor(runtime, loaderCallback, session = null) {
        this._assetLoaderCallback = loaderCallback;
        this._session = session;
        this.assetLoader = new runtime.CustomFileAssetLoader({
            loadContents: this.loadContents.bind(this),
        });
    }
    loadContents(asset, bytes) {
        let assetWrapper;
        if (asset.isImage) {
            assetWrapper = new ImageAssetWrapper(asset, this._session);
        }
        else if (asset.isAudio) {
            assetWrapper = new AudioAssetWrapper(asset, this._session);
        }
        else if (asset.isFont) {
            assetWrapper = new FontAssetWrapper(asset, this._session);
        }
        else {
            return false;
        }
        return this._assetLoaderCallback(assetWrapper, bytes);
    }
}
/**
 * Rive class representing a FileAsset with relevant metadata fields to describe
 * an asset associated wtih the Rive File
 */
class FileAssetWrapper {
    constructor(nativeAsset, session = null) {
        this._nativeFileAsset = nativeAsset;
        this._session = session;
    }
    decode(bytes) {
        // The session travels with the asset so a deferred file's assets are
        // session-typed without the caller needing to know the file's rendering mode.
        this._nativeFileAsset.decode(bytes, this._session);
    }
    get name() {
        return this._nativeFileAsset.name;
    }
    get fileExtension() {
        return this._nativeFileAsset.fileExtension;
    }
    get uniqueFilename() {
        return this._nativeFileAsset.uniqueFilename;
    }
    get isAudio() {
        return this._nativeFileAsset.isAudio;
    }
    get isImage() {
        return this._nativeFileAsset.isImage;
    }
    get isFont() {
        return this._nativeFileAsset.isFont;
    }
    get cdnUuid() {
        return this._nativeFileAsset.cdnUuid;
    }
    get nativeFileAsset() {
        return this._nativeFileAsset;
    }
}
/**
 * Rive class extending the FileAsset that exposes a `setRenderImage()` API with a
 * decoded Image (via the `decodeImage()` API) to set a new Image on the Rive FileAsset
 */
class ImageAssetWrapper extends FileAssetWrapper {
    setRenderImage(image) {
        this._nativeFileAsset.setRenderImage(image.nativeImage);
    }
}
/**
 * Rive class extending the FileAsset that exposes a `setAudioSource()` API with a
 * decoded Audio (via the `decodeAudio()` API) to set a new Audio on the Rive FileAsset
 */
class AudioAssetWrapper extends FileAssetWrapper {
    setAudioSource(audio) {
        this._nativeFileAsset.setAudioSource(audio.nativeAudio);
    }
}
/**
 * Rive class extending the FileAsset that exposes a `setFont()` API with a
 * decoded Font (via the `decodeFont()` API) to set a new Font on the Rive FileAsset
 */
class FontAssetWrapper extends FileAssetWrapper {
    setFont(font) {
        this._nativeFileAsset.setFont(font.nativeFont);
    }
}
class FakeFinalizationRegistry {
    constructor(_) { }
    register(object) {
        object.selfUnref = true;
    }
    unregister(_) { }
}
const MyFinalizationRegistry = typeof FinalizationRegistry !== "undefined"
    ? FinalizationRegistry
    : FakeFinalizationRegistry;
const finalizationRegistry = new MyFinalizationRegistry((ob) => {
    ob?.unref();
});
const createFinalization = (target, finalizable) => {
    const finalizer = new ObjectFinalizer(finalizable);
    finalizationRegistry.register(target, finalizer);
};



/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RiveFont: () => (/* binding */ RiveFont)
/* harmony export */ });
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5);
/* harmony import */ var _fallbackFontFetch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(26);


// Class to manage fallback fonts for Rive.
class RiveFont {
    // Class is never instantiated
    constructor() { }
    /**
     * Set a callback to dynamically set a list of fallback fonts based on the missing glyph and/or style of the default font.
     * Set null to clear the callback.
     * @param fontCallback Callback to set a list of fallback fonts.
     */
    static setFallbackFontCallback(fontCallback) {
        RiveFont._fallbackFontCallback = fontCallback ?? null;
        RiveFont._wireFallbackProc();
    }
    /**
     * @experimental Fetch a font for text that no font in the file, and no font
     * from the fallback font callback, can draw, as iOS and Android do with the
     * system's fonts. Pass `true` for the defaults, `false` or `null` to stop.
     *
     * The fonts are Noto's, picked by the missing character and, for Chinese,
     * Japanese and Korean, by the text's language or else the system languages
     * (see {@link RiveFont.setSystemLanguages}). Only the slice of a font
     * holding that character is fetched, at the weight nearest the text's.
     * Until it arrives the text draws without those characters; a font stays
     * loaded once fetched.
     *
     * Requests go to jsDelivr unless `url` names another host, so they need a
     * network and a content security policy that allows `connect-src` there.
     *
     * Off by default.
     */
    static setFallbackFontFetch(options) {
        // Setting the callback again has every text reshape with the fonts that
        // arrived.
        RiveFont._fallbackFontFetch = options
            ? new _fallbackFontFetch__WEBPACK_IMPORTED_MODULE_1__.FallbackFontFetch(options === true ? {} : options, RiveFont._wireFallbackProc)
            : null;
        RiveFont._wireFallbackProc();
    }
    /**
     * Set the preferred languages (BCP 47 tags, most preferred first) that text
     * without a `language` of its own shapes and falls back with, like
     * `navigator.languages` is for a page. Pass nothing to follow
     * `navigator.languages`, which is also what happens until this is called,
     * including when the browser's languages change.
     * @param languages The languages to use, or nothing for the browser's.
     */
    static setSystemLanguages(languages) {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.setSystemLanguages(languages ?? null);
    }
    // Get the pointer value to the Embind Font object from FontWrapper
    static _fontToPtr(fontWrapper) {
        if (fontWrapper == null)
            return null;
        const embindFont = fontWrapper.nativeFont;
        // Zero is a font that did not decode, which is no font to fall back to.
        return embindFont?.ptr?.() || null;
    }
    static _getFallbackPtr(fonts, index) {
        if (index < 0 || index >= fonts.length)
            return null;
        return RiveFont._fontToPtr(fonts[index]);
    }
    // What the user's callback gives for this request, if anything.
    static _callbackFontPtr(missingGlyph, fallbackFontIndex, weight, languages) {
        const fontsReturned = RiveFont._fallbackFontCallback?.(missingGlyph, weight, languages);
        if (Array.isArray(fontsReturned)) {
            return RiveFont._getFallbackPtr(fontsReturned, fallbackFontIndex);
        }
        // A single font is given to Rive the first time only; asked again, there
        // are no more fallbacks of the user's to try.
        return fallbackFontIndex === 0 ? RiveFont._fontToPtr(fontsReturned) : null;
    }
    // Gives Rive its fallback font callback once WASM is ready: the user's
    // callback first, then a fetched font for what it has nothing for.
    static _wireFallbackProc() {
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.getInstance((rive) => {
            const fetched = RiveFont._fallbackFontFetch;
            if (!RiveFont._fallbackFontCallback && !fetched) {
                rive.setFallbackFontCallback(null);
                return;
            }
            rive.setFallbackFontCallback(((missingGlyph, fallbackFontIndex, weight, languages, cluster) => RiveFont._callbackFontPtr(missingGlyph, fallbackFontIndex, weight, languages ?? []) ??
                fetched
                    ?.font(missingGlyph, weight, languages ?? [], cluster ?? [])
                    ?.ptr() ??
                null));
        });
    }
}
RiveFont._fallbackFontCallback = null;
RiveFont._fallbackFontFetch = null;


/***/ }),
/* 26 */
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FallbackFontFetch: () => (/* binding */ FallbackFontFetch)
/* harmony export */ });
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5);

const defaultUrl = "https://cdn.jsdelivr.net/npm/@rive-app/{family}@1";
// "e01-e5b,25cc" as flat [first, last] pairs.
function parseRanges(text) {
    const ranges = [];
    for (const range of text.split(",")) {
        const [first, last = first] = range.split("-");
        ranges.push(parseInt(first, 16), parseInt(last, 16));
    }
    return ranges;
}
// { name: "e01-e5b,25cc" }, as fonts.json and index.json list codepoints.
function parseNamed(named) {
    return Object.keys(named).map((name) => [name, parseRanges(named[name])]);
}
function inRanges(ranges, codepoint) {
    for (let i = 0; i < ranges.length; i += 2) {
        if (codepoint >= ranges[i] && codepoint <= ranges[i + 1]) {
            return true;
        }
    }
    return false;
}
// `name`, then the rest of `families`.
function first(name, families) {
    return [name].concat(families.filter((other) => other !== name));
}
function hasSubtags(tag, subtags) {
    return (tag[0] === subtags[0] && subtags.every((subtag) => tag.includes(subtag)));
}
// One Han codepoint is drawn differently by each family, so the first
// language that names one decides, as it does on iOS and Android.
function hanOrder(index, languages) {
    for (const language of languages) {
        const tag = language.toLowerCase().split(/[-_]/);
        for (const [subtags, family] of index.hanLanguages) {
            if (hasSubtags(tag, subtags)) {
                return first(family, index.han);
            }
        }
    }
    return index.han;
}
function candidates(index, missing, languages, cluster) {
    const block = index.blocks.find(([, ranges]) => inRanges(ranges, missing));
    const families = !block
        ? []
        : block[0] === "han"
            ? hanOrder(index, languages)
            : block[0].split(" ");
    const text = families.filter((name) => name !== index.emojiFamily);
    if (cluster.includes(0xfe0e)) {
        // Asked to draw as text, so in colour only where no text font has it.
        return text.length < families.length
            ? text.concat(index.emojiFamily)
            : text;
    }
    return cluster.some((codepoint) => inRanges(index.emoji, codepoint))
        ? first(index.emojiFamily, families)
        : families;
}
// The subset with `missing` that has the most of its cluster: an emoji
// sequence only joins up in a font that has every part of it.
function subsetOf(family, missing, cluster) {
    const key = `${missing} ${cluster}`;
    let index = family.found.get(key);
    if (index === undefined) {
        index = -1;
        let most = -1;
        family.subsets.forEach(([, ranges], at) => {
            const count = inRanges(ranges, missing)
                ? cluster.filter((codepoint) => inRanges(ranges, codepoint)).length
                : -1;
            if (count > most) {
                most = count;
                index = at;
            }
        });
        family.found.set(key, index);
    }
    return index;
}
// Promise chains below, as an async function or an array spread adds its ES5
// helpers to this file, a third of its size.
function fetchOk(url) {
    // The font host has no need to learn which page drew the text.
    return fetch(url, { referrerPolicy: "no-referrer" }).then((response) => {
        if (!response.ok) {
            throw new Error(`${url} answered ${response.status}`);
        }
        return response;
    });
}
function fetchJson(url) {
    return fetchOk(url).then((response) => response.json());
}
function fetchIndex(url) {
    return fetchJson(url).then((json) => ({
        blocks: parseNamed(json.blocks),
        han: [].concat(json.han || []),
        hanLanguages: Object.keys(json.hanLanguages).map((tag) => [tag.split("-"), json.hanLanguages[tag]]),
        emojiFamily: json.emojiFamily,
        emoji: parseRanges(json.emoji),
    }));
}
function fetchFamily(url) {
    return fetchJson(url).then(({ weights, subsets }) => {
        if (!Array.isArray(weights) || !weights.length) {
            throw new Error(`${url} lists no weights`);
        }
        return { weights, subsets: parseNamed(subsets), found: new Map() };
    });
}
function fetchFont(url) {
    return fetchOk(url)
        .then((response) => response.arrayBuffer())
        .then((bytes) => new Promise((resolve) => _runtimeLoader__WEBPACK_IMPORTED_MODULE_0__.RuntimeLoader.getInstance((rive) => rive.decodeFont(new Uint8Array(bytes), resolve, null))))
        .then((font) => {
        if (!font.ptr()) {
            throw new Error(`${url} is not a font`);
        }
        return font;
    });
}
/**
 * @internal Finds a font for text nothing else can draw: the Noto families
 * the index lists for the missing codepoint, then the one slice of a family
 * with that codepoint, each fetched on first use.
 */
class FallbackFontFetch {
    constructor(options, 
    // Called when a fetch settles, as another font may now be given.
    changed) {
        this.options = options;
        this.changed = changed;
    }
    // Null while a fetch is on its way, and when no family has `missing`.
    font(missing, weight, languages, cluster) {
        const index = this.load(`${this.url("index")}/index.json`, fetchIndex);
        if (typeof index === "string") {
            return null;
        }
        for (const name of candidates(index, missing, languages, cluster)) {
            const url = this.url(name);
            const family = this.load(`${url}/fonts.json`, fetchFamily);
            if (family === "loading") {
                return null;
            }
            if (family === "failed") {
                continue;
            }
            const subset = subsetOf(family, missing, cluster);
            if (subset < 0) {
                continue;
            }
            const nearest = family.weights.reduce((best, other) => Math.abs(other - weight) < Math.abs(best - weight) ? other : best);
            const font = this.load(`${url}/${family.subsets[subset][0]}-${nearest}.ttf`, fetchFont);
            if (font !== "failed") {
                return font === "loading" ? null : font;
            }
        }
        return null;
    }
    url(name) {
        return (this.options.url ?? defaultUrl).replace(/\{family\}/g, `noto-${name}`);
    }
    load(url, request) {
        const fetched = FallbackFontFetch.fetched;
        let entry = fetched.get(url);
        if (entry === undefined) {
            entry = "loading";
            fetched.set(url, entry);
            // Called in an executor, so a fetch that throws fails like any other.
            new Promise((resolve) => resolve(request(url)))
                .catch((error) => {
                if (!FallbackFontFetch.warned) {
                    FallbackFontFetch.warned = true;
                    console.warn("[Rive] A fallback font could not be fetched, so some text " +
                        "may not draw.", error);
                }
                return "failed";
            })
                .then((loaded) => {
                fetched.set(url, loaded);
                this.changed();
            });
        }
        return entry;
    }
}
FallbackFontFetch.warned = false;
// By URL and for the life of the page, so turning this on again fetches
// nothing twice.
FallbackFontFetch.fetched = new Map();


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Alignment: () => (/* binding */ Alignment),
/* harmony export */   DataEnum: () => (/* binding */ DataEnum),
/* harmony export */   DataType: () => (/* binding */ DataType),
/* harmony export */   DeprecationKeys: () => (/* binding */ DeprecationKeys),
/* harmony export */   DrawOptimizationOptions: () => (/* binding */ DrawOptimizationOptions),
/* harmony export */   EventType: () => (/* binding */ EventType),
/* harmony export */   Fit: () => (/* binding */ Fit),
/* harmony export */   Layout: () => (/* binding */ Layout),
/* harmony export */   LoopType: () => (/* binding */ LoopType),
/* harmony export */   Rive: () => (/* binding */ Rive),
/* harmony export */   RiveEventType: () => (/* binding */ RiveEventType),
/* harmony export */   RiveFile: () => (/* binding */ RiveFile),
/* harmony export */   RiveFont: () => (/* reexport safe */ _utils__WEBPACK_IMPORTED_MODULE_5__.RiveFont),
/* harmony export */   RuntimeLoader: () => (/* reexport safe */ _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader),
/* harmony export */   SemanticMode: () => (/* reexport safe */ _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode),
/* harmony export */   StateMachineInput: () => (/* binding */ StateMachineInput),
/* harmony export */   StateMachineInputType: () => (/* binding */ StateMachineInputType),
/* harmony export */   Testing: () => (/* binding */ Testing),
/* harmony export */   ViewModel: () => (/* binding */ ViewModel),
/* harmony export */   ViewModelInstance: () => (/* binding */ ViewModelInstance),
/* harmony export */   ViewModelInstanceArtboard: () => (/* binding */ ViewModelInstanceArtboard),
/* harmony export */   ViewModelInstanceAssetFont: () => (/* binding */ ViewModelInstanceAssetFont),
/* harmony export */   ViewModelInstanceAssetImage: () => (/* binding */ ViewModelInstanceAssetImage),
/* harmony export */   ViewModelInstanceBoolean: () => (/* binding */ ViewModelInstanceBoolean),
/* harmony export */   ViewModelInstanceColor: () => (/* binding */ ViewModelInstanceColor),
/* harmony export */   ViewModelInstanceEnum: () => (/* binding */ ViewModelInstanceEnum),
/* harmony export */   ViewModelInstanceList: () => (/* binding */ ViewModelInstanceList),
/* harmony export */   ViewModelInstanceNumber: () => (/* binding */ ViewModelInstanceNumber),
/* harmony export */   ViewModelInstanceString: () => (/* binding */ ViewModelInstanceString),
/* harmony export */   ViewModelInstanceTrigger: () => (/* binding */ ViewModelInstanceTrigger),
/* harmony export */   ViewModelInstanceValue: () => (/* binding */ ViewModelInstanceValue),
/* harmony export */   XRUnavailableError: () => (/* reexport safe */ _xr__WEBPACK_IMPORTED_MODULE_1__.XRUnavailableError),
/* harmony export */   decodeAudio: () => (/* binding */ decodeAudio),
/* harmony export */   decodeFont: () => (/* binding */ decodeFont),
/* harmony export */   decodeImage: () => (/* binding */ decodeImage)
/* harmony export */ });
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _xr__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3);
/* harmony import */ var _xr_driver__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4);
/* harmony import */ var _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5);
/* harmony import */ var _semantics__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(15);






class RiveError extends Error {
    constructor() {
        super(...arguments);
        this.isHandledError = true;
    }
}



// #regions helpers
const resolveErrorMessage = (error) => error && error.isHandledError
    ? error.message
    : "Problem loading file; may be corrupt!";
// #region layout
// Fit options for the canvas
var Fit;
(function (Fit) {
    Fit["Cover"] = "cover";
    Fit["Contain"] = "contain";
    Fit["Fill"] = "fill";
    Fit["FitWidth"] = "fitWidth";
    Fit["FitHeight"] = "fitHeight";
    Fit["None"] = "none";
    Fit["ScaleDown"] = "scaleDown";
    Fit["Layout"] = "layout";
})(Fit || (Fit = {}));
// Alignment options for the canvas
var Alignment;
(function (Alignment) {
    Alignment["Center"] = "center";
    Alignment["TopLeft"] = "topLeft";
    Alignment["TopCenter"] = "topCenter";
    Alignment["TopRight"] = "topRight";
    Alignment["CenterLeft"] = "centerLeft";
    Alignment["CenterRight"] = "centerRight";
    Alignment["BottomLeft"] = "bottomLeft";
    Alignment["BottomCenter"] = "bottomCenter";
    Alignment["BottomRight"] = "bottomRight";
})(Alignment || (Alignment = {}));
// Drawing optimization options
var DrawOptimizationOptions;
(function (DrawOptimizationOptions) {
    DrawOptimizationOptions["AlwaysDraw"] = "alwaysDraw";
    DrawOptimizationOptions["DrawOnChanged"] = "drawOnChanged";
})(DrawOptimizationOptions || (DrawOptimizationOptions = {}));
// Alignment options for Rive animations in a HTML canvas
class Layout {
    constructor(params) {
        this.fit = params?.fit ?? Fit.Contain;
        this.alignment = params?.alignment ?? Alignment.Center;
        this.layoutScaleFactor = params?.layoutScaleFactor ?? 1;
        this.minX = params?.minX ?? 0;
        this.minY = params?.minY ?? 0;
        this.maxX = params?.maxX ?? 0;
        this.maxY = params?.maxY ?? 0;
    }
    // Alternative constructor to build a Layout from an interface/object
    static new({ fit, alignment, minX, minY, maxX, maxY, }) {
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Layout({})` instead");
        return new Layout({ fit, alignment, minX, minY, maxX, maxY });
    }
    /**
     * Makes a copy of the layout, replacing any specified parameters
     */
    copyWith({ fit, alignment, layoutScaleFactor, minX, minY, maxX, maxY, }) {
        return new Layout({
            fit: fit ?? this.fit,
            alignment: alignment ?? this.alignment,
            layoutScaleFactor: layoutScaleFactor ?? this.layoutScaleFactor,
            minX: minX ?? this.minX,
            minY: minY ?? this.minY,
            maxX: maxX ?? this.maxX,
            maxY: maxY ?? this.maxY,
        });
    }
    // Returns fit for the Wasm runtime format
    runtimeFit(rive) {
        if (this.cachedRuntimeFit)
            return this.cachedRuntimeFit;
        let fit;
        if (this.fit === Fit.Cover)
            fit = rive.Fit.cover;
        else if (this.fit === Fit.Contain)
            fit = rive.Fit.contain;
        else if (this.fit === Fit.Fill)
            fit = rive.Fit.fill;
        else if (this.fit === Fit.FitWidth)
            fit = rive.Fit.fitWidth;
        else if (this.fit === Fit.FitHeight)
            fit = rive.Fit.fitHeight;
        else if (this.fit === Fit.ScaleDown)
            fit = rive.Fit.scaleDown;
        else if (this.fit === Fit.Layout)
            fit = rive.Fit.layout;
        else
            fit = rive.Fit.none;
        this.cachedRuntimeFit = fit;
        return fit;
    }
    // Returns alignment for the Wasm runtime format
    runtimeAlignment(rive) {
        if (this.cachedRuntimeAlignment)
            return this.cachedRuntimeAlignment;
        let alignment;
        if (this.alignment === Alignment.TopLeft)
            alignment = rive.Alignment.topLeft;
        else if (this.alignment === Alignment.TopCenter)
            alignment = rive.Alignment.topCenter;
        else if (this.alignment === Alignment.TopRight)
            alignment = rive.Alignment.topRight;
        else if (this.alignment === Alignment.CenterLeft)
            alignment = rive.Alignment.centerLeft;
        else if (this.alignment === Alignment.CenterRight)
            alignment = rive.Alignment.centerRight;
        else if (this.alignment === Alignment.BottomLeft)
            alignment = rive.Alignment.bottomLeft;
        else if (this.alignment === Alignment.BottomCenter)
            alignment = rive.Alignment.bottomCenter;
        else if (this.alignment === Alignment.BottomRight)
            alignment = rive.Alignment.bottomRight;
        else
            alignment = rive.Alignment.center;
        this.cachedRuntimeAlignment = alignment;
        return alignment;
    }
}
// #endregion
// #region runtime

// #endregion
// #region state machines
/**
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
var StateMachineInputType;
(function (StateMachineInputType) {
    StateMachineInputType[StateMachineInputType["Number"] = 56] = "Number";
    StateMachineInputType[StateMachineInputType["Trigger"] = 58] = "Trigger";
    StateMachineInputType[StateMachineInputType["Boolean"] = 59] = "Boolean";
})(StateMachineInputType || (StateMachineInputType = {}));
/**
 * An input for a state machine
 * @deprecated State machine inputs are deprecated and will be removed in a
 * future major version: please use data binding properties instead. See
 * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
 * for how to migrate.
 */
class StateMachineInput {
    constructor(type, runtimeInput, onChange) {
        this.type = type;
        this.runtimeInput = runtimeInput;
        this.onChange = onChange;
    }
    /**
     * Returns the name of the input
     */
    get name() {
        return this.runtimeInput.name;
    }
    /**
     * Returns the current value of the input
     */
    get value() {
        return this.runtimeInput.value;
    }
    /**
     * Sets the value of the input
     */
    set value(value) {
        this.runtimeInput.value = value;
        this.onChange?.();
    }
    /**
     * Fires a trigger; does nothing on Number or Boolean input types
     */
    fire() {
        if (this.type === StateMachineInputType.Trigger) {
            this.runtimeInput.fire();
            this.onChange?.();
        }
    }
    /**
     * Deletes the input
     */
    delete() {
        this.runtimeInput = null;
    }
}
/**
 * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future major
 * version: please use data binding instead. See
 * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
 */
var RiveEventType;
(function (RiveEventType) {
    RiveEventType[RiveEventType["General"] = 128] = "General";
    RiveEventType[RiveEventType["OpenUrl"] = 131] = "OpenUrl";
})(RiveEventType || (RiveEventType = {}));
class BaseArtboard {
    constructor(_isBindableArtboard) {
        this.isBindableArtboard = false;
        this.isBindableArtboard = _isBindableArtboard;
    }
}
class Artboard extends BaseArtboard {
    constructor(artboard, _file) {
        super(false);
        this.nativeArtboard = artboard;
        this.file = _file;
    }
}
class BindableArtboard extends BaseArtboard {
    constructor(artboard) {
        super(true);
        this.selfUnref = false;
        this.nativeArtboard = artboard;
    }
    set viewModel(value) {
        this.nativeViewModel = value.nativeInstance;
    }
    destroy() {
        if (this.selfUnref) {
            this.nativeArtboard.unref();
            this.nativeViewModel?.unref();
        }
    }
}
class StateMachine {
    /**
     * Whether this state machine has focus nodes
     */
    get hasFocusNodes() {
        return this.instance.hasFocusNodes();
    }
    /**
     * @constructor
     * @param stateMachine runtime state machine object
     * @param instance runtime state machine instance object
     */
    constructor(stateMachine, runtime, playing, artboard, onInputChange) {
        this.stateMachine = stateMachine;
        this.playing = playing;
        this.artboard = artboard;
        this.onInputChange = onInputChange;
        /**
         * Caches the inputs from the runtime
         */
        this.inputs = [];
        this.instance = new runtime.StateMachineInstance(stateMachine, artboard);
        this.initInputs(runtime);
    }
    get name() {
        return this.stateMachine.name;
    }
    /**
     * Returns a list of state names that have changed on this frame
     */
    get statesChanged() {
        const names = [];
        for (let i = 0; i < this.instance.stateChangedCount(); i++) {
            names.push(this.instance.stateChangedNameByIndex(i));
        }
        return names;
    }
    /**
     * Advances the state machine instance by a given time.
     * @param time - the time to advance the animation by in seconds
     */
    advance(time) {
        this.instance.advance(time);
    }
    /**
     * Advances the state machine instance by a given time and apply changes to artboard.
     * @param time - the time to advance the animation by in seconds
     * @returns false once the state machine has nothing left to animate
     */
    advanceAndApply(time) {
        return this.instance.advanceAndApply(time);
    }
    /**
     * Enables semantic tree tracking for this state machine instance.
     */
    enableSemantics() {
        this.instance.enableSemantics();
    }
    /**
     * Returns the incremental semantic diff since the last call, or null
     * if semantics is not enabled or nothing changed.
     */
    drainSemanticsDiff() {
        return this.instance.drainSemanticsDiff();
    }
    /**
     * Fire a semantic action (tap, increase, decrease) on a node.
     * @param nodeId - The semantic node ID to target
     * @param actionType - 0 = tap, 1 = increase, 2 = decrease
     */
    fireSemanticAction(nodeId, actionType) {
        this.onInputChange?.();
        this.instance.fireSemanticAction(nodeId, actionType);
    }
    /**
     * When tools that enable accessible experiences traverse elements with focus,
     * we should call this method to focus the semantic node. It will also trigger
     * focus on any Focus listeners for this node
     * @param nodeId ID of the Semantic Node to focus
     * @returns boolean - True if focus was set, false otherwise
     */
    focusSemanticNode(nodeId) {
        this.onInputChange?.();
        return this.instance.focusSemanticNode(nodeId);
    }
    /**
     * Returns the number of events reported from the last advance call
     * @returns Number of events reported
     */
    reportedEventCount() {
        return this.instance.reportedEventCount();
    }
    /**
     * Returns a RiveEvent object emitted from the last advance call at the given index
     * of a list of potentially multiple events. If an event at the index is not found,
     * undefined is returned.
     * @param i index of the event reported in a list of potentially multiple events
     * @returns RiveEvent or extended RiveEvent object returned, or undefined
     */
    reportedEventAt(i) {
        return this.instance.reportedEventAt(i);
    }
    /**
     * Fetches references to the state machine's inputs and caches them
     * @param runtime an instance of the runtime; needed for the SMIInput types
     */
    initInputs(runtime) {
        // Fetch the inputs from the runtime if we don't have them
        for (let i = 0; i < this.instance.inputCount(); i++) {
            const input = this.instance.input(i);
            this.inputs.push(this.mapRuntimeInput(input, runtime));
        }
    }
    /**
     * Maps a runtime input to it's appropriate type
     * @param input
     */
    mapRuntimeInput(input, runtime) {
        if (input.type === runtime.SMIInput.bool) {
            return new StateMachineInput(StateMachineInputType.Boolean, input.asBool(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.number) {
            return new StateMachineInput(StateMachineInputType.Number, input.asNumber(), this.onInputChange);
        }
        else if (input.type === runtime.SMIInput.trigger) {
            return new StateMachineInput(StateMachineInputType.Trigger, input.asTrigger(), this.onInputChange);
        }
    }
    /**
     * Deletes the backing Wasm state machine instance; once this is called, this
     * state machine is no more.
     */
    cleanup() {
        this.inputs.forEach((input) => {
            input.delete();
        });
        this.inputs.length = 0;
        this.instance.delete();
    }
    bindViewModelInstance(viewModelInstance) {
        if (viewModelInstance.runtimeInstance != null) {
            this.instance.bindViewModelInstance(viewModelInstance.runtimeInstance);
        }
    }
    /**
     * Get metadata about the state of focus if applicable for this state machine.
     * @returns FocusState - { hasFocus: boolean, expectsKeyboardInput: boolean, expectsTextInput: boolean }
     */
    focusState() {
        return this.instance.focusState();
    }
    /**
     * Clear focus from the Rive focus node tree.
     */
    clearFocus() {
        this.onInputChange?.();
        this.instance.clearFocus();
    }
}
// #endregion
// #region animator
/**
 * Manages animation
 */
class Animator {
    /**
     * Constructs a new animator
     * @constructor
     * @param runtime Rive runtime; needed to instance animations & state machines
     * @param artboard the artboard that holds all animations and state machines
     * @param animations optional list of animations
     * @param stateMachines optional list of state machines
     */
    constructor(runtime, artboard, eventManager, animations = [], stateMachines = []) {
        this.runtime = runtime;
        this.artboard = artboard;
        this.eventManager = eventManager;
        this.animations = animations;
        this.stateMachines = stateMachines;
    }
    /**
     * Adds animations and state machines by their names. If names are shared
     * between animations & state machines, then the first one found will be
     * created. Best not to use the same names for these in your Rive file.
     * @param animatable the name(s) of animations and state machines to add
     * @returns a list of names of the playing animations and state machines
     */
    add(animatables, playing, fireEvent = true, semanticsActive = false) {
        animatables = mapToStringArray(animatables);
        // If animatables is empty, play or pause everything
        if (animatables.length === 0) {
            this.animations.forEach((a) => (a.playing = playing));
            this.stateMachines.forEach((m) => (m.playing = playing));
        }
        else {
            // Play/pause already instanced items, or create new instances
            const instancedAnimationNames = this.animations.map((a) => a.name);
            const instancedMachineNames = this.stateMachines.map((m) => m.name);
            for (let i = 0; i < animatables.length; i++) {
                const aIndex = instancedAnimationNames.indexOf(animatables[i]);
                const mIndex = instancedMachineNames.indexOf(animatables[i]);
                if (aIndex >= 0 || mIndex >= 0) {
                    if (aIndex >= 0) {
                        // Animation is instanced, play/pause it
                        this.animations[aIndex].playing = playing;
                    }
                    else {
                        // State machine is instanced, play/pause it
                        this.stateMachines[mIndex].playing = playing;
                    }
                }
                else {
                    // Try to create a new animation instance
                    const anim = this.artboard.animationByName(animatables[i]);
                    if (anim) {
                        const newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                        // Display the first frame of the specified animation
                        newAnimation.advance(0);
                        newAnimation.apply(1.0);
                        this.animations.push(newAnimation);
                    }
                    else {
                        // Try to create a new state machine instance
                        const sm = this.artboard.stateMachineByName(animatables[i]);
                        if (sm) {
                            const newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                            if (semanticsActive) {
                                newStateMachine.enableSemantics();
                            }
                            this.stateMachines.push(newStateMachine);
                        }
                    }
                }
            }
        }
        // Fire play/paused events for animations
        if (fireEvent) {
            if (playing) {
                this.eventManager.fire({
                    type: EventType.Play,
                    data: this.playing,
                });
            }
            else {
                this.eventManager.fire({
                    type: EventType.Pause,
                    data: this.paused,
                });
            }
        }
        return playing ? this.playing : this.paused;
    }
    /**
     * Adds linear animations by their names.
     * @param animatables the name(s) of animations to add
     * @param playing whether animations should play on instantiation
     */
    initLinearAnimations(animatables, playing, isFallingBackFromStateMachines = false) {
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        const instancedAnimationNames = this.animations.map((a) => a.name);
        for (let i = 0; i < animatables.length; i++) {
            const aIndex = instancedAnimationNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.animations[aIndex].playing = playing;
            }
            else {
                // Try to create a new animation instance
                const anim = this.artboard.animationByName(animatables[i]);
                if (anim) {
                    const newAnimation = new _animation__WEBPACK_IMPORTED_MODULE_0__.Animation(anim, this.artboard, this.runtime, playing);
                    // Display the first frame of the specified animation
                    newAnimation.advance(0);
                    newAnimation.apply(1.0);
                    this.animations.push(newAnimation);
                }
                else if (isFallingBackFromStateMachines) { // Throw LoadError if we cannot load the state machine name at all
                    const smInitializationMessage = `State Machine with name ${animatables[i]} not found`;
                    throw new RiveError(smInitializationMessage);
                }
                else {
                    console.error(`Animation with name ${animatables[i]} not found.`);
                }
            }
        }
    }
    /**
     * Adds state machines by their names.
     * @param animatables the name(s) of state machines to add
     * @param playing whether state machines should play on instantiation
     */
    initStateMachines(animatables, playing, semanticsActive) {
        // Play/pause already instanced items, or create new instances
        // This validation is kept to maintain compatibility with current behavior.
        // But given that it this is called during artboard initialization
        // it should probably be safe to remove.
        const instancedStateMachineNames = this.stateMachines.map((a) => a.name);
        for (let i = 0; i < animatables.length; i++) {
            const aIndex = instancedStateMachineNames.indexOf(animatables[i]);
            if (aIndex >= 0) {
                this.stateMachines[aIndex].playing = playing;
            }
            else {
                // Try to create a new state machine instance
                const sm = this.artboard.stateMachineByName(animatables[i]);
                if (sm) {
                    const newStateMachine = new StateMachine(sm, this.runtime, playing, this.artboard, this.onInputChange);
                    if (semanticsActive) {
                        newStateMachine.enableSemantics();
                    }
                    this.stateMachines.push(newStateMachine);
                }
                else {
                    console.warn(`State Machine with name ${animatables[i]} not found. Falling back to find an animation with the same name.`);
                    // TODO: Remove this fallback in next major release as it complicates initialization.
                    // In order to maintain compatibility with current behavior, if a state machine is not found
                    // we look for an animation with the same name
                    this.initLinearAnimations([animatables[i]], playing, true);
                }
            }
        }
    }
    /**
     * Play the named animations/state machines
     * @param animatables the names of the animations/machines to play; plays all if empty
     * @returns a list of the playing items
     */
    play(animatables) {
        return this.add(animatables, true);
    }
    /**
     * Advance state machines if they are paused after initialization
     */
    advanceIfPaused() {
        this.stateMachines.forEach((sm) => {
            if (!sm.playing) {
                sm.advanceAndApply(0);
            }
        });
    }
    /**
     * Pauses named animations and state machines, or everything if nothing is
     * specified
     * @param animatables names of the animations and state machines to pause
     * @returns a list of names of the animations and state machines paused
     */
    pause(animatables) {
        return this.add(animatables, false);
    }
    /**
     * Set time of named animations
     * @param animations names of the animations to scrub
     * @param value time scrub value, a floating point number to which the playhead is jumped
     * @returns a list of names of the animations that were scrubbed
     */
    scrub(animatables, value) {
        const forScrubbing = this.animations.filter((a) => animatables.includes(a.name));
        forScrubbing.forEach((a) => (a.scrubTo = value));
        return forScrubbing.map((a) => a.name);
    }
    /**
     * Returns a list of names of all animations and state machines currently
     * playing
     */
    get playing() {
        return this.animations
            .filter((a) => a.playing)
            .map((a) => a.name)
            .concat(this.stateMachines.filter((m) => m.playing).map((m) => m.name));
    }
    /**
     * Returns a list of names of all animations and state machines currently
     * paused
     */
    get paused() {
        return this.animations
            .filter((a) => !a.playing)
            .map((a) => a.name)
            .concat(this.stateMachines.filter((m) => !m.playing).map((m) => m.name));
    }
    /**
     * Stops and removes all named animations and state machines
     * @param animatables animations and state machines to remove
     * @returns a list of names of removed items
     */
    stop(animatables) {
        animatables = mapToStringArray(animatables);
        // If nothing's specified, wipe them out, all of them
        let removedNames = [];
        // Stop everything
        if (animatables.length === 0) {
            removedNames = this.animations
                .map((a) => a.name)
                .concat(this.stateMachines.map((m) => m.name));
            // Clean up before emptying the arrays
            this.animations.forEach((a) => a.cleanup());
            this.stateMachines.forEach((m) => m.cleanup());
            // Empty out the arrays
            this.animations.splice(0, this.animations.length);
            this.stateMachines.splice(0, this.stateMachines.length);
        }
        else {
            // Remove only the named animations/state machines
            const animationsToRemove = this.animations.filter((a) => animatables.includes(a.name));
            animationsToRemove.forEach((a) => {
                a.cleanup();
                this.animations.splice(this.animations.indexOf(a), 1);
            });
            const machinesToRemove = this.stateMachines.filter((m) => animatables.includes(m.name));
            machinesToRemove.forEach((m) => {
                m.cleanup();
                this.stateMachines.splice(this.stateMachines.indexOf(m), 1);
            });
            removedNames = animationsToRemove
                .map((a) => a.name)
                .concat(machinesToRemove.map((m) => m.name));
        }
        this.eventManager.fire({
            type: EventType.Stop,
            data: removedNames,
        });
        // Return the list of animations removed
        return removedNames;
    }
    /**
     * Returns true if at least one animation is active
     */
    get isPlaying() {
        return (this.animations.reduce((acc, curr) => acc || curr.playing, false) ||
            this.stateMachines.reduce((acc, curr) => acc || curr.playing, false));
    }
    /**
     * Returns true if all animations are paused and there's at least one animation
     */
    get isPaused() {
        return (!this.isPlaying &&
            (this.animations.length > 0 || this.stateMachines.length > 0));
    }
    /**
     * Returns true if there are no playing or paused animations/state machines
     */
    get isStopped() {
        return this.animations.length === 0 && this.stateMachines.length === 0;
    }
    /**
     * If there are no animations or state machines, add the first one found
     * @returns the name of the animation or state machine instanced
     */
    atLeastOne(playing, fireEvent = true, semanticsActive = false) {
        let instancedName;
        if (this.animations.length === 0 && this.stateMachines.length === 0) {
            if (this.artboard.animationCount() > 0) {
                // Warn only when the v3 default would actually change what plays
                if (this.artboard.stateMachineCount() > 0) {
                    warnOnce(DeprecationKeys.defaultStateMachine, "No `stateMachine` was specified, so the artboard's first linear animation is playing by default. " +
                        "In the next major version, the artboard's state machine will be played by default instead when one exists. " +
                        "Pass the `stateMachine` parameter to adopt that behavior now.");
                }
                // Add the first animation
                this.add([(instancedName = this.artboard.animationByIndex(0).name)], playing, fireEvent);
            }
            else if (this.artboard.stateMachineCount() > 0) {
                // Add the first state machine
                this.add([(instancedName = this.artboard.stateMachineByIndex(0).name)], playing, fireEvent, semanticsActive);
            }
        }
        return instancedName;
    }
    /**
     * Checks if any animations have looped and if so, fire the appropriate event
     */
    handleLooping() {
        for (const animation of this.animations.filter((a) => a.playing)) {
            // Emit if the animation looped
            if (animation.loopValue === 0 && animation.loopCount) {
                animation.loopCount = 0;
                // This is a one-shot; if it has ended, delete the instance
                this.stop(animation.name);
            }
            else if (animation.loopValue === 1 && animation.loopCount) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.Loop },
                });
                animation.loopCount = 0;
            }
            // Wasm indicates a loop at each time the animation
            // changes direction, so a full loop/lap occurs every
            // two loop counts
            else if (animation.loopValue === 2 && animation.loopCount > 1) {
                this.eventManager.fire({
                    type: EventType.Loop,
                    data: { animation: animation.name, type: LoopType.PingPong },
                });
                animation.loopCount = 0;
            }
        }
    }
    /**
     * Checks if states have changed in state machines and fires a statechange
     * event
     */
    handleStateChanges() {
        const statesChanged = [];
        for (const stateMachine of this.stateMachines.filter((sm) => sm.playing)) {
            statesChanged.push(...stateMachine.statesChanged);
        }
        if (statesChanged.length > 0) {
            this.eventManager.fire({
                type: EventType.StateChange,
                data: statesChanged,
            });
        }
    }
    handleAdvancing(time) {
        this.eventManager.fire({
            type: EventType.Advance,
            data: time,
        });
    }
}
// #endregion
// #region events
/**
 * Supported event types triggered in Rive
 */
var EventType;
(function (EventType) {
    EventType["Load"] = "load";
    EventType["LoadError"] = "loaderror";
    EventType["Play"] = "play";
    EventType["Pause"] = "pause";
    EventType["Stop"] = "stop";
    /**
     * @deprecated Loop events are deprecated and will be removed in a future
     * major version: they are only reported for linear animation playback, which
     * is deprecated. Use a state machine to control playback and data binding to
     * react to changes instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate.
     */
    EventType["Loop"] = "loop";
    EventType["Draw"] = "draw";
    EventType["Advance"] = "advance";
    /**
     * @deprecated Subscribing to state change events at runtime is deprecated
     * and will be removed in a future major version: use data binding (view model
     * property observers) or state machine actions to react to changes from your
     * graphic instead. See
     * {@link https://rive.app/docs/editor/state-machine/states#actions} for more details.
     */
    EventType["StateChange"] = "statechange";
    /**
     * @deprecated Subscribing to Rive Events at runtime is deprecated and will be removed in a future
     * major version: please use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} for how to migrate.
     */
    EventType["RiveEvent"] = "riveevent";
    EventType["AudioStatusChange"] = "audiostatuschange";
})(EventType || (EventType = {}));
const riveEventsDeprecationWarning = "Subscribing to Rive Events at runtime is deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/runtimes/web/rive-events for how to migrate.";
const stateMachineInputsDeprecationWarning = "State machine inputs are deprecated and will be removed in a future major version: " +
    "please use data binding properties instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs for how to migrate.";
const textRunsDeprecationWarning = "Text run APIs are deprecated and will be removed in a future major version: " +
    "please use data binding instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime for how to migrate.";
const loopEventsDeprecationWarning = "Loop events are deprecated and will be removed in a future major version: " +
    "they are only reported for linear animation playback, which is deprecated. " +
    "Use a state machine to control playback and data binding to react to changes instead. See " +
    "https://rive.app/docs/editor/data-binding/migration-guide for how to migrate.";
const stateChangeEventsDeprecationWarning = "Subscribing to state change events at runtime is deprecated and will be removed in a future major version: " +
    "use data binding (view model property observers) or state machine actions to react to " +
    "changes from your graphic instead. See " +
    "https://rive.app/docs/editor/state-machine/states#actions for how to migrate.";
/**
 * The deprecations this runtime warns about. Each warning prints its own id, so
 * the value can be copied straight out of the console into
 * {@link Rive.suppressDeprecationWarnings}.
 */
const DeprecationKeys = {
    animationNames: "animation-names",
    animationsParam: "animations-param",
    defaultStateMachine: "default-state-machine",
    legacyConstructors: "legacy-constructors",
    legacyUnsubscribe: "legacy-unsubscribe",
    loopEvents: "loop-events",
    namesArray: "names-array",
    riveEvents: "rive-events",
    scrub: "scrub",
    stateChangeEvents: "state-change-events",
    stateMachineInputs: "state-machine-inputs",
    stateMachinesParam: "state-machines-param",
    textRuns: "text-runs",
};
// Derived from `DeprecationKeys`
const deprecationIds = new Set(Object.keys(DeprecationKeys).map((name) => DeprecationKeys[name]));
// Deprecations that a consumer has opted out of. Kept at module scope so
// `warnOnce` can read it without referencing the `Rive` class
const suppressedDeprecations = new Set();
/** @internal Backing store for `Rive.suppressDeprecationWarnings`. */
const setSuppressedDeprecations = (ids) => {
    suppressedDeprecations.clear();
    if (!Array.isArray(ids)) {
        console.warn("[Rive] `suppressDeprecationWarnings` expects an array of deprecation ids, " +
            `received ${typeof ids}. Nothing was suppressed.`);
        return;
    }
    for (const id of ids) {
        if (deprecationIds.has(id)) {
            suppressedDeprecations.add(id);
        }
    }
};
// Deprecation warnings already emitted; each is logged at most once per page
// session to avoid flooding the console when many instances are created.
const emittedWarnings = new Set();
/**
 * Logs a deprecation warning at most once per page session, unless its id has
 * been passed to `Rive.suppressDeprecationWarnings`.
 */
const warnOnce = (id, message) => {
    if (suppressedDeprecations.has(id)) {
        return;
    }
    const key = `${id}:${message}`;
    if (emittedWarnings.has(key)) {
        return;
    }
    emittedWarnings.add(key);
    console.warn(`[Rive: ${id}] ${message}\n` +
        `To suppress this warning, set Rive.suppressDeprecationWarnings = ["${id}"]`);
};
/**
 * Warns that a playback-control method received an array of names; the next
 * major version restricts these parameters to a single string, since playing
 * multiple animations or state machines at once will not be supported.
 */
const warnIfNamesArray = (names, methodName) => {
    if (Array.isArray(names)) {
        warnOnce(DeprecationKeys.namesArray, `Passing an array of names to \`${methodName}()\` is deprecated: in the next major version this parameter will be a single string, and playing multiple animations or state machines at once will not be supported.`);
    }
};
/**
 * Warns that a playback-control method received linear animation names;
 * name-based control remains supported for state machines only, so
 * user-specified linear animation names are going away in a future major
 * version.
 */
const warnDeprecatedAnimationNames = (methodName) => {
    warnOnce(DeprecationKeys.animationNames, `Passing linear animation names to \`${methodName}()\` is deprecated and will be removed in a future major version: ` +
        "Pass a single state machine name to control playback instead.");
};
/**
 * Looping types: one-shot, loop, and ping-pong
 * @deprecated Loop events are deprecated and will be removed in a future major
 * version: they are only reported for linear animation playback, which is
 * deprecated. Use a state machine to control playback and data binding to
 * react to changes instead.
 */
var LoopType;
(function (LoopType) {
    LoopType["OneShot"] = "oneshot";
    LoopType["Loop"] = "loop";
    LoopType["PingPong"] = "pingpong";
})(LoopType || (LoopType = {}));
// Manages Rive events and listeners
class EventManager {
    constructor(listeners = []) {
        this.listeners = listeners;
    }
    // Gets listeners of specified type
    getListeners(type) {
        return this.listeners.filter((e) => e.type === type);
    }
    // Adds a listener
    add(listener) {
        if (!this.listeners.includes(listener)) {
            this.listeners.push(listener);
        }
    }
    /**
     * Removes a listener
     * @param listener the listener with the callback to be removed
     */
    remove(listener) {
        // We can't simply look for the listener as it'll be a different instance to
        // one originally subscribed. Find all the listeners of the right type and
        // then check their callbacks which should match.
        for (let i = 0; i < this.listeners.length; i++) {
            const currentListener = this.listeners[i];
            if (currentListener.type === listener.type) {
                if (currentListener.callback === listener.callback) {
                    this.listeners.splice(i, 1);
                    break;
                }
            }
        }
    }
    /**
     * Clears all listeners of specified type, or every listener if no type is
     * specified
     * @param type the type of listeners to clear, or all listeners if not
     * specified
     */
    removeAll(type) {
        if (!type) {
            this.listeners.splice(0, this.listeners.length);
        }
        else {
            this.listeners
                .filter((l) => l.type === type)
                .forEach((l) => this.remove(l));
        }
    }
    // Fires an event
    fire(event) {
        const eventListeners = this.getListeners(event.type);
        eventListeners.forEach((listener) => listener.callback(event));
    }
}
// Manages a queue of tasks
class TaskQueueManager {
    constructor(eventManager) {
        this.eventManager = eventManager;
        this.queue = [];
    }
    // Adds a task top the queue
    add(task) {
        this.queue.push(task);
    }
    // Processes all tasks in the queue
    process() {
        while (this.queue.length > 0) {
            const task = this.queue.shift();
            if (task?.action) {
                task.action();
            }
            if (task?.event) {
                this.eventManager.fire(task.event);
            }
        }
    }
}
// #endregion
// #region Audio
var SystemAudioStatus;
(function (SystemAudioStatus) {
    SystemAudioStatus[SystemAudioStatus["AVAILABLE"] = 0] = "AVAILABLE";
    SystemAudioStatus[SystemAudioStatus["UNAVAILABLE"] = 1] = "UNAVAILABLE";
})(SystemAudioStatus || (SystemAudioStatus = {}));
// Class to handle audio context availability and status changes
class AudioManager extends EventManager {
    constructor() {
        super(...arguments);
        this._started = false;
        this._enabled = false;
        this._status = SystemAudioStatus.UNAVAILABLE;
    }
    async delay(time) {
        return new Promise((resolve) => setTimeout(resolve, time));
    }
    async timeout() {
        return new Promise((_, reject) => setTimeout(reject, 50));
    }
    // Alerts animations on status changes and removes the listeners to avoid alerting twice.
    reportToListeners() {
        this.fire({ type: EventType.AudioStatusChange });
        this.removeAll();
    }
    /**
     * The audio context has been resolved.
     * Alert any listeners that we can now play audio.
     * Rive will now play audio at the configured volume.
     */
    async enableAudio() {
        if (!this._enabled) {
            this._enabled = true;
            this._status = SystemAudioStatus.AVAILABLE;
            this.reportToListeners();
        }
    }
    /**
     * Check if we are able to play audio.
     *
     * We currently check the audio context, when resume() returns before a timeout we know that the
     * audio context is running and we can enable audio.
     */
    async testAudio() {
        if (this._status === SystemAudioStatus.UNAVAILABLE &&
            this._audioContext !== null) {
            // if the audio context is not available, it will never resume,
            // so the timeout will throw after 50ms and a new cycle will start
            try {
                await Promise.race([this._audioContext.resume(), this.timeout()]);
                this.enableAudio();
            }
            catch {
                // we expect the promise race to timeout, which we ignore.
            }
        }
    }
    /**
     * Establish audio for use with rive.
     * We both test if we can use audio intermittently and listen for user interaction.
     * The aim is to enable audio playback as soon as the browser allows this.
     */
    async _establishAudio() {
        if (!this._started) {
            this._started = true;
            // If window doesn't exist we assume they are not in a browser context
            // so audio will not be blocked
            if (typeof window == "undefined") {
                this.enableAudio();
            }
            else {
                this._audioContext = new AudioContext();
                this.listenForUserAction();
                while (this._status === SystemAudioStatus.UNAVAILABLE) {
                    await this.testAudio();
                    await this.delay(1000);
                }
            }
        }
    }
    listenForUserAction() {
        // NOTE: AudioContexts are ready immediately if requested in a ui callback
        // we *could* re request one in this listener.
        const _clickListener = async () => {
            // note this has "better" results than calling `await this.testAudio()`
            // as we force audio to be enabled in the current thread, rather than chancing
            // the thread to be passed over for some other async context
            this.enableAudio();
        };
        // NOTE: we should test this on mobile/pads
        document.addEventListener("pointerdown", _clickListener, {
            once: true,
        });
    }
    /**
     * Establish the audio context for rive, this lets rive know that we can play audio.
     */
    async establishAudio() {
        this._establishAudio();
    }
    get systemVolume() {
        if (this._status === SystemAudioStatus.UNAVAILABLE) {
            // We do an immediate test to avoid depending on the delay of the running test
            this.testAudio();
            return 0;
        }
        return 1;
    }
    get status() {
        return this._status;
    }
}
const audioManager = new AudioManager();
class FakeResizeObserver {
    observe() { }
    unobserve() { }
    disconnect() { }
}
const MyResizeObserver = globalThis.ResizeObserver || FakeResizeObserver;
/**
 * This class takes care of any observers that will be attached to an animation.
 * It should be treated as a singleton because observers are much more performant
 * when used for observing multiple elements by a single instance.
 */
class ObjectObservers {
    constructor() {
        this._elementsMap = new Map();
        /**
         * Resize observers trigger both when the element changes its size and also when the
         * element is added or removed from the document.
         */
        this._onObservedEntry = (entry) => {
            const observed = this._elementsMap.get(entry.target);
            // An entry queued before remove() can still arrive after it.
            if (observed) {
                observed.onResize(entry.target.clientWidth == 0 || entry.target.clientHeight == 0);
            }
            else {
                this._resizeObserver.unobserve(entry.target);
            }
        };
        this._onObserved = (entries) => {
            entries.forEach(this._onObservedEntry);
        };
        this._resizeObserver = new MyResizeObserver(this._onObserved);
    }
    // Adds an observable element
    add(element, onResize) {
        let observed = {
            onResize,
            element,
        };
        this._elementsMap.set(element, observed);
        this._resizeObserver.observe(element);
        return observed;
    }
    // Removes an observable element
    remove(observed) {
        this._resizeObserver.unobserve(observed.element);
        this._elementsMap.delete(observed.element);
    }
}
const observers = new ObjectObservers();
// #endregion
// #region Rive
let nextRiveInstanceId = 0;
// Instances whose requestAnimationFrame stopped because they settled.
const settledInstances = new Set();
// Live instances created with enableSettling.
let settlingEnabledInstanceCount = 0;
// Bumped by every asset change. The change has no owning instance to wake, so
// draw() compares this to its frame-start value and doesn't settle if it moved.
let assetGeneration = 0;
/**
 * Resolves which animation/state machine names playback should start with.
 * The `stateMachine` parameter takes priority; the deprecated plural
 * `animations`/`stateMachines` parameters apply only when it
 * is not provided.
 */
const resolveStartingPlayback = ({ stateMachine, animations, stateMachines, }) => {
    if (animations !== undefined) {
        warnOnce(DeprecationKeys.animationsParam, "The `animations` parameter is deprecated and will be removed in a future major version: please use the `stateMachine` parameter to play a state machine instead.");
    }
    if (stateMachines !== undefined) {
        warnOnce(DeprecationKeys.stateMachinesParam, "The `stateMachines` parameter is deprecated: please use `stateMachine` with a single state machine name instead.");
    }
    if (stateMachine) {
        return {
            startingAnimationNames: [],
            startingStateMachineNames: [stateMachine],
        };
    }
    return {
        startingAnimationNames: mapToStringArray(animations),
        startingStateMachineNames: mapToStringArray(stateMachines),
    };
};
class RiveFile {
    constructor(params) {
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Decode parts of the file on first use instead of at import.
        this.deferDecoding = false;
        // When true, emits performance.mark/measure entries during RiveFile load.
        this.enablePerfMarks = false;
        this.referenceCount = 0;
        this.destroyed = false;
        this.selfUnref = false;
        this.bindableArtboards = [];
        // Deferred rendering was requested; the session may still be null if this
        // build has no deferred support.
        this.deferred = false;
        // The session this file imported through, null when immediate. Owned here:
        // it has to outlive the file, so it is deleted after the file is released.
        this.session = null;
        this.xr = false;
        // Attaching is once per session: a detached session can never replay again,
        // so a claimed file re-imports for the next instance implicitly. Mirrors the native
        // latch (WebGL2DeferredSession::everBound, C2DDeferredSession::claim).
        this._sessionClaimed = false;
        // Releasing this file has to be deterministic once a session owns its
        // resources, so the finalizer is disarmed rather than left to GC.
        this.fileFinalizer = null;
        this.boundElsewhereWarned = false;
        this.src = params.src;
        this.buffer = params.buffer;
        this.xr = !!params.xr;
        if (this.xr)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.setXRCompatible(true);
        this.deferred = !!params.enableGPUCanvas || this.xr;
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        this.enableRiveAssetCDN =
            typeof params.enableRiveAssetCDN == "boolean"
                ? params.enableRiveAssetCDN
                : true;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.enablePerfMarks = true;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
    }
    releaseFile() {
        // Release here rather than leaving it to the finalization registry. The
        // native file frees GL-backed resources when its last reference goes, and
        // callers reach this with the renderer's context current; a finalizer runs
        // with none, so those deletes would silently do nothing.
        this.fileFinalizer?.release();
        this.file?.unref();
        this.fileFinalizer = null;
        this.file = null;
    }
    releaseSession() {
        // Known limitation: cleanup() on a file an instance is still drawing
        // deletes the session under it. A RiveFile's creator holds no reference of
        // its own, so their cleanup() can take the count to zero.
        this.session?.delete();
        this.session = null;
    }
    releaseBindableArtboards() {
        this.bindableArtboards.forEach((bindableArtboard) => bindableArtboard.destroy());
    }
    async initData() {
        if (this.src && !this.buffer) {
            try {
                this.buffer = await loadRiveFile(this.src);
            }
            catch (error) {
                if (error instanceof Error) {
                    throw error;
                }
                throw new RiveError(RiveFile.fileLoadErrorMessage);
            }
        }
        if (this.destroyed) {
            return;
        }
        if (this.deferred && this.session === null) {
            this.session = RiveFile.makeDeferredSession(this.runtime);
            // Before the import, so the file's scripts find a headset.
            if (this.xr) {
                this.session?.enableXR?.();
            }
        }
        let loader;
        if (this.assetLoader) {
            // The session reaches out of band assets through here: a resource made
            // by any other factory is dropped when this file draws.
            const loaderWrapper = new _utils__WEBPACK_IMPORTED_MODULE_5__.CustomFileAssetLoaderWrapper(this.runtime, this.assetLoader, this.session);
            loader = loaderWrapper.assetLoader;
        }
        // Load the Rive file
        if (this.enablePerfMarks)
            performance.mark('rive:file-load:start');
        try {
            this.file = await this.runtime.load(new Uint8Array(this.buffer), loader, this.enableRiveAssetCDN, this.session, this.deferDecoding, _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.addFileCloud(this.runtime, this.cloud ?? null));
        }
        catch (error) {
            // The finalizer that would reclaim the session is only registered once
            // the import succeeds, so a failed load has to release it here.
            this.releaseSession();
            throw error;
        }
        if (this.enablePerfMarks) {
            performance.mark('rive:file-load:end');
            performance.measure('rive:file-load', 'rive:file-load:start', 'rive:file-load:end');
        }
        if (this.destroyed) {
            this.releaseFile();
            this.releaseSession();
            return;
        }
        if (this.file === null) {
            // A malformed file resolves to null rather than rejecting. Release the
            // session now: a finalizer for a file that does not exist would keep it
            // alive until GC, or for as long as the caller holds the failed RiveFile.
            this.releaseSession();
            this.fireLoadError(RiveFile.fileLoadErrorMessage);
            return;
        }
        // The finalizer carries the session too: a RiveFile that becomes
        // unreachable without cleanup() would otherwise unref its file on GC and
        // strand the session, which nothing else reclaims.
        const fileFinalizer = new _utils__WEBPACK_IMPORTED_MODULE_5__.FileFinalizer(this.file, this.session);
        this.fileFinalizer = fileFinalizer;
        _utils__WEBPACK_IMPORTED_MODULE_5__.finalizationRegistry.register(this, fileFinalizer);
        this.eventManager.fire({
            type: EventType.Load,
            data: this,
        });
    }
    async loadRiveFileBytes() {
        if (this.enablePerfMarks)
            performance.mark('rive:fetch-riv:start');
        const bufferPromise = this.src
            ? loadRiveFile(this.src)
            : Promise.resolve(this.buffer);
        if (this.enablePerfMarks && this.src) {
            bufferPromise.then(() => {
                performance.mark('rive:fetch-riv:end');
                performance.measure('rive:fetch-riv', 'rive:fetch-riv:start', 'rive:fetch-riv:end');
            });
        }
        return bufferPromise;
    }
    async loadRuntime() {
        if (this.enablePerfMarks)
            performance.mark('rive:await-wasm:start');
        const runtimePromise = _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.awaitInstance();
        if (this.enablePerfMarks) {
            runtimePromise.then(() => {
                performance.mark('rive:await-wasm:end');
                performance.measure('rive:await-wasm', 'rive:await-wasm:start', 'rive:await-wasm:end');
            });
        }
        return runtimePromise;
    }
    async init() {
        // If no source file url specified, it's a bust
        if (!this.src && !this.buffer) {
            this.fireLoadError(RiveFile.missingErrorMessage);
            return;
        }
        try {
            // Kick off the .riv file fetch and WASM module init simultaneously —
            // they have no dependency on each other so both can be in-flight at once.
            const [bufferResolved, runtimeResolved] = await Promise.all([this.loadRiveFileBytes(), this.loadRuntime()]);
            if (this.destroyed) {
                return;
            }
            // .riv file buffer and WASM runtime instance
            this.buffer = bufferResolved;
            this.runtime = runtimeResolved;
            if (this.enablePerfMarks)
                performance.mark('rive:init-data:start');
            await this.initData();
            if (this.enablePerfMarks) {
                performance.mark('rive:init-data:end');
                performance.measure('rive:init-data', 'rive:init-data:start', 'rive:init-data:end');
            }
        }
        catch (error) {
            this.fireLoadError(error instanceof Error ? error.message : RiveFile.fileLoadErrorMessage);
        }
    }
    fireLoadError(message) {
        this.eventManager.fire({
            type: EventType.LoadError,
            data: message,
        });
        throw new RiveError(message);
    }
    /**
     * Subscribe to Rive-generated events
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    on(type, callback) {
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    }
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    off(type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    }
    cleanup() {
        this.referenceCount -= 1;
        if (this.referenceCount <= 0) {
            this.removeAllRiveEventListeners();
            this.releaseFile();
            this.releaseBindableArtboards();
            // Everything imported through the session is gone; the session can go.
            this.releaseSession();
            this.destroyed = true;
        }
    }
    // Deferred is only compiled into some runtime builds, so feature detect it
    // and degrade to an immediate import rather than failing the load.
    static makeDeferredSession(runtime) {
        const session = runtime.makeDeferredSession?.() ?? null;
        if (session === null && !RiveFile.deferredUnsupportedWarned) {
            RiveFile.deferredUnsupportedWarned = true;
            console.warn("Rive: `enableGPUCanvas: true` was ignored because this runtime build has no GPU Canvas support; importing in immediate mode. Use a @rive-app/webgl2 or @rive-app/canvas build with deferred rendering compiled in.");
        }
        return session;
    }
    /**
     * @internal The deferred session this file imported through, or null if it
     * was imported in immediate mode.
     */
    get deferredSession() {
        return this.session;
    }
    /**
     * @internal Whether deferred was asked for, even when this build could not
     * honor it and imported immediate.
     */
    get deferredRequested() {
        return this.deferred;
    }
    /** @internal The session of a file imported with `xr`, for its XR driver. */
    get xrSession() {
        return this.xr ? this.session : null;
    }
    /**
     * @internal Whether this file's session has ever been attached to a renderer.
     * Attaching is once per session, so a claimed file re-imports for the next
     * instance even after the renderer it was bound to is gone.
     */
    get sessionClaimed() {
        return this._sessionClaimed;
    }
    /**
     * @internal Marks this file's session as spent. There is no matching release:
     * a session that has been attached can never replay for another renderer.
     */
    claimSession() {
        this._sessionClaimed = true;
    }
    /**
     * @internal One warning per file however many instances collide on it.
     */
    warnBoundElsewhereOnce() {
        if (this.boundElsewhereWarned) {
            return;
        }
        this.boundElsewhereWarned = true;
        console.warn("Rive: this deferred RiveFile is already bound to another Rive instance's canvas, and a deferred session cannot span canvases. Re-importing the file for this instance (an extra parse of the retained buffer, no extra network request).");
    }
    /**
     * @internal Re-imports this file from its retained buffer into a mode of its
     * own. The copy is owned by whoever asked for it and never joins this file's
     * reference count.
     */
    async reimport(deferred) {
        const copy = new RiveFile({
            buffer: this.buffer,
            assetLoader: this.assetLoader,
            enableRiveAssetCDN: this.enableRiveAssetCDN,
            deferDecoding: this.deferDecoding,
            cloud: this.cloud,
            enablePerfMarks: this.enablePerfMarks,
            enableGPUCanvas: deferred,
            xr: deferred && this.xr,
        });
        await copy.init();
        return copy;
    }
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    removeAllRiveEventListeners(type) {
        this.eventManager.removeAll(type);
    }
    getInstance() {
        if (this.file !== null) {
            this.referenceCount += 1;
            return this.file;
        }
    }
    destroyIfUnused() {
        if (this.referenceCount <= 0) {
            this.cleanup();
        }
    }
    createBindableArtboard(nativeBindableArtboard) {
        if (nativeBindableArtboard != null) {
            const bindableArtboard = new BindableArtboard(nativeBindableArtboard);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(bindableArtboard, bindableArtboard.nativeArtboard);
            this.bindableArtboards.push(bindableArtboard);
            return bindableArtboard;
        }
        return null;
    }
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    getArtboard(name) {
        const nativeArtboard = this.file.artboardByName(name);
        if (nativeArtboard != null) {
            return new Artboard(nativeArtboard, this);
        }
    }
    getBindableArtboard(name) {
        const nativeArtboard = this.file.bindableArtboardByName(name);
        return this.createBindableArtboard(nativeArtboard);
    }
    getDefaultBindableArtboard() {
        const nativeArtboard = this.file.bindableArtboardDefault();
        return this.createBindableArtboard(nativeArtboard);
    }
    internalBindableArtboardFromArtboard(artboard) {
        const nativeBindableArtboard = this.file.internalBindableArtboardFromArtboard(artboard);
        return this.createBindableArtboard(nativeBindableArtboard);
    }
    viewModelByName(name) {
        const viewModel = this.file.viewModelByName(name);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    }
    /**
     * @returns the names of the file's global view models, in file order.
     */
    globalViewModelNames() {
        return this.file.globalViewModelNames();
    }
}
// Error message for missing source or buffer
RiveFile.missingErrorMessage = "Rive source file or data buffer required";
// Error message for file load error
RiveFile.fileLoadErrorMessage = "The file failed to load";
// Deferred support is per build, so the warning is per page, not per file.
RiveFile.deferredUnsupportedWarned = false;
class Rive {
    /**
     * Deprecation warnings to silence, by {@link DeprecationId}. Each warning
     * prints the id needed to silence it, so you can copy it out of the console.
     *
     * ```ts
     * Rive.suppressDeprecationWarnings = ["rive-events", "text-runs"];
     * ```
     *
     * Assigning replaces the whole list.
     * There is no option to silence everything
     */
    static get suppressDeprecationWarnings() {
        return Object.freeze(Array.from(suppressedDeprecations));
    }
    static set suppressDeprecationWarnings(ids) {
        setSuppressedDeprecations(ids);
    }
    // Canvas pixels per CSS pixel: the device pixel ratio, times the renderer's
    // shrink while the canvas keeps the size it was shrunk to.
    get canvasPixelRatio() {
        const limited = this._sizeLimitedCanvas;
        const scale = limited &&
            limited.width === this.canvas?.width &&
            limited.height === this.canvas?.height
            ? limited.scale
            : 1;
        return this._devicePixelRatioUsed * scale;
    }
    constructor(params) {
        // Tracks if a Rive file is loaded
        this.loaded = false;
        // Tracks if a Rive file is destroyed
        this.destroyed = false;
        // Reference of an object that handles any observers for the animation
        this._observed = null;
        /**
         * Tracks if a Rive file is loaded; we need this in addition to loaded as some
         * commands (e.g. contents) can be called as soon as the file is loaded.
         * However, playback commands need to be queued and run in order once initial
         * animations and autoplay has been sorted out. This applies to play, pause,
         * and start.
         */
        this.readyForPlaying = false;
        // Deferred rendering was requested for this instance. The file it renders
        // has the final say, since a file's mode is fixed at import.
        this.deferredRenderer = false;
        this.xr = false;
        this._xrDriver = null;
        this._xrPointer = null;
        // Set for the one draw that starts or follows the end of an XR session.
        this._xrSessionChanged = false;
        // Whether a deferred instance may hand its canvas to the replay worker.
        this.useReplayWorker = true;
        // Decides the context attributes on every init(); cleared if the renderer can't inkbleed.
        this._inkbleedCapable = false;
        this._inkbleed = false;
        // Whether this instance imported the file in `riveFile` (true) or the caller
        // supplied it (false). Only a file we imported may be released without a
        // matching getInstance(): a caller's file is theirs however this init ends.
        this.ownsRiveFile = false;
        // Runtime artboard
        this.artboard = null;
        // place to clear up pointer/touch event listeners
        this.eventCleanup = null;
        // Manages keyboard and DOM-focus interactions for the canvas.
        this._keyboardInteractions = null;
        // Polls game controllers and forwards input to the first playing state machine.
        this._gamepadInteractions = null;
        this.shouldDisableRiveListeners = false;
        this.shouldDisableGamepad = false;
        this._gamepadOptions = {
            requireFocus: false,
        };
        this.automaticallyHandleEvents = false;
        this.dispatchPointerExit = true;
        // Allow all pointers to be passed to the runtime
        this.enableMultiTouch = false;
        // Allow the runtime to automatically load assets hosted in Rive's runtime.
        this.enableRiveAssetCDN = true;
        // Forwarded to the file this instance imports itself.
        this.deferDecoding = false;
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode.Disabled;
        this.semanticsOptions = {
            riveCanvasLabel: "Rive animation",
        };
        /** True when this instance may drain semantics and render the overlay. */
        this._semanticsActive = false;
        // Keep a local value of the set volume to update it asynchronously
        this._volume = 1;
        // Keep a local value of the set width to update it asynchronously
        this._artboardWidth = undefined;
        // Keep a local value of the set height to update it asynchronously
        this._artboardHeight = undefined;
        // Keep a local value of the device pixel ratio used in rendering and canvas/artboard resizing
        this._devicePixelRatioUsed = 1;
        // The canvas size the renderer shrank the canvas to, and by how much.
        this._sizeLimitedCanvas = null;
        // Whether the canvas element's size is 0
        this._hasZeroSize = false;
        // Whether a draw operation needs to be forced
        this._needsRedraw = false;
        // Canvas width and height. Values are lazily updated so they might
        // not be in sync with current canvas size.
        this._currentCanvasWidth = 0;
        this._currentCanvasHeight = 0;
        // Audio event listener
        this._audioEventListener = null;
        // draw method bound to the class
        this._boundDraw = null;
        // Page visibility handler — prevents state machine advancing / rAF from being invoked with large time delta
        // when the browser tab is switched back to after being hidden.
        this._pageVisibilityHandler = null;
        // True only when the page visibility handler itself cancelled an active frame.
        // Set by stopRendering(), cleared by startRendering(). Prevents the
        // visibilitychange handler from restarting a rendering loop the caller intentionally stopped.
        this._explicitlyStoppedRendering = false;
        this._enableSettling = false;
        // Bumped by every wake. draw() compares it to its frame-start value and
        // doesn't settle if a wake happened mid-frame (e.g. from a callback), since
        // that change wasn't advanced.
        this._wakeGeneration = 0;
        // Registered on bound view model instances so their writes restart this instance's loop.
        this._wakeFromViewModel = () => this.wake();
        this._viewModelInstance = null;
        // User-provided global view model instances, keyed by their global view
        // model's name. Globals not present here are still driven by the default
        // instances the runtime seeds; the getter only surfaces instances the user
        // has explicitly set.
        this._globalViewModelInstances = new Map();
        this._dataEnums = null;
        this._tabIndex = null;
        this._prevHasFocus = false;
        this._prevWantsTextInputSession = false;
        // Pointer-down defers the proxy focus: mousedown's default would refocus the canvas and
        // touchstart isn't user activation; pointer-up focuses it.
        this._inPointerDownDrain = false;
        this._focusOptions = {
            allowFocusInterrupt: false,
        };
        // Tracks the semantic tree for the given graphic
        this._semanticTree = null;
        this._accessibilityOverlay = null;
        /**
         * True when an input to the accessibility overlay's artboard→canvas transform
         * (layout fit/alignment/bounds, devicePixelRatio, or layout scale) has changed
         * and the matrix must be recomputed on the next overlay update. Avoids calling
         * computeAlignment every frame when only the semantic tree changed.
         */
        this._overlayTransformDirty = true;
        // Module-level counter for unique instance IDs for semantic overlay containers
        this._instanceId = `${nextRiveInstanceId++}`;
        this.drawOptimization = DrawOptimizationOptions.DrawOnChanged;
        // When true, emits performance.mark/measure entries for load and render.
        this.enablePerfMarks = false;
        // Durations to generate a frame for the last second. Used for performance profiling.
        this.durations = [];
        this.frameTimes = [];
        this.frameCount = 0;
        this.isTouchScrollEnabled = false;
        this.onCanvasResize = (hasZeroSize) => {
            const toggledDisplay = this._hasZeroSize !== hasZeroSize;
            this._hasZeroSize = hasZeroSize;
            if (!hasZeroSize) {
                if (toggledDisplay) {
                    this.resizeDrawingSurfaceToCanvas();
                }
            }
            else if (!this._layout.maxX || !this._layout.maxY) {
                this.resizeToCanvas();
            }
        };
        this.isEditingHostFocused = () => this._keyboardInteractions?.isEditingHostFocused() ?? false;
        this.isFocusWithinCanvas = () => {
            if (typeof document === "undefined") {
                return false;
            }
            // Inside a shadow root, document.activeElement is the shadow host.
            const root = this.canvas instanceof HTMLCanvasElement ? this.canvas.getRootNode() : null;
            const active = (typeof ShadowRoot !== "undefined" && root instanceof ShadowRoot
                ? root.activeElement
                : null) ?? document.activeElement;
            if (!active) {
                return false;
            }
            // Canvas, overlay and the text input proxy.
            if (this._keyboardInteractions) {
                return this._keyboardInteractions.isInFocusDomain(active);
            }
            if (active === this.canvas) {
                return true;
            }
            const overlay = this._accessibilityOverlay?.getSemanticOverlayContainer() ?? null;
            return !!overlay && overlay.contains(active);
        };
        // rAF time of the last frame; 0 makes the next frame start the clock.
        this.lastRenderTime = 0;
        // Tracks the current animation frame request
        this.frameRequestId = null;
        /**
         * Used be draw to track when a second of active rendering time has passed.
         * Used for debugging purposes
         */
        this.renderSecondTimer = 0;
        this._boundDraw = this.draw.bind(this);
        if (typeof document !== 'undefined') {
            this._pageVisibilityHandler = this._onPageVisibilityChange.bind(this);
            document.addEventListener('visibilitychange', this._pageVisibilityHandler);
        }
        this.canvas = params.canvas;
        if (params.canvas.constructor === HTMLCanvasElement) {
            this._observed = observers.add(this.canvas, this.onCanvasResize);
        }
        this._currentCanvasWidth = this.canvas.width;
        this._currentCanvasHeight = this.canvas.height;
        this.src = params.src;
        this.buffer = params.buffer;
        this.riveFile = params.riveFile;
        this.layout = params.layout ?? new Layout();
        this.shouldDisableRiveListeners = !!params.shouldDisableRiveListeners;
        this.shouldDisableGamepad = !!params.shouldDisableGamepad;
        this._gamepadOptions = params.gamepadOptions ?? this._gamepadOptions;
        this.isTouchScrollEnabled = !!params.isTouchScrollEnabled;
        if (params.automaticallyHandleEvents) {
            warnOnce(DeprecationKeys.riveEvents, "The `automaticallyHandleEvents` parameter is deprecated. " +
                riveEventsDeprecationWarning);
        }
        this.automaticallyHandleEvents = !!params.automaticallyHandleEvents;
        this.dispatchPointerExit =
            params.dispatchPointerExit === false
                ? params.dispatchPointerExit
                : this.dispatchPointerExit;
        this.enableMultiTouch = !!params.enableMultiTouch;
        this.drawOptimization = params.drawingOptions ?? this.drawOptimization;
        this._enableSettling = !!params.enableSettling;
        if (this._enableSettling) {
            settlingEnabledInstanceCount++;
        }
        this.enableRiveAssetCDN =
            params.enableRiveAssetCDN === undefined
                ? true
                : params.enableRiveAssetCDN;
        this.deferDecoding = !!params.deferDecoding;
        this.cloud = params.cloud && (0,_runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.cloudOptions)(params.cloud);
        this.enablePerfMarks = !!params.enablePerfMarks;
        if (this.enablePerfMarks)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.enablePerfMarks = true;
        this._focusOptions = params.focusOptions ?? this._focusOptions;
        this._tabIndex = params.tabIndex ?? null;
        this.xr = !!params.xr;
        if (this.xr)
            _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.setXRCompatible(true);
        this.deferredRenderer = !!params.enableGPUCanvas || this.xr;
        this.useReplayWorker = (params.useReplayWorker ?? true) && !this.xr;
        this._inkbleedCapable = !!params.enableInkbleed;
        this._inkbleed = this._inkbleedCapable;
        // New event management system
        this.eventManager = new EventManager();
        if (params.onLoad)
            this.on(EventType.Load, params.onLoad);
        if (params.onLoadError)
            this.on(EventType.LoadError, params.onLoadError);
        if (params.onPlay)
            this.on(EventType.Play, params.onPlay);
        if (params.onPause)
            this.on(EventType.Pause, params.onPause);
        if (params.onStop)
            this.on(EventType.Stop, params.onStop);
        if (params.onLoop)
            this.on(EventType.Loop, params.onLoop);
        if (params.onStateChange)
            this.on(EventType.StateChange, params.onStateChange);
        if (params.onAdvance)
            this.on(EventType.Advance, params.onAdvance);
        /**
         * @deprecated Use camelCase'd versions instead.
         */
        if (params.onload && !params.onLoad)
            this.on(EventType.Load, params.onload);
        if (params.onloaderror && !params.onLoadError)
            this.on(EventType.LoadError, params.onloaderror);
        if (params.onplay && !params.onPlay)
            this.on(EventType.Play, params.onplay);
        if (params.onpause && !params.onPause)
            this.on(EventType.Pause, params.onpause);
        if (params.onstop && !params.onStop)
            this.on(EventType.Stop, params.onstop);
        if (params.onloop && !params.onLoop)
            this.on(EventType.Loop, params.onloop);
        if (params.onstatechange && !params.onStateChange)
            this.on(EventType.StateChange, params.onstatechange);
        /**
         * Asset loading
         */
        if (params.assetLoader)
            this.assetLoader = params.assetLoader;
        // Hook up the task queue
        this.taskQueue = new TaskQueueManager(this.eventManager);
        this.init({
            src: this.src,
            buffer: this.buffer,
            riveFile: this.riveFile,
            autoplay: params.autoplay,
            autoBind: params.autoBind,
            stateMachine: params.stateMachine,
            animations: params.animations,
            stateMachines: params.stateMachines,
            artboard: params.artboard,
            useOffscreenRenderer: params.useOffscreenRenderer,
            tabIndex: params.tabIndex,
            semanticsMode: params.semanticsMode,
            semanticsOptions: params.semanticsOptions,
            enableGPUCanvas: this.deferredRenderer,
        });
    }
    get viewModelCount() {
        return this.file.viewModelCount();
    }
    // Alternative constructor to build a Rive instance from an interface/object
    static new(params) {
        warnOnce(DeprecationKeys.legacyConstructors, "This function is deprecated: please use `new Rive({})` instead");
        return new Rive(params);
    }
    /**
     * @experimental Turns on semantics and the accessibility overlay for this
     * instance. Idempotent; safe to call before or after load. Use this to drive
     * a consumer-controlled accessibility toggle when constructed with the
     * default {@link SemanticMode.Disabled}.
     */
    enableSemantics() {
        this.wake();
        this.semanticsMode = _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode.Enabled;
        this.activateSemantics();
    }
    activateSemantics() {
        if (this._semanticsActive || this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode.Disabled) {
            return;
        }
        this._semanticsActive = true;
        this.syncSemanticsOnStateMachines();
    }
    syncSemanticsOnStateMachines() {
        if (!this._semanticsActive || !this.animator) {
            return;
        }
        for (const stateMachine of this.animator.stateMachines) {
            stateMachine.enableSemantics();
        }
    }
    /**
     * Tears down the semantic tree and accessibility overlay. The overlay captures the
     * active state machine in its action closures, so it must not outlive the
     * instances it points at (reset/load delete them)
     */
    cleanupSemantics() {
        this._semanticTree = null;
        if (this._accessibilityOverlay) {
            this._accessibilityOverlay.destroy();
            this._accessibilityOverlay = null;
        }
    }
    // Event handler for when audio context becomes available
    onSystemAudioChanged() {
        this.volume = this._volume;
    }
    // Initializes the Rive object either from constructor or load()
    init({ src, buffer, riveFile, stateMachine, animations, stateMachines, artboard, autoplay = false, useOffscreenRenderer = false, autoBind = false, tabIndex, semanticsMode, semanticsOptions, enableGPUCanvas, }) {
        if (this.destroyed) {
            return;
        }
        // Validated before any state changes, so a call with no source leaves a
        // running instance untouched.
        if (!src && !buffer && !riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        // Reload releases the outgoing file in the same order cleanup() uses:
        // artboard, then the renderer's session, then the file. The artboard goes
        // first because it holds an rcp<File> and its resources came from the
        // session about to be released. stop() has already deleted the animation
        // and state machine instances; reload deliberately skips cleanupInstances(),
        // which would also drop the event listeners load() keeps in place.
        if (this.artboard) {
            // Free GPU-backed resources with their own context current. No-op on
            // the canvas2d build.
            this.renderer?.bindContext?.();
            this.animator?.stop();
            this.artboard.delete();
            this.artboard = null;
        }
        // Detach before the session is deleted: the handle dies with it.
        if (this.renderer) {
            this.renderer.detachSession?.();
        }
        this.releaseCurrentRiveFile(/* isTeardown */ false);
        this.src = src;
        this.buffer = buffer;
        this.riveFile = riveFile;
        // initData flips this if it ends up importing the file itself.
        this.ownsRiveFile = false;
        // Sticky across reloads so a constructor-set flag survives; an explicit
        // `false` still turns it off.
        this.deferredRenderer = enableGPUCanvas ?? this.deferredRenderer;
        this._tabIndex = tabIndex ?? null;
        this.semanticsMode = semanticsMode ?? _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode.Disabled;
        this.semanticsOptions = semanticsOptions ?? this.semanticsOptions;
        // Names of the animations and state machines that should be initialized
        const { startingAnimationNames, startingStateMachineNames } = resolveStartingPlayback({
            stateMachine,
            animations,
            stateMachines,
        });
        // Ensure loaded is marked as false if loading new file
        this.loaded = false;
        this.readyForPlaying = false;
        this.lastRenderTime = 0;
        // Ensure the runtime is loaded. On WebGPU, also wait for a device, which
        // is replaced asynchronously after the last one was lost; a failure
        // surfaces when the renderer is made.
        _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.awaitInstance()
            .then((runtime) => runtime.initWebGPU
            ? runtime.initWebGPU().then(() => runtime, () => runtime)
            : runtime)
            .then((runtime) => {
            if (this.destroyed) {
                return;
            }
            this.runtime = runtime;
            runtime.onAssetChange = Rive.wakeSettledInstances;
            this.removeRiveListeners();
            // load() reinitializes without cleanupInstances(); drop any stale overlay
            // bound to the previous file's state machines (no-op on first construct).
            this.cleanupSemantics();
            this.deleteRiveRenderer();
            // Read before making the renderer: a WebGPU canvas with no size comes
            // back from it 1x1.
            const unsized = !(this.canvas.width || this.canvas.height);
            // Get the canvas where you want to render the animation and create a renderer
            if (this.enablePerfMarks)
                performance.mark('rive:make-renderer:start');
            try {
                // Always immediate at creation; a deferred file attaches its session
                // to this renderer once the file has loaded.
                this.renderer = this.runtime.makeRenderer(this.canvas, useOffscreenRenderer, {
                    inkbleed: this._inkbleedCapable,
                    xr: this.xr,
                    // An immediate file would only re-import for the worker.
                    replayWorker: this.deferredRenderer &&
                        (this.riveFile?.deferredRequested ?? true) &&
                        this.useReplayWorker,
                    onCanvasSizeLimited: (width, height) => this.followRendererResize(width, height),
                    // Draws notice a restored context, so one has to be scheduled.
                    onContextRestored: () => {
                        this.removeFromSettledInstances();
                        if (!this._explicitlyStoppedRendering) {
                            this.scheduleRendering();
                        }
                    },
                });
                if (!this.renderer) {
                    throw new Error("Renderer is null, cannot render Rive on the canvas.");
                }
            }
            catch (e) {
                console.error(e);
                throw new RiveError(this.runtime.initWebGPU
                    ? "Unable to create the renderer, your environment may not support WebGPU. Try the @rive-app/webgl2 runtime as an alternative."
                    : "Unable to create the renderer, your environment may not support WebGL. Try the @rive-app/canvas runtime as an alternative.");
            }
            if (this._inkbleedCapable) {
                this.applyInkbleed();
            }
            if (this.enablePerfMarks) {
                performance.mark('rive:make-renderer:end');
                performance.measure('rive:make-renderer', 'rive:make-renderer:start', 'rive:make-renderer:end');
            }
            // Initial size adjustment based on devicePixelRatio if no width/height are
            // specified explicitly
            if (unsized) {
                this.resizeDrawingSurfaceToCanvas();
            }
            // Load Rive data from a source uri or a data buffer
            this.initData(artboard, startingAnimationNames, startingStateMachineNames, autoplay, autoBind)
                .then((hasInitialized) => {
                if (hasInitialized) {
                    return this.setupRiveListeners();
                }
            })
                .catch((e) => {
                // initData already catches RiveErrors for load issues like artboard/state machine initialization
                // failures, so just console error and catch here so we don't double-fire the LoadError event
                console.error(e);
            });
        })
            .catch((e) => {
            this.eventManager.fire({ type: EventType.LoadError, data: e.message });
        });
    }
    /**
     * Setup Rive Listeners on the canvas
     * @param riveListenerOptions - Enables TouchEvent events on the canvas. Set to true to allow
     * touch scrolling on the canvas element on touch-enabled devices
     * i.e. { isTouchScrollEnabled: true }
     */
    setupRiveListeners(riveListenerOptions) {
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        if (!this.shouldDisableRiveListeners) {
            const playingStateMachines = this.animator.stateMachines.filter((sm) => sm.playing);
            const activeStateMachines = playingStateMachines
                .filter((sm) => this.runtime.hasListeners(sm.instance))
                .map((sm) => sm.instance);
            let touchScrollEnabledOption = this.isTouchScrollEnabled;
            let dispatchPointerExit = this.dispatchPointerExit;
            let enableMultiTouch = this.enableMultiTouch;
            if (riveListenerOptions &&
                "isTouchScrollEnabled" in riveListenerOptions) {
                touchScrollEnabledOption = riveListenerOptions.isTouchScrollEnabled;
            }
            this.eventCleanup = (0,_utils__WEBPACK_IMPORTED_MODULE_5__.registerTouchInteractions)({
                canvas: this.canvas,
                artboard: this.artboard,
                stateMachines: activeStateMachines,
                renderer: this.renderer,
                rive: this.runtime,
                fit: this._layout.runtimeFit(this.runtime),
                alignment: this._layout.runtimeAlignment(this.runtime),
                isTouchScrollEnabled: touchScrollEnabledOption,
                dispatchPointerExit: dispatchPointerExit,
                enableMultiTouch: enableMultiTouch,
                layoutScaleFactor: this._layout.layoutScaleFactor,
                advanceAndDrain: this.advanceAndDrainForPointer.bind(this),
                wake: this.wake.bind(this),
                summonKeyboard: this.summonKeyboardForGesture.bind(this),
                isTextProxyFocused: this.isEditingHostFocused,
            });
            this.ensureKeyboardInteractions();
            this.ensureGamepadInteractions();
        }
    }
    // Assumes a single state machine drives focus.
    get focusStateMachine() {
        return this.animator.stateMachines.find((sm) => sm.playing && sm.hasFocusNodes);
    }
    /**
     * Wire keyboard interactions when a playing state machine has focus nodes.
     * Called at listener setup and lazily each frame so late-bound bindable artboards work.
     */
    ensureKeyboardInteractions() {
        if (this._keyboardInteractions ||
            this.shouldDisableRiveListeners ||
            typeof window === "undefined" ||
            !(this.canvas instanceof HTMLCanvasElement)) {
            return;
        }
        const smWithFocusNodes = this.focusStateMachine;
        if (!smWithFocusNodes) {
            return;
        }
        const currentCanvasTabIndex = this.canvas.tabIndex;
        if (currentCanvasTabIndex === -1 || isNaN(currentCanvasTabIndex)) {
            this.canvas.tabIndex = (this._tabIndex !== null ? this._tabIndex : 0);
        }
        this._keyboardInteractions = new _utils__WEBPACK_IMPORTED_MODULE_5__.KeyboardInteractions({
            canvas: this.canvas,
            stateMachine: smWithFocusNodes.instance,
            hasFocusNodes: true,
            getOverlayElement: () => this._accessibilityOverlay?.getSemanticOverlayContainer() ?? null,
            onInput: () => this.wake(),
        });
    }
    /** Runs inside touchend/mouseup so focusing the proxy raises the mobile keyboard. */
    summonKeyboardForGesture() {
        if (!this._keyboardInteractions)
            return;
        const activeSm = this.focusStateMachine;
        if (!activeSm)
            return;
        if (this.wantsTextInputSession(activeSm.focusState().expectsTextInput)) {
            this._keyboardInteractions.summonForPointer();
        }
    }
    /** expectsTextInput (not key listeners alone), and with semantics on a textField. */
    wantsTextInputSession(expectsTextInput) {
        if (!expectsTextInput)
            return false;
        const node = this._semanticTree?.focusedNode();
        return node === undefined || node.role === _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticRole.textField;
    }
    advanceAndDrainForPointer(elapsedTime, options) {
        this.wake();
        if (!options?.pointerDown) {
            this.advanceAndReportChanges(elapsedTime);
            return;
        }
        this._inPointerDownDrain = true;
        try {
            this.advanceAndReportChanges(elapsedTime);
        }
        finally {
            this._inPointerDownDrain = false;
        }
    }
    cleanupKeyboardInteractions() {
        if (this._keyboardInteractions) {
            this._keyboardInteractions.cleanup();
            this._keyboardInteractions = null;
        }
        this._prevWantsTextInputSession = false;
        this._accessibilityOverlay?.releaseEditingHost(null, null);
    }
    // Survives play/pause/stop so the state machine only receives missed changes on resume.
    ensureGamepadInteractions() {
        if (this._gamepadInteractions ||
            this.shouldDisableGamepad ||
            this.shouldDisableRiveListeners) {
            return;
        }
        this._gamepadInteractions = new _utils__WEBPACK_IMPORTED_MODULE_5__.GamepadInteractions({
            requireFocus: !!this._gamepadOptions.requireFocus,
            isFocusWithin: this.isFocusWithinCanvas,
            onPadConnected: () => this.wake(),
        });
    }
    cleanupGamepadInteractions() {
        this._gamepadInteractions?.dispose();
        this._gamepadInteractions = null;
    }
    /**
     * Remove Rive Listeners setup on the canvas
     */
    removeRiveListeners() {
        if (this.eventCleanup) {
            this.eventCleanup();
            this.eventCleanup = null;
        }
        this.cleanupKeyboardInteractions();
    }
    /**
     * If the instance has audio and the system audio is not ready
     * we hook the instance to the audio manager
     */
    initializeAudio() {
        // Initialize audio if needed
        if (audioManager.status == SystemAudioStatus.UNAVAILABLE) {
            if (this.file.hasAudio ||
                (this.artboard?.hasAudio && this._audioEventListener === null)) {
                this._audioEventListener = {
                    type: EventType.AudioStatusChange,
                    callback: () => this.onSystemAudioChanged(),
                };
                audioManager.add(this._audioEventListener);
                audioManager.establishAudio();
            }
        }
    }
    initArtboardSize() {
        if (!this.artboard)
            return;
        // Use preset values if they are not undefined
        this._artboardWidth = this.artboard.width =
            this._artboardWidth || this.artboard.width;
        this._artboardHeight = this.artboard.height =
            this._artboardHeight || this.artboard.height;
    }
    // Initializes runtime with Rive data and preps for playing.
    // Returns true for successful initialization.
    async initData(artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        try {
            // A caller-supplied riveFile is theirs to release; one we import here is
            // ours, which matters if a deferred fallback replaces it below.
            this.ownsRiveFile = this.riveFile == null;
            if (this.ownsRiveFile) {
                const riveFile = new RiveFile({
                    src: this.src,
                    buffer: this.buffer,
                    enableRiveAssetCDN: this.enableRiveAssetCDN,
                    deferDecoding: this.deferDecoding,
                    cloud: this.cloud,
                    assetLoader: this.assetLoader,
                    enablePerfMarks: this.enablePerfMarks,
                    // The instance owns this file, so its flag is the file's flag.
                    enableGPUCanvas: this.deferredRenderer,
                    xr: this.xr,
                });
                this.riveFile = riveFile;
                await riveFile.init();
                if (this.destroyed) {
                    // In the very unlikely scenario where the rive file created by this Rive is shared by
                    // another rive file, we only want to destroy it if this file is the only owner.
                    riveFile.destroyIfUnused();
                    return false;
                }
            }
            // May replace this.riveFile with a re-import, so it runs before the
            // instance takes its reference. Skipped unless something deferred is in
            // play, so the default path stays synchronous through to the load event.
            if (this.riveFile.deferredSession !== null ||
                this.deferredRenderer ||
                this.renderer?.replaysOnWorker?.() === true) {
                // Asked for when the runtime loaded, so the wait overlapped the fetch
                // and import.
                if (this.renderer?.replaysOnWorker?.() === true) {
                    await _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.awaitReplayCaps();
                }
                if (!this.destroyed) {
                    await this.resolveDeferredRendering();
                }
                if (this.destroyed) {
                    // cleanup() ran during a re-import. Taking a reference now would
                    // resurrect a file this instance is never going to draw. Only ours
                    // to release — a caller-supplied file stays theirs.
                    if (this.ownsRiveFile) {
                        this.riveFile?.destroyIfUnused();
                    }
                    return false;
                }
            }
            this.file = this.riveFile.getInstance();
            // Initialize and draw frame
            this.initArtboard(artboardName, animationNames, stateMachineNames, autoplay, autoBind);
            // Initialize the artboard size
            this.initArtboardSize();
            // Check for audio
            this.initializeAudio();
            if (this.semanticsMode === _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticMode.Enabled) {
                this.activateSemantics();
            }
            else if (this._semanticsActive) {
                this.syncSemanticsOnStateMachines();
            }
            // Everything's set up, emit a load event
            try {
                this.loaded = true;
                this.eventManager.fire({
                    type: EventType.Load,
                    data: this.src ?? "buffer",
                });
            }
            catch (e) {
                // If any synchronous errors surface from the user-supplied onLoad callback,
                // this will console.error the error but will not invoke LoadError (onLoadError).
                // Notably, this will not interfere with Rive rendering
                console.error(e);
            }
            // Only initialize paused state machines after the load event has been fired
            // to allow users to initialize inputs and view models before the first advance
            this.animator.advanceIfPaused();
            // Flag ready for playback commands and clear the task queue; this order
            // is important or it may infinitely recurse
            this.readyForPlaying = true;
            this.taskQueue.process();
            this.drawFrame();
            return true;
        }
        catch (error) {
            // Invoke LoadError for errors with loading the configured Artboard + State Machine
            const msg = resolveErrorMessage(error);
            this.eventManager.fire({ type: EventType.LoadError, data: msg });
            return Promise.reject(msg);
        }
    }
    /**
     * Settles which rendering mode this Rive instance runs in. The file dictates: its rendering mode
     * is fixed at import, and an immediate renderer silently drops a deferred
     * file's resources. Every mismatch warns and degrades to something that
     * renders, so users shouldn't have a blank canvas. A fallback self-reimport replaces `this.riveFile`;
     * only a file this instance imported is released when that happens.
     */
    async resolveDeferredRendering() {
        const file = this.riveFile;
        const ownsFile = this.ownsRiveFile;
        const renderer = this.renderer;
        const session = file.deferredSession;
        // A canvas on the replay worker can only draw what a session records.
        const deferredOnly = renderer?.replaysOnWorker?.() === true;
        if (session === null) {
            if (deferredOnly) {
                console.warn("Rive: this canvas draws on the replay worker, which only replays GPU Canvas files. Re-importing the file with `enableGPUCanvas: true` for this instance.");
                const { attached } = await this.attachDeferredCopy(file, renderer);
                if (attached && ownsFile) {
                    file.destroyIfUnused();
                }
                return;
            }
            // No second warning when the file asked for deferred and the build
            // could not honor it; the unsupported-build warning already fired, and
            // telling the user to set a flag they set would mislead.
            if (this.deferredRenderer && !file.deferredRequested) {
                console.warn("Rive: `enableGPUCanvas: true` was ignored because this RiveFile was imported without it. The mode is fixed at import: construct the RiveFile with `enableGPUCanvas: true` to opt in.");
            }
            return;
        }
        if (!this.deferredRenderer) {
            console.warn("Rive: this RiveFile was imported with `enableGPUCanvas: true`, so this instance renders deferred even though `enableGPUCanvas` is false on the instance. An immediate renderer would drop the file's deferred resources and draw nothing.");
        }
        const attachSession = renderer?.attachSession;
        if (typeof attachSession !== "function") {
            // Offscreen renderers share one context across canvases, which a session
            // cannot record for. An immediate copy of the file still renders.
            console.warn("Rive: this renderer cannot replay a deferred session (`useOffscreenRenderer` is not supported with deferred rendering). Re-importing the file in immediate mode for this instance.");
            const immediate = await file.reimport(false);
            if (this.destroyed) {
                // cleanup() ran while we were importing; nothing will use this copy.
                immediate.destroyIfUnused();
                return;
            }
            this.riveFile = immediate;
            this.ownsRiveFile = true;
            if (ownsFile) {
                // Nothing else can reach the deferred import we just walked away from.
                file.destroyIfUnused();
            }
            return;
        }
        // Never re-offered once claimed, even if that renderer is gone: the
        // resources the session's stream refers to died with it.
        if (!file.sessionClaimed && attachSession.call(renderer, session)) {
            file.claimSession();
            return;
        }
        // Bound to another instance. Re-import from the retained buffer into a
        // session of our own.
        file.warnBoundElsewhereOnce();
        const { copy, attached } = await this.attachDeferredCopy(file, renderer);
        if (attached || this.destroyed) {
            return;
        }
        if (deferredOnly) {
            console.warn("Rive: could not attach the re-imported file's deferred session to this canvas, which draws on the replay worker and has no immediate fallback.");
            return;
        }
        // The copy's session could not take this canvas either (this renderer
        // already holds one). An immediate re-import still renders; a deferred file
        // on an immediate renderer would drop its resources and draw nothing.
        console.warn("Rive: could not attach the re-imported file's deferred session to this canvas; falling back to immediate rendering for this instance.");
        // If a leftover session is why the attach failed, it would keep routing
        // the immediate file's draws into its recorder, which drops them.
        renderer.detachSession?.();
        const fallback = await file.reimport(false);
        // The deferred copy was only ever ours, so it always goes.
        copy.destroyIfUnused();
        if (this.destroyed) {
            fallback.destroyIfUnused();
            return;
        }
        this.riveFile = fallback;
        this.ownsRiveFile = true;
        if (ownsFile) {
            file.destroyIfUnused();
        }
    }
    // Reloads what this instance was playing. State the reload does not carry,
    // such as a view model instance bound by hand, starts over.
    reloadForRestoredContext() {
        // A copy re-imported for this instance kept no source to reload from.
        const riveFile = this.ownsRiveFile ? undefined : this.riveFile;
        if (!this.src && !this.buffer && !riveFile) {
            this.stopRendering();
            if (!Rive.replayContextLostWarned) {
                Rive.replayContextLostWarned = true;
                console.warn("Rive: the replay worker's WebGL context was restored, but this instance has no `src` or `buffer` to reload from, so its canvas stays blank.");
            }
            return;
        }
        this.load({
            src: this.src,
            buffer: this.buffer,
            riveFile,
            artboard: this.activeArtboard,
            animations: this.playingAnimationNames.concat(this.pausedAnimationNames),
            stateMachines: this.playingStateMachineNames.concat(this.pausedStateMachineNames),
            autoplay: this.isPlaying,
            autoBind: this._viewModelInstance !== null,
            enableGPUCanvas: this.deferredRenderer,
        });
    }
    /**
     * Re-imports `file` deferred and attaches the copy's session to `renderer`.
     * The copy becomes this instance's file either way, unless the instance was
     * destroyed while it imported.
     */
    async attachDeferredCopy(file, renderer) {
        const copy = await file.reimport(true);
        if (this.destroyed) {
            // The renderer was deleted while we imported; attaching to it would hand
            // embind a deleted object.
            copy.destroyIfUnused();
            return { copy, attached: false };
        }
        this.riveFile = copy;
        this.ownsRiveFile = true;
        const copySession = copy.deferredSession;
        const attached = copySession !== null && renderer.attachSession?.(copySession) === true;
        if (attached) {
            copy.claimSession();
        }
        return { copy, attached };
    }
    // Initialize for playback
    initArtboard(artboardName, animationNames, stateMachineNames, autoplay, autoBind) {
        if (!this.file) {
            return;
        }
        // Fetch the artboard
        const rootArtboard = artboardName
            ? this.file.artboardByName(artboardName)
            : this.file.defaultArtboard();
        // Check we have a working artboard
        if (!rootArtboard) {
            throw new RiveError("Invalid artboard name or no default artboard");
        }
        this.artboard = rootArtboard;
        rootArtboard.volume = this._volume * audioManager.systemVolume;
        this.reportDisplayScale();
        // A new artboard has to be drawn, so a settled loop restarts.
        this.wake();
        // Initialize the animator
        this.animator = new Animator(this.runtime, this.artboard, this.eventManager);
        this.animator.onInputChange = () => this.wake();
        // Initialize the animations; as loaded hasn't happened yet, we need to
        // suppress firing the play/pause events until the load event has fired. To
        // do this we tell the animator to suppress firing events, and add event
        // firing to the task queue.
        let instanceNames;
        if (animationNames.length > 0 || stateMachineNames.length > 0) {
            instanceNames = animationNames.concat(stateMachineNames);
            this.animator.initLinearAnimations(animationNames, autoplay);
            this.animator.initStateMachines(stateMachineNames, autoplay, this._semanticsActive);
        }
        else {
            instanceNames = [this.animator.atLeastOne(autoplay, false, this._semanticsActive)];
        }
        // Queue up firing the playback events
        this.taskQueue.add({
            event: {
                type: autoplay ? EventType.Play : EventType.Pause,
                data: instanceNames,
            },
        });
        if (autoBind) {
            // Set the main view model instance (if the artboard has one)...
            const viewModel = this.file.defaultArtboardViewModel(rootArtboard);
            if (viewModel !== null) {
                const runtimeInstance = viewModel.defaultInstance();
                if (runtimeInstance !== null) {
                    const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
                    (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, viewModelInstance.runtimeInstance);
                    this.setViewModelInstance(viewModelInstance);
                }
            }
            // ...and a default instance for each global view model (no longer
            // auto-created by the runtime), then apply everything in one rebind.
            for (const name of this.file.globalViewModelNames()) {
                const globalViewModel = this.file.viewModelByName(name);
                if (globalViewModel !== null) {
                    const instance = new ViewModel(globalViewModel).defaultInstance();
                    if (instance !== null) {
                        this.setGlobalViewModelInstance(name, instance);
                    }
                }
            }
            this.bind();
        }
    }
    // Draws the current artboard frame
    drawFrame() {
        // A settled instance resumes its loop from this frame, and a frame that
        // called this from a callback doesn't settle.
        this.removeFromSettledInstances();
        this._wakeGeneration++;
        // The session's own callback draws its frames, and nothing may be drawn
        // into them between two.
        if (this.inXR) {
            return;
        }
        if (document?.timeline?.currentTime) {
            if (this.loaded && this.artboard && !this.frameRequestId) {
                this.draw(null);
                this.runtime?.resolveAnimationFrame();
            }
        }
        else {
            this.scheduleRendering();
        }
    }
    // The renderer shrank the canvas from width x height because it can't draw
    // it at that size (WebGPU, past the device's texture limit). Bounds taken
    // from the canvas follow, so the artboard is laid out for the size drawn.
    followRendererResize(width, height) {
        // Measured against the size asked for, so repeated shrinks don't compound,
        // and along the longer side, where the fit's rounding matters least.
        this._sizeLimitedCanvas = {
            width: this.canvas.width,
            height: this.canvas.height,
            scale: Math.max(this.canvas.width, this.canvas.height) /
                Math.max(width, height),
        };
        this._overlayTransformDirty = true;
        this.reportDisplayScale();
        if (!this._layout) {
            return;
        }
        const { minX, minY, maxX, maxY } = this._layout;
        if (minX === 0 && minY === 0 && maxX === width && maxY === height) {
            this.resizeToCanvas();
            this._currentCanvasWidth = this.canvas.width;
            this._currentCanvasHeight = this.canvas.height;
        }
    }
    _canvasSizeChanged() {
        let changed = false;
        if (this.canvas) {
            if (this.canvas.width !== this._currentCanvasWidth) {
                this._currentCanvasWidth = this.canvas.width;
                changed = true;
            }
            if (this.canvas.height !== this._currentCanvasHeight) {
                this._currentCanvasHeight = this.canvas.height;
                changed = true;
            }
        }
        return changed;
    }
    // Content the artboard's change flag cannot see: ore and GPU canvas commands
    // scripts record straight into the session. Must be read before the renderer
    // clears — clearing marks the stream, so a later read is true every frame.
    _deferredWorkPending() {
        return this.riveFile?.deferredSession?.recordedThisFrame() ?? false;
    }
    /** Rive can move focus on its own, so reconcile the text session and DOM focus each frame. */
    pollFocusState() {
        this.ensureKeyboardInteractions();
        const ki = this._keyboardInteractions;
        const activeSm = ki ? this.focusStateMachine : undefined;
        if (!ki || !activeSm || !(this.canvas instanceof HTMLCanvasElement)) {
            this._prevHasFocus = false;
            this._prevWantsTextInputSession = false;
            return;
        }
        const { hasFocus, expectsTextInput } = activeSm.focusState();
        this.syncTextInputSession(ki, this.wantsTextInputSession(expectsTextInput));
        this.syncRiveFocus(ki, this.canvas, hasFocus);
    }
    /** Begin/end the text session on wantsSession edges; decorate the proxy while it has DOM focus. */
    syncTextInputSession(ki, wantsSession) {
        const host = ki.editingHost;
        const overlay = this._accessibilityOverlay;
        if (wantsSession) {
            const began = !this._prevWantsTextInputSession;
            if (began) {
                // In-domain or opted-in only; during pointer-down, pointer-up focuses instead.
                const focusProxy = !this._inPointerDownDrain &&
                    (ki.isInFocusDomain(document.activeElement) ||
                        !!this._focusOptions.allowFocusInterrupt);
                ki.beginTextInputSession(focusProxy);
            }
            // The <input> proxy stands in for the semantic DOM field only while it holds DOM focus.
            if (overlay && this._semanticTree) {
                if (host.hasDomFocus()) {
                    overlay.syncEditingHost(this._semanticTree, host, began || !overlay.hasEditingHost());
                }
                else if (overlay.hasEditingHost()) {
                    overlay.releaseEditingHost(this._semanticTree, host);
                }
            }
        }
        else if (this._prevWantsTextInputSession) {
            // Overlay hand-off first, ahead of endTextInputSession's park-on-canvas fallback.
            overlay?.releaseEditingHost(this._semanticTree, host);
            ki.endTextInputSession();
        }
        this._prevWantsTextInputSession = wantsSession;
    }
    /** Mirror Rive's hasFocus into the keyboard session state and, on opt-in, canvas focus. */
    syncRiveFocus(ki, canvas, hasFocus) {
        if (hasFocus) {
            ki.notifyRiveFocused();
            // Pull focus from outside Rive only with allowFocusInterrupt.
            if (!this._prevHasFocus) {
                if (!ki.isInFocusDomain(document.activeElement) &&
                    this._focusOptions.allowFocusInterrupt) {
                    canvas.focus();
                }
                this._prevHasFocus = true;
            }
        }
        else {
            this._prevHasFocus = false;
            // Rive released focus internally (e.g. a state change): drop the Tab trap so the next
            // Tab leaves the canvas.
            if (ki.focusSessionState === _utils__WEBPACK_IMPORTED_MODULE_5__.FocusSessionState.RiveFocused) {
                ki.setFocusSessionState(_utils__WEBPACK_IMPORTED_MODULE_5__.FocusSessionState.NotFocused);
            }
        }
    }
    /**
     * Handles important sequence of reporting Rive events, advancing the state machine or animation, and invoking various callbacks
     * due to state changes, view model property changes, etc.
     *
     * @param elapsedTime time to advance the state machine by
     * @param frameTime the rAF timestamp; omitted by pointer drains, which skip gamepad polling.
     * @returns false when only state machines are playing and none has anything left to animate
     */
    advanceAndReportChanges(elapsedTime, frameTime) {
        // - Advance non-paused animations by the elapsed number of seconds
        // - Advance any animations that require scrubbing
        // - Advance to the first frame even when autoplay is false
        const activeAnimations = this.animator.animations
            .filter((a) => a.playing || a.needsScrub)
            // The scrubbed animations must be applied first to prevent weird artifacts
            // if the playing animations conflict with the scrubbed animating attribuates.
            .sort((first) => (first.needsScrub ? -1 : 1));
        for (const animation of activeAnimations) {
            animation.advance(elapsedTime);
            if (animation.instance.didLoop) {
                animation.loopCount += 1;
            }
            animation.apply(1.0);
        }
        // - Advance non-paused state machines by the elapsed number of seconds
        // - Advance to the first frame even when autoplay is false
        const activeStateMachines = this.animator.stateMachines.filter((a) => a.playing);
        let needsAdvance = activeAnimations.length > 0 || activeStateMachines.length === 0;
        // Gamepad input lands before this frame's advance.
        // Also, frameTime is not passed for other places this function is called (i.e. after pointer events)
        if (frameTime !== undefined) {
            this._gamepadInteractions?.handleGamepadInputs(frameTime, this.gamepadStateMachine?.instance);
        }
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        const _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        for (const stateMachine of activeStateMachines) {
            // Check for events before the current frame's state machine advance
            const numEventsReported = stateMachine.reportedEventCount();
            if (numEventsReported) {
                for (let i = 0; i < numEventsReported; i++) {
                    const event = stateMachine.reportedEventAt(i);
                    if (event) {
                        if (event.type === RiveEventType.OpenUrl) {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event,
                            });
                            // Handle the event side effect if explicitly enabled
                            if (this.automaticallyHandleEvents) {
                                const newAnchorTag = document.createElement("a");
                                const { url, target } = event;
                                const sanitizedUrl = (0,_utils__WEBPACK_IMPORTED_MODULE_5__.sanitizeUrl)(url);
                                url && newAnchorTag.setAttribute("href", sanitizedUrl);
                                target && newAnchorTag.setAttribute("target", target);
                                if (sanitizedUrl && sanitizedUrl !== _utils__WEBPACK_IMPORTED_MODULE_5__.BLANK_URL) {
                                    newAnchorTag.click();
                                }
                            }
                        }
                        else {
                            this.eventManager.fire({
                                type: EventType.RiveEvent,
                                data: event,
                            });
                        }
                    }
                }
            }
            if (_perfFrame >= 0)
                performance.mark(`rive:sm-advance:start:f${_perfFrame}`);
            if (stateMachine.advanceAndApply(elapsedTime) !== false) {
                needsAdvance = true;
            }
            if (_perfFrame >= 0) {
                performance.mark(`rive:sm-advance:end:f${_perfFrame}`);
                performance.measure(`rive:sm-advance:f${_perfFrame}`, `rive:sm-advance:start:f${_perfFrame}`, `rive:sm-advance:end:f${_perfFrame}`);
            }
            if (this._semanticsActive) {
                const diff = stateMachine.drainSemanticsDiff();
                if (diff) {
                    if (!this._semanticTree) {
                        this._semanticTree = new _semantics__WEBPACK_IMPORTED_MODULE_4__.SemanticTreeModel();
                    }
                    this._semanticTree.applyDiff(diff);
                }
            }
        }
        // Update the accessibility overlay after all state machines have
        // been advanced and their diffs applied to the tree model.
        if (this._semanticsActive &&
            this._semanticTree &&
            activeStateMachines.length > 0 &&
            this.canvas instanceof HTMLCanvasElement) {
            if (!this._accessibilityOverlay) {
                const mainSm = activeStateMachines[0];
                this._accessibilityOverlay = new _semantics__WEBPACK_IMPORTED_MODULE_4__.AccessibilityOverlay({
                    canvas: this.canvas,
                    instanceId: this._instanceId,
                    semanticsOptions: this.semanticsOptions,
                    allowFocusInterrupt: this._focusOptions.allowFocusInterrupt,
                    isEditingHostFocused: this.isEditingHostFocused,
                    fireAction: (nodeId, actionType) => {
                        mainSm.fireSemanticAction(nodeId, actionType);
                    },
                    requestFocus: (nodeId) => mainSm.focusSemanticNode(nodeId),
                    clearFocus: () => mainSm.clearFocus(),
                });
            }
            const overlayChange = this._accessibilityOverlay?.needsUpdate(this._semanticTree);
            if (overlayChange || this._overlayTransformDirty) {
                // Only recompute the artboard→canvas transform when something that
                // affects it changed (canvas geometry or a layout/dpr input). When only
                // the semantic tree changed we pass null and reuse the existing CSS
                // transform on the overlay container.
                let forwardMat = null;
                if (overlayChange?.layoutChanged || this._overlayTransformDirty) {
                    const fit = this._layout.runtimeFit(this.runtime);
                    const alignment = this._layout.runtimeAlignment(this.runtime);
                    forwardMat = this.runtime.computeAlignment(fit, alignment, {
                        minX: this._layout.minX,
                        minY: this._layout.minY,
                        maxX: this._layout.maxX,
                        maxY: this._layout.maxY,
                    }, this.artboard.bounds, this.canvasPixelRatio * this._layout.layoutScaleFactor);
                    this._overlayTransformDirty = false;
                }
                this._accessibilityOverlay.update(this._semanticTree, forwardMat, this.canvasPixelRatio, this.artboard.bounds, overlayChange);
                forwardMat?.delete();
            }
        }
        // For linear animations that have been applied to the artboard, advance it
        // by the elapsed time.
        if (this.animator.stateMachines.length == 0) {
            this.artboard.advance(elapsedTime);
        }
        // Check for any animations that looped
        this.animator.handleLooping();
        // Check for any state machines that had a state change
        this.animator.handleStateChanges();
        // Report advanced time
        this.animator.handleAdvancing(elapsedTime);
        // Poll focus state to see whether or not to blur or pull up a virtual keyboard for any change to a text input node.
        this.pollFocusState();
        // Reattaches after reset(), which doesn't rerun setupRiveListeners. Runs after the
        // advance so a new state machine has its initial focus before input arrives.
        this.ensureGamepadInteractions();
        // Handle callbacks for main view model property changes
        this._viewModelInstance?.handleCallbacks();
        // Handle callbacks for global view model property changes
        this._globalViewModelInstances.forEach((instance) => {
            if (instance) {
                instance.handleCallbacks();
            }
        });
        return needsAdvance;
    }
    /**
     * Draw rendering loop; renders animation frames at the correct time interval.
     * @param time the rAF timestamp, or null to draw now without advancing
     */
    draw(time, onSecond) {
        // Clear the frameRequestId, as we're now rendering a fresh frame
        this.frameRequestId = null;
        // load() tears the artboard down and re-inits asynchronously; a frame
        // queued before that lands here with nothing to draw.
        if (!this.artboard) {
            return;
        }
        // While settled, a timed frame only polls gamepads; pad input or an
        // out-of-frame draw wakes.
        // A headset is never still: its frames are drawn however quiet the
        // scene.
        if (this.isInSettledInstances && !this.inXR) {
            const padInput = time !== null &&
                !!this._gamepadInteractions?.handleGamepadInputs(time, this.gamepadStateMachine?.instance);
            if (time !== null && !padInput) {
                if (this.needsNextFrame) {
                    this.scheduleRendering();
                }
                return;
            }
            this.removeFromSettledInstances();
        }
        // The replay worker's context came back empty, so everything it held has
        // to be recorded again through a fresh renderer and session.
        if (this.renderer?.contextRestored?.() === true) {
            this.reloadForRestoredContext();
            return;
        }
        // The replay worker has yet to take the canvas or is still on earlier
        // frames. Waiting keeps its queue bounded, and the frame that follows
        // advances by the whole wait, so playback keeps time.
        if (this.renderer?.acceptsFrame?.() === false) {
            this.scheduleRendering();
            return;
        }
        const before = performance.now();
        // Instrument the first 3 frames so the Performance timeline shows precise
        // per-call latency for advance, draw, and flush without polluting the trace.
        const _perfFrame = this.enablePerfMarks && this.frameCount < 3 ? this.frameCount : -1;
        const batch = Rive.batchStart;
        if (time !== null && batch.time !== time) {
            batch.time = time;
            batch.now = before;
        }
        // A frame queued during a long task is stamped inside it: start at now.
        if (!this.lastRenderTime && time !== null) {
            this.lastRenderTime = Math.max(time, batch.now);
        }
        else if (time !== null && time < this.lastRenderTime) {
            // The now-seed can lead the next stamp by a vsync; restart, don't freeze.
            this.lastRenderTime = time;
        }
        // Out-of-frame draws keep the clock: timeline time is frozen per task.
        const frameTime = time === null ? this.lastRenderTime : Math.max(time, this.lastRenderTime);
        // Handle the onSecond callback
        this.renderSecondTimer += frameTime - this.lastRenderTime;
        if (this.renderSecondTimer > 5000) {
            this.renderSecondTimer = 0;
            onSecond?.();
        }
        // Calculate the elapsed time between frames in seconds
        const elapsedTime = (frameTime - this.lastRenderTime) / 1000;
        this.lastRenderTime = frameTime;
        const wakeGenerationAtFrameStart = this._wakeGeneration;
        const assetGenerationAtFrameStart = assetGeneration;
        const needsAdvance = this.advanceAndReportChanges(elapsedTime, time);
        const { renderer } = this;
        // Don't draw on a 0-size canvas; redraw once it has area. The observer
        // flags zero size late, so also check the surface itself.
        const hasSurface = this.canvas.width > 0 && this.canvas.height > 0;
        // A 0-second advance always reports work, so only a timed frame can settle.
        // A frame that can't draw, or that saw a wake during its callbacks, keeps going.
        // Deferred work must be read before the renderer clears below.
        const settles = this._enableSettling &&
            !this.inXR &&
            time !== null &&
            elapsedTime > 0 &&
            hasSurface &&
            !needsAdvance &&
            this._wakeGeneration === wakeGenerationAtFrameStart &&
            assetGeneration === assetGenerationAtFrameStart &&
            !this._deferredWorkPending();
        if (!hasSurface) {
            this._needsRedraw = true;
        }
        // A page may well hide a canvas nobody sees during a session.
        if ((!this._hasZeroSize || this.inXR) && hasSurface) {
            // If there was no dirt on this frame, do not clear and draw. The deferred
            // term has to be read here, before `clear()` below: clearing opens the
            // session's recording window and marks its stream, so a read taken after
            // it reports every frame as dirty and nothing is ever skipped.
            if (this.drawOptimization == DrawOptimizationOptions.AlwaysDraw ||
                // The wearer's head moves every frame, and the scripts are owed the
                // news of a session ending.
                this.inXR ||
                this._xrSessionChanged ||
                this.artboard.didChange() ||
                this._deferredWorkPending() ||
                this._needsRedraw ||
                this._canvasSizeChanged() ||
                this._needsFrames()) {
                // Canvas must be wiped to prevent artifacts
                renderer.clear();
                renderer.save();
                // Update the renderer alignment if necessary
                if (_perfFrame >= 0)
                    performance.mark(`rive:align-renderer:start:f${_perfFrame}`);
                this.alignRenderer();
                if (_perfFrame >= 0) {
                    performance.mark(`rive:align-renderer:end:f${_perfFrame}`);
                    performance.measure(`rive:align-renderer:f${_perfFrame}`, `rive:align-renderer:start:f${_perfFrame}`, `rive:align-renderer:end:f${_perfFrame}`);
                }
                if (_perfFrame >= 0)
                    performance.mark(`rive:artboard-draw:start:f${_perfFrame}`);
                if (this._xrSessionChanged) {
                    this._xrSessionChanged = false;
                    this.artboard.xrSessionChanged?.();
                }
                this.artboard.draw(renderer);
                if (this.inXR) {
                    this.artboard.xrDraw?.();
                }
                if (_perfFrame >= 0) {
                    performance.mark(`rive:artboard-draw:end:f${_perfFrame}`);
                    performance.measure(`rive:artboard-draw:f${_perfFrame}`, `rive:artboard-draw:start:f${_perfFrame}`, `rive:artboard-draw:end:f${_perfFrame}`);
                }
                renderer.restore();
                if (_perfFrame >= 0)
                    performance.mark(`rive:renderer-flush:start:f${_perfFrame}`);
                renderer.flush();
                if (_perfFrame >= 0) {
                    performance.mark(`rive:renderer-flush:end:f${_perfFrame}`);
                    performance.measure(`rive:renderer-flush:f${_perfFrame}`, `rive:renderer-flush:start:f${_perfFrame}`, `rive:renderer-flush:end:f${_perfFrame}`);
                }
                this._needsRedraw = false;
            }
        }
        // Add duration to create frame to durations array
        this.frameCount++;
        const after = performance.now();
        this.frameTimes.push(after);
        this.durations.push(after - before);
        while (this.frameTimes[0] <= after - 1000) {
            this.frameTimes.shift();
            this.durations.shift();
        }
        // Frames keep coming, paused or not, until replay is done with builds.
        const needsFrames = this._needsFrames();
        // Calling requestAnimationFrame will rerun draw() at the correct rate:
        // https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Basic_animations
        if (this.animator.isPlaying) {
            if (settles && !needsFrames) {
                this.addToSettledInstances();
                // A wake restarts from elapsedTime 0 instead of the time spent settled.
                this.lastRenderTime = 0;
            }
            if (this.needsNextFrame) {
                // Request a new rendering frame
                this.scheduleRendering();
            }
        }
        else if (this.animator.isPaused) {
            // Reset the end time so on playback it starts at the correct frame
            this.lastRenderTime = 0;
        }
        else if (this.animator.isStopped) {
            // Reset animation instances, artboard and time
            // TODO: implement this properly when we have instancing
            // this.initArtboard();
            // this.drawFrame();
            this.lastRenderTime = 0;
        }
        // With no surface nothing replays, so the resize that restores it redraws.
        const canReplay = hasSurface && !this._hasZeroSize;
        if (needsFrames && canReplay && !this._explicitlyStoppedRendering) {
            this.scheduleRendering();
        }
    }
    /**
     * Align the renderer
     */
    alignRenderer() {
        const { renderer, runtime, _layout, artboard } = this;
        // Align things up safe in the knowledge we can restore if changed
        renderer.align(_layout.runtimeFit(runtime), _layout.runtimeAlignment(runtime), {
            minX: _layout.minX,
            minY: _layout.minY,
            maxX: _layout.maxX,
            maxY: _layout.maxY,
        }, artboard.bounds, this.canvasPixelRatio * _layout.layoutScaleFactor);
    }
    get fps() {
        return this.durations.length;
    }
    get frameTime() {
        if (this.durations.length === 0) {
            return 0;
        }
        return (this.durations.reduce((a, b) => a + b, 0) / this.durations.length).toFixed(4);
    }
    /**
     * Cleans up all Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances,
     * renderer instance, file and runtime.
     *
     * Once this is called, you will need to initialise a new instance of the
     * Rive class
     */
    cleanup() {
        if (this._enableSettling && !this.destroyed) {
            settlingEnabledInstanceCount--;
        }
        this.destroyed = true;
        this.removeFromSettledInstances();
        this.stopXR();
        // Stop the renderer if it hasn't already been stopped.
        this.stopRendering();
        // Make the GL context backing this renderer current before any WASM teardown
        // that frees GPU resources. Binding here covers the artboard/file deletes;
        // deleteRiveRenderer() re-binds for the renderer's own delete. No-op on the
        // canvas2d build
        this.renderer?.bindContext?.();
        // Clean up any artboard, animation or state machine instances.
        this.cleanupInstances();
        // Remove from observer
        if (this._observed !== null) {
            observers.remove(this._observed);
        }
        this.removeRiveListeners();
        // The file and its session go before the renderer: the session's replay
        // state lives in the renderer's context. But the renderer must let go of
        // the session first — its detach handle dies with session.delete(), and a
        // later detach would pass embind a deleted object.
        if (this.renderer) {
            this.renderer.detachSession?.();
        }
        this.releaseCurrentRiveFile(/* isTeardown */ true);
        this.riveFile = null;
        this.deleteRiveRenderer();
        if (this._audioEventListener !== null) {
            audioManager.remove(this._audioEventListener);
            this._audioEventListener = null;
        }
        if (this._pageVisibilityHandler) {
            document.removeEventListener('visibilitychange', this._pageVisibilityHandler);
            this._pageVisibilityHandler = null;
        }
        this.releaseViewModelInstance(this._viewModelInstance);
        this._viewModelInstance = null;
        this._globalViewModelInstances.forEach((instance) => this.releaseViewModelInstance(instance));
        this._globalViewModelInstances.clear();
        this._dataEnums = null;
    }
    /**
     * Drops this instance's hold on `this.riveFile`. A reference taken through
     * getInstance() is given back; a file we imported but never referenced is
     * released outright so its session goes with it. A caller-supplied file we
     * never referenced is left alone.
     *
     * `isTeardown` distinguishes cleanup() from a reload. Teardown always hands
     * the reference back, as it always has. A reload must not do that for a
     * caller-supplied file: a RiveFile carries no reference for its creator, so
     * releasing here would take the last one and destroy a file the caller still
     * holds.
     */
    releaseCurrentRiveFile(isTeardown) {
        if (this.file) {
            if (isTeardown || this.ownsRiveFile) {
                this.riveFile?.cleanup();
            }
            this.file = null;
        }
        else if (this.ownsRiveFile) {
            this.riveFile?.destroyIfUnused();
        }
    }
    /**
     * Cleans up the Renderer object. Only call this API if you no longer
     * need to render Rive content in your session.
     */
    deleteRiveRenderer() {
        this.stopXR();
        if (this.renderer) {
            // A session outliving this renderer has to stop pointing at it, and its
            // replay state has to drop while this context is still alive. No-op when
            // nothing was ever attached.
            this.renderer.detachSession?.();
            this.renderer.delete();
        }
        this.renderer = null;
    }
    /**
     * @experimental This API is early and may encounter breaking behavior change without a major version bump
     *
     * Whether this instance is rendering through a deferred session. False whenever
     * a fallback ran, whatever was requested.
     */
    get deferredRendererActive() {
        return this.renderer?.deferredActive?.() ?? false;
    }
    /**
     * @experimental This API is early and may encounter breaking behavior change without a major version bump
     *
     * Pipelines this content made that are still building on WebGL; 0 where
     * builds don't run in the background or the context failed or was lost.
     * Else above 0 until a frame needing them draws, a lane's held frame aside.
     */
    get pendingShaderBuilds() {
        return this.renderer?.pendingShaderBuilds?.() ?? 0;
    }
    // Builds, a held frame's redraw, or GL cleanup still need frames.
    _needsFrames() {
        return this.renderer?.needsFrames?.() ?? false;
    }
    /**
     * Cleans up any Wasm-generated objects that need to be manually destroyed:
     * artboard instances, animation instances, state machine instances.
     *
     * Once this is called, things will need to be reinitialized or bad things
     * might happen.
     */
    cleanupInstances() {
        if (this.eventCleanup !== null) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupGamepadInteractions();
        // Tear down semantics before deleting state machines — the overlay's action
        // closures point at instances that stop() is about to free.
        this.cleanupSemantics();
        // Delete all animation and state machine instances synchronously via the
        // animator
        this.animator?.stop();
        if (this.artboard) {
            this.artboard.delete();
            this.artboard = null;
        }
    }
    /**
     * Tries to query the setup Artboard for a text run node with the given name.
     *
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - TextValueRun node or undefined if the text run cannot be queried
     */
    retrieveTextRun(textRunName) {
        if (!textRunName) {
            console.warn("No text run name provided");
            return;
        }
        if (!this.artboard) {
            console.warn("Tried to access text run, but the Artboard is null");
            return;
        }
        const textRun = this.artboard.textRun(textRunName);
        if (!textRun) {
            console.warn(`Could not access a text run with name '${textRunName}' in the '${this.artboard?.name}' Artboard. Note that you must rename a text run node in the Rive editor to make it queryable at runtime.`);
            return;
        }
        return textRun;
    }
    /**
     * Returns a string from a given text run node name, or undefined if the text run
     * cannot be queried.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @returns - String value of the text run node or undefined
     */
    getTextRunValue(textRunName) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        const textRun = this.retrieveTextRun(textRunName);
        return textRun ? textRun.text : undefined;
    }
    /**
     * Sets a text value for a given text run node name if possible
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     * @param textRunName - Name of the text run node associated with a text object
     * @param textRunValue - String value to set on the text run node
     */
    setTextRunValue(textRunName, textRunValue) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        const textRun = this.retrieveTextRun(textRunName);
        if (textRun) {
            textRun.text = textRunValue;
        }
    }
    /**
     * Warns when playback-control names match linear animations in the
     * Animator's instanced context; state machine playback remain supported.
     *
     * Remove for v3 release
     */
    warnIfLinearAnimationNames(names, methodName) {
        if (this.animator &&
            this.animator.animations.some((a) => names.includes(a.name))) {
            warnDeprecatedAnimationNames(methodName);
        }
    }
    /**
     * Plays specified animations or state machines; if none specified, it
     * unpauses everything.
     * @param animationNames Animation or state machine name(s) to play.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    play(animationNames, autoplay) {
        warnIfNamesArray(animationNames, "play");
        const names = mapToStringArray(animationNames);
        // If the file's not loaded, queue up the play
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: () => this.play(animationNames, autoplay),
            });
            return;
        }
        this.animator.play(names);
        this.warnIfLinearAnimationNames(names, "play");
        this.syncSemanticsOnStateMachines();
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.setupRiveListeners();
        this.startRendering();
    }
    /**
     * Pauses specified animations or state machines; if none specified, pauses
     * all.
     * @param animationNames Animation or state machine name(s) to pause.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    pause(animationNames) {
        warnIfNamesArray(animationNames, "pause");
        const names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: () => this.pause(animationNames),
            });
            return;
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.animator.pause(names);
        this.removeFromSettledInstancesIfNotPlaying();
        this.warnIfLinearAnimationNames(names, "pause");
    }
    /**
     * Scrubs specified animations to the given time; if none specified, scrubs
     * all of them.
     * @deprecated `scrub()` will be removed in a future major version: use a
     * state machine to control playback instead
     */
    scrub(animationNames, value) {
        warnOnce(DeprecationKeys.scrub, "`scrub()` is deprecated and will be removed in a future major version: " +
            "use a state machine to control playback instead.");
        const names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: () => this.scrub(animationNames, value),
            });
            return;
        }
        // Scrub the animation time; we draw a single frame here so that if
        // nothing's currently playing, the scrubbed animation is still rendered/
        this.animator.scrub(names, value || 0);
        this.drawFrame();
    }
    /**
     * Stops specified animations or state machines; if none specified, stops
     * them all.
     * @param animationNames Animation or state machine name(s) to stop.
     *
     * Deprecated usage: passing linear animation names (control playback with a
     * state machine instead) and passing an array of names (this parameter
     * becomes a single string in the next major version).
     */
    stop(animationNames) {
        warnIfNamesArray(animationNames, "stop");
        const names = mapToStringArray(animationNames);
        // If the file's not loaded, early out, nothing to pause
        if (!this.readyForPlaying) {
            this.taskQueue.add({
                action: () => this.stop(animationNames),
            });
            return;
        }
        this.warnIfLinearAnimationNames(names, "stop");
        // If there is no artboard, this.animator will be undefined
        if (this.animator) {
            this.animator.stop(names);
        }
        if (this.eventCleanup) {
            this.eventCleanup();
        }
        this.cleanupKeyboardInteractions();
        this.cleanupSemantics();
        this.removeFromSettledInstancesIfNotPlaying();
    }
    /**
     * Resets the animation
     * @param artboard the name of the artboard, or default if none given
     * @param stateMachine the name of the state machine for playback
     * @param autoplay whether to autoplay when reset, defaults to false
     *
     */
    reset(params) {
        // Get the current artboard, animations, state machines, and playback states
        const artBoardName = params?.artboard;
        const { startingAnimationNames: animationNames, startingStateMachineNames: stateMachineNames, } = resolveStartingPlayback({
            stateMachine: params?.stateMachine,
            animations: params?.animations,
            stateMachines: params?.stateMachines,
        });
        const autoplay = params?.autoplay ?? false;
        const autoBind = params?.autoBind ?? false;
        // Stop everything and clean up
        this.cleanupInstances();
        // Reinitialize an artboard instance with the state
        this.initArtboard(artBoardName, animationNames, stateMachineNames, autoplay, autoBind);
        // Only drain the task queue once playback commands can execute; tasks
        // queued before then re-add themselves in a loop.
        if (this.readyForPlaying) {
            this.taskQueue.process();
        }
    }
    // Loads a new Rive file, keeping listeners in place
    load(params) {
        // Before stop(), so a call with no source leaves playback running.
        if (!params.src && !params.buffer && !params.riveFile) {
            throw new RiveError(Rive.missingErrorMessage);
        }
        this.stopXR();
        // Stop all animations
        this.stop();
        // Reinitialize
        this.init(params);
    }
    // Sets a new layout
    set layout(layout) {
        this.wake();
        this._layout = layout;
        this.reportDisplayScale();
        // Fit/alignment/bounds feed the overlay transform.
        this._overlayTransformDirty = true;
        // If the maxX or maxY are 0, then set them to the canvas width and height
        if (!layout.maxX || !layout.maxY) {
            this.resizeToCanvas();
        }
        if (this.loaded && !this.animator.isPlaying) {
            this.drawFrame();
        }
    }
    /**
     * Returns the current layout. Note that layout should be treated as
     * immutable. If you want to change the layout, create a new one use the
     * layout setter
     */
    get layout() {
        return this._layout;
    }
    /**
     * Sets the layout bounds to the current canvas size; this is typically called
     * when the canvas is resized
     */
    resizeToCanvas() {
        this.wake();
        this._layout = this.layout.copyWith({
            minX: 0,
            minY: 0,
            maxX: this.canvas.width,
            maxY: this.canvas.height,
        });
        // Layout bounds feed the overlay transform.
        this._overlayTransformDirty = true;
    }
    /**
     * Accounts for devicePixelRatio as a multiplier to render the size of the canvas drawing surface.
     * Uses the size of the backing canvas to set new width/height attributes. Need to re-render
     * and resize the layout to match the new drawing surface afterwards.
     * Useful function for consumers to include in a window resize listener.
     *
     * This method will set the {@link devicePixelRatioUsed} property.
     *
     * Optionally, you can provide a {@link customDevicePixelRatio} to provide a
     * custom value.
     */
    resizeDrawingSurfaceToCanvas(customDevicePixelRatio) {
        if (this.canvas instanceof HTMLCanvasElement && !!window) {
            const { width, height } = this.canvas.getBoundingClientRect();
            const dpr = customDevicePixelRatio || window.devicePixelRatio || 1;
            this.canvas.width = dpr * width;
            this.canvas.height = dpr * height;
            // After sizing, so the scale it reports reads the canvas's new size.
            this.devicePixelRatioUsed = dpr;
            this._needsRedraw = true;
            this.resizeToCanvas();
            if (this.layout.fit === Fit.Layout && this.artboard) {
                const scaleFactor = this._layout.layoutScaleFactor;
                this.artboard.width = width / scaleFactor;
                this.artboard.height = height / scaleFactor;
            }
            this.drawFrame();
        }
    }
    // Returns the animation source, which may be undefined
    get source() {
        return this.src;
    }
    /**
     * Returns the name of the active artboard
     */
    get activeArtboard() {
        return this.artboard ? this.artboard.name : "";
    }
    /**
     * Returns the semantic tree model when semantics are enabled, or null.
     * The overlay and external consumers use this to inspect the
     * current state of the semantic tree.
     */
    get semanticTree() {
        return this._semanticTree;
    }
    /**
     * Returns the accessibility overlay when semantics are enabled, or null.
     * External consumers can use this to inspect the
     * current state of the accessibility overlay for this instance.
     */
    get accessibilityOverlay() {
        return this._accessibilityOverlay;
    }
    // Returns a list of animation names on the chosen artboard
    get animationNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded || !this.artboard) {
            return [];
        }
        const animationNames = [];
        for (let i = 0; i < this.artboard.animationCount(); i++) {
            animationNames.push(this.artboard.animationByIndex(i).name);
        }
        return animationNames;
    }
    /**
     * Returns a list of state machine names from the current artboard
     */
    get stateMachineNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded || !this.artboard) {
            return [];
        }
        const stateMachineNames = [];
        for (let i = 0; i < this.artboard.stateMachineCount(); i++) {
            stateMachineNames.push(this.artboard.stateMachineByIndex(i).name);
        }
        return stateMachineNames;
    }
    /**
     * Returns the inputs for the specified instanced state machine, or an empty
     * list if the name is invalid or the state machine is not instanced. Returns
     * undefined if the file is not loaded yet.
     *
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param name the state machine name
     * @returns the inputs for the named state machine or undefined
     */
    stateMachineInputs(name) {
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        // If the file's not loaded, early out, nothing to pause
        if (!this.loaded) {
            return;
        }
        const stateMachine = this.animator.stateMachines.find((m) => m.name === name);
        return stateMachine?.inputs;
    }
    // Returns the input with the provided name at the given path
    retrieveInputAtPath(name, path) {
        if (!name) {
            console.warn(`No input name provided for path '${path}'`);
            return;
        }
        if (!this.artboard) {
            console.warn(`Tried to access input: '${name}', at path: '${path}', but the Artboard is null`);
            return;
        }
        const input = this.artboard.inputByPath(name, path);
        if (!input) {
            console.warn(`Could not access an input with name: '${name}', at path:'${path}'`);
            return;
        }
        return input;
    }
    /**
     * Set the boolean input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    setBooleanStateAtPath(inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        const input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Boolean) {
            input.asBool().value = value;
        }
        else {
            console.warn(`Input with name: '${inputName}', at path:'${path}' is not a boolean`);
        }
    }
    /**
     * Set the number input with the provided name at the given path with value
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param value the value to set the input to
     * @param path the path the input is located at an artboard level
     */
    setNumberStateAtPath(inputName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        const input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Number) {
            input.asNumber().value = value;
        }
        else {
            console.warn(`Input with name: '${inputName}', at path:'${path}' is not a number`);
        }
    }
    /**
     * Fire the trigger with the provided name at the given path
     * @deprecated State machine inputs are deprecated: use data binding
     * properties instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#state-machine-inputs}
     * for how to migrate.
     * @param input the state machine input name
     * @param path the path the input is located at an artboard level
     */
    fireStateAtPath(inputName, path) {
        this.wake();
        warnOnce(DeprecationKeys.stateMachineInputs, stateMachineInputsDeprecationWarning);
        const input = this.retrieveInputAtPath(inputName, path);
        if (!input)
            return;
        if (input.type === StateMachineInputType.Trigger) {
            input.asTrigger().fire();
        }
        else {
            console.warn(`Input with name: '${inputName}', at path:'${path}' is not a trigger`);
        }
    }
    // Returns the TextValueRun object for the provided name at the given path
    retrieveTextAtPath(name, path) {
        if (!name) {
            console.warn(`No text name provided for path '${path}'`);
            return;
        }
        if (!path) {
            console.warn(`No path provided for text '${name}'`);
            return;
        }
        if (!this.artboard) {
            console.warn(`Tried to access text: '${name}', at path: '${path}', but the Artboard is null`);
            return;
        }
        const text = this.artboard.textByPath(name, path);
        if (!text) {
            console.warn(`Could not access text with name: '${name}', at path:'${path}'`);
            return;
        }
        return text;
    }
    /**
     * Retrieves the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param path The path to the text run within the artboard
     * @returns The text value of the text run, or undefined if not found
     *
     * @example
     * // Get the text value for a text run named "title" at one nested artboard deep
     * const titleText = riveInstance.getTextRunValueAtPath("title", "artboard1");
     *
     * @example
     * // Get the text value for a text run named "subtitle" within a nested group two artboards deep
     * const subtitleText = riveInstance.getTextRunValueAtPath("subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    getTextRunValueAtPath(textName, path) {
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        const run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn(`Could not get text with name: '${textName}', at path:'${path}'`);
            return;
        }
        return run.text;
    }
    /**
     * Sets the text value for a specified text run at a given path
     * @param textName The name of the text run
     * @param value The new text value to set
     * @param path The path to the text run within the artboard
     * @returns void
     *
     * @example
     * // Set the text value for a text run named "title" at one nested artboard deep
     * riveInstance.setTextRunValueAtPath("title", "New Title", "artboard1");
     *
     * @example
     * // Set the text value for a text run named "subtitle" within a nested group two artboards deep
     * riveInstance.setTextRunValueAtPath("subtitle", "New Subtitle", "group/nestedGroup");
     *
     * @remarks
     * If the text run cannot be found at the specified path, a warning will be logged to the console.
     *
     * @deprecated Text run APIs are deprecated: use data binding instead. See
     * {@link https://rive.app/docs/editor/data-binding/migration-guide#updating-text-runs-at-runtime}
     * for how to migrate.
     */
    setTextRunValueAtPath(textName, value, path) {
        this.wake();
        warnOnce(DeprecationKeys.textRuns, textRunsDeprecationWarning);
        const run = this.retrieveTextAtPath(textName, path);
        if (!run) {
            console.warn(`Could not set text with name: '${textName}', at path:'${path}'`);
            return;
        }
        run.text = value;
    }
    // Returns a list of playing machine names
    get playingStateMachineNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded) {
            return [];
        }
        return this.animator.stateMachines
            .filter((m) => m.playing)
            .map((m) => m.name);
    }
    // Returns a list of playing animation names
    get playingAnimationNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded) {
            return [];
        }
        return this.animator.animations.filter((a) => a.playing).map((a) => a.name);
    }
    // Returns a list of paused animation names
    get pausedAnimationNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded) {
            return [];
        }
        return this.animator.animations
            .filter((a) => !a.playing)
            .map((a) => a.name);
    }
    /**
     *  Returns a list of paused machine names
     * @returns a list of state machine names that are paused
     */
    get pausedStateMachineNames() {
        // If the file's not loaded, we got nothing to return
        if (!this.loaded) {
            return [];
        }
        return this.animator.stateMachines
            .filter((m) => !m.playing)
            .map((m) => m.name);
    }
    /**
     * @returns true if any animation is playing
     */
    get isPlaying() {
        return this.animator.isPlaying;
    }
    /**
     * @returns true if all instanced animations are paused
     */
    get isPaused() {
        return this.animator.isPaused;
    }
    /**
     * @returns true if no animations are playing or paused
     */
    get isStopped() {
        return this.animator?.isStopped ?? true;
    }
    /**
     * @returns the bounds of the current artboard, or undefined if the artboard
     * isn't loaded yet.
     */
    get bounds() {
        return this.artboard ? this.artboard.bounds : undefined;
    }
    /**
     * Subscribe to Rive-generated events
     *
     * Note: subscribing to {@link EventType.RiveEvent},
     * {@link EventType.StateChange}, or {@link EventType.Loop} is deprecated;
     * use data binding instead. See
     * {@link https://rive.app/docs/runtimes/web/rive-events} (Rive Events) and
     * {@link https://rive.app/docs/editor/data-binding/migration-guide} for how
     * to migrate Rive graphics to a data binding workflow instead.
     * @param type the type of event to subscribe to
     * @param callback callback to fire when the event occurs
     */
    on(type, callback) {
        if (type === EventType.RiveEvent) {
            warnOnce(DeprecationKeys.riveEvents, riveEventsDeprecationWarning);
        }
        else if (type === EventType.StateChange) {
            warnOnce(DeprecationKeys.stateChangeEvents, stateChangeEventsDeprecationWarning);
        }
        else if (type === EventType.Loop) {
            warnOnce(DeprecationKeys.loopEvents, loopEventsDeprecationWarning);
        }
        this.eventManager.add({
            type: type,
            callback: callback,
        });
    }
    /**
     * Unsubscribes from a Rive-generated event
     * @param type the type of event to unsubscribe from
     * @param callback the callback to unsubscribe
     */
    off(type, callback) {
        this.eventManager.remove({
            type: type,
            callback: callback,
        });
    }
    /**
     * Unsubscribes from a Rive-generated event
     * @deprecated
     * @param callback the callback to unsubscribe from
     */
    unsubscribe(type, callback) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `off()` instead.");
        this.off(type, callback);
    }
    /**
     * Unsubscribes all Rive listeners from an event type, or everything if no type is
     * given
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    removeAllRiveEventListeners(type) {
        this.eventManager.removeAll(type);
    }
    /**
     * Unsubscribes all listeners from an event type, or everything if no type is
     * given
     * @deprecated
     * @param type the type of event to unsubscribe from, or all types if
     * undefined
     */
    unsubscribeAll(type) {
        warnOnce(DeprecationKeys.legacyUnsubscribe, "This function is deprecated: please use `removeAllRiveEventListeners()` instead.");
        this.removeAllRiveEventListeners(type);
    }
    /**
     * Stops the rendering loop; this is different from pausing in that it doesn't
     * change the state of any animation. It stops rendering from occurring. This
     * is designed for situations such as when Rive isn't visible.
     *
     * The only way to start rendering again is to call `startRendering`.
     * Animations that are marked as playing will start from the position that
     * they would have been at if rendering had not been stopped.
     */
    stopRendering() {
        this._explicitlyStoppedRendering = true;
        if (this.loaded && this.frameRequestId) {
            if (this.runtime.cancelAnimationFrame) {
                this.runtime.cancelAnimationFrame(this.frameRequestId);
            }
            else {
                cancelAnimationFrame(this.frameRequestId);
            }
            this.frameRequestId = null;
        }
    }
    /**
     * Starts the rendering loop if it has been previously stopped. If the
     * renderer is already active, then this will have zero effect.
     */
    startRendering() {
        this._explicitlyStoppedRendering = false;
        this.drawFrame();
    }
    /**
     * True while `enableSettling` has stopped the render loop because every
     * playing state machine has nothing left to animate. Not set by `pause()`
     * or `stopRendering()`.
     */
    get isSettled() {
        return this.isInSettledInstances && !!this.animator?.isPlaying;
    }
    get isInSettledInstances() {
        return settledInstances.has(this);
    }
    addToSettledInstances() {
        settledInstances.add(this);
    }
    removeFromSettledInstances() {
        settledInstances.delete(this);
    }
    // A paused or stopped loop isn't settled: wakes leave it alone until play()
    // starts rendering again, as they do when settling is off.
    removeFromSettledInstancesIfNotPlaying() {
        if (!this.animator?.isPlaying) {
            this.removeFromSettledInstances();
        }
    }
    /** Whether the loop needs another frame: always, unless settled with no gamepad to poll. */
    get needsNextFrame() {
        return (!this.isInSettledInstances ||
            (!!this.animator?.isPlaying && !!this._gamepadInteractions?.isPolling));
    }
    /** The state machine that receives gamepad input. */
    get gamepadStateMachine() {
        return this.animator.stateMachines.find((sm) => sm.playing);
    }
    /** Records a change, and restarts the loop if it stopped because it settled. */
    wake() {
        this._wakeGeneration++;
        if (!this.isInSettledInstances) {
            return;
        }
        this.removeFromSettledInstances();
        if (!this._explicitlyStoppedRendering) {
            this.scheduleRendering();
        }
    }
    /**
     * @experimental
     *
     * Starts a WebXR session showing this instance's file in the headset. Needs
     * `xr: true` at construction and must be called from a user gesture such as
     * a click. Rejects when the page, browser or device cannot start one.
     * The session paces the drawing until `exitXR`, whatever `stopRendering`
     * said, since a headset with no new frames shows the wearer nothing.
     *
     * `mode` overrides what the file's scripts asked for: `"vr"` shows only
     * the file, `"room"` the real room behind it. With neither, a headset
     * shows the room where it can and a phone or tablet stays in VR, so its
     * camera never starts unasked. A browser that refuses the room gets VR,
     * and the file's scripts read which from `XRViews.blendMode`.
     */
    async enterXR(mode) {
        const session = this.riveFile?.xrSession ?? null;
        const renderer = this.renderer;
        if (!this.xr || !this.loaded || !renderer || session === null) {
            throw new _xr__WEBPACK_IMPORTED_MODULE_1__.XRUnavailableError("Rive: enterXR needs `xr: true` on a loaded instance of a webgl2 or webgpu package.");
        }
        if (this.inXR) {
            return;
        }
        const driver = new _xr_driver__WEBPACK_IMPORTED_MODULE_2__.XRDriver(this.canvas, renderer, session, (pointer) => this.pointInXR(pointer), (time, changed, resumed) => {
            if (resumed) {
                // The frames that went missing are not time the scene lived.
                this.lastRenderTime = 0;
            }
            this._xrSessionChanged = this._xrSessionChanged || changed;
            this.draw(time);
            this.runtime?.resolveAnimationFrame();
        }, () => {
            this.pointInXR(null);
            this._xrDriver = null;
            // The scripts hear of the end on the page's next frame.
            this._xrSessionChanged = true;
            if (!this._explicitlyStoppedRendering && !this.destroyed) {
                this.drawFrame();
            }
        });
        await driver.enter(mode);
        // The instance may have been cleaned up or loaded anew while the
        // browser asked the wearer.
        if (this.destroyed || this.renderer !== renderer || this.riveFile?.xrSession !== session) {
            driver.stop(false);
            throw new _xr__WEBPACK_IMPORTED_MODULE_1__.XRUnavailableError("Rive: the instance changed while entering XR.");
        }
        this._xrDriver = driver;
        // The session paces the frames now.
        if (this.frameRequestId) {
            (this.runtime.cancelAnimationFrame ?? cancelAnimationFrame)(this.frameRequestId);
            this.frameRequestId = null;
        }
    }
    // Before the renderer or the file's session goes: the session's frames
    // must not reach either again.
    stopXR() {
        if (this._xrDriver !== null) {
            this.pointInXR(null);
            this._xrDriver.stop(true);
            this._xrDriver = null;
        }
    }
    // In a session the canvas is not on show and hears no pointer, so what
    // the wearer points at on the panel is played to it as a mouse.
    pointInXR(pointer) {
        const canvas = this.canvas;
        const was = this._xrPointer;
        if (typeof canvas.getBoundingClientRect !== "function") {
            return;
        }
        const rect = canvas.getBoundingClientRect();
        // A hidden canvas has no place to point at.
        if (rect.width === 0 || rect.height === 0) {
            return;
        }
        const fire = (type, at) => canvas.dispatchEvent(new MouseEvent(type, {
            clientX: rect.left + at.x * rect.width,
            clientY: rect.top + at.y * rect.height,
            button: 0,
            bubbles: true,
        }));
        if (pointer === null) {
            if (was !== null) {
                if (was.pressed) {
                    fire("mouseup", was);
                }
                fire("mouseout", was);
            }
        }
        else {
            if (was === null) {
                fire("mouseover", pointer);
            }
            fire("mousemove", pointer);
            if (pointer.pressed !== (was?.pressed ?? false)) {
                fire(pointer.pressed ? "mousedown" : "mouseup", pointer);
            }
        }
        this._xrPointer = pointer;
    }
    /**
     * @experimental
     *
     * The mode `enterXR(mode)` would ask the browser for now, or null where
     * it has no immersive session or the instance was not made with
     * `xr: true`. For labeling the button that starts one.
     */
    async xrMode(mode) {
        const session = this.xr ? (this.riveFile?.xrSession ?? null) : null;
        return session === null ? null : (0,_xr_driver__WEBPACK_IMPORTED_MODULE_2__.xrModeFor)(session, mode);
    }
    /** @experimental Ends the WebXR session `enterXR` started, if one runs. */
    exitXR() {
        this._xrDriver?.exit();
    }
    /** @experimental Whether a WebXR session started by `enterXR` is running. */
    get inXR() {
        return this._xrDriver !== null;
    }
    scheduleRendering() {
        if (this.inXR) {
            return;
        }
        if (this.loaded && this.artboard && !this.frameRequestId) {
            if (this.runtime.requestAnimationFrame) {
                this.frameRequestId = this.runtime.requestAnimationFrame(this._boundDraw, this.renderer?.replaysOnWorker?.() === true);
            }
            else {
                this.frameRequestId = requestAnimationFrame(this._boundDraw);
            }
        }
    }
    /**
     * Called when document.visibilitychange fires (tab change, window minimize, etc.).
     * Cancels the rAF loop on hide and resets the time reference so that no accumulated time is
     * applied to state machines when the tab becomes visible again. This prevents state machine
     * advances with large time deltas when rAF starts up again.
     */
    _onPageVisibilityChange() {
        if (document.hidden) {
            if (this.frameRequestId !== null) {
                if (this.runtime?.cancelAnimationFrame) {
                    this.runtime.cancelAnimationFrame(this.frameRequestId);
                }
                else {
                    cancelAnimationFrame(this.frameRequestId);
                }
                this.frameRequestId = null;
            }
            // Reset so the first resumed frame starts with elapsedTime === 0.
            this.lastRenderTime = 0;
        }
        else if (!this._explicitlyStoppedRendering &&
            ((this.animator?.isPlaying && this.needsNextFrame) || this._needsFrames())) {
            this.scheduleRendering();
        }
    }
    /**
     * Enables frames-per-second (FPS) reporting for the runtime
     * If no callback is provided, Rive will append a fixed-position div at the top-right corner of
     * the page with the FPS reading
     * @param fpsCallback - Callback from the runtime during the RAF loop that supplies the FPS value
     */
    enableFPSCounter(fpsCallback) {
        this.runtime.enableFPSCounter(fpsCallback);
    }
    /**
     * Disables frames-per-second (FPS) reporting for the runtime
     */
    disableFPSCounter() {
        this.runtime.disableFPSCounter();
    }
    /**
     * Returns the contents of a Rive file: the artboards, animations, and state machines
     */
    get contents() {
        if (!this.loaded) {
            return undefined;
        }
        const riveContents = {
            artboards: [],
        };
        for (let i = 0; i < this.file.artboardCount(); i++) {
            const artboard = this.file.artboardByIndex(i);
            const artboardContents = {
                name: artboard.name,
                animations: [],
                stateMachines: [],
            };
            for (let j = 0; j < artboard.animationCount(); j++) {
                const animation = artboard.animationByIndex(j);
                artboardContents.animations.push(animation.name);
            }
            for (let k = 0; k < artboard.stateMachineCount(); k++) {
                const stateMachine = artboard.stateMachineByIndex(k);
                const name = stateMachine.name;
                const instance = new this.runtime.StateMachineInstance(stateMachine, artboard);
                const inputContents = [];
                for (let l = 0; l < instance.inputCount(); l++) {
                    const input = instance.input(l);
                    inputContents.push({ name: input.name, type: input.type });
                }
                artboardContents.stateMachines.push({
                    name: name,
                    inputs: inputContents,
                });
            }
            riveContents.artboards.push(artboardContents);
        }
        return riveContents;
    }
    /**
     * Getter / Setter for the volume of the artboard
     */
    get volume() {
        if (this.artboard && this.artboard.volume !== this._volume) {
            this._volume = this.artboard.volume;
        }
        return this._volume;
    }
    set volume(value) {
        this._volume = value;
        if (this.artboard) {
            this.artboard.volume = value * audioManager.systemVolume;
        }
    }
    /**
     * The width of the artboard.
     *
     * This will return 0 if the artboard is not loaded yet and a custom
     * width has not been set.
     *
     * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
     * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard width is
     * automatically set.
     */
    get artboardWidth() {
        if (this.artboard) {
            return this.artboard.width;
        }
        return this._artboardWidth ?? 0;
    }
    set artboardWidth(value) {
        this.wake();
        this._artboardWidth = value;
        if (this.artboard) {
            this.artboard.width = value;
        }
    }
    /**
     * The height of the artboard.
     *
     * This will return 0 if the artboard is not loaded yet and a custom
     * height has not been set.
     *
     * Do not set this value manually when using {@link resizeDrawingSurfaceToCanvas}
     * with a {@link Layout.fit} of {@link Fit.Layout}, as the artboard height is
     * automatically set.
     */
    get artboardHeight() {
        if (this.artboard) {
            return this.artboard.height;
        }
        return this._artboardHeight ?? 0;
    }
    set artboardHeight(value) {
        this.wake();
        this._artboardHeight = value;
        if (this.artboard) {
            this.artboard.height = value;
        }
    }
    /**
     * Reset the artboard size to its original values.
     */
    resetArtboardSize() {
        this.wake();
        if (this.artboard) {
            this.artboard.resetArtboardSize();
            this._artboardWidth = this.artboard.width;
            this._artboardHeight = this.artboard.height;
        }
        else {
            // If the artboard isn't loaded, we need to reset the custom width and height
            this._artboardWidth = undefined;
            this._artboardHeight = undefined;
        }
    }
    /**
     * The device pixel ratio used in rendering and canvas/artboard resizing.
     *
     * This value will be overidden by the device pixel ratio used in
     * {@link resizeDrawingSurfaceToCanvas}. If you use that method, do not set this value.
     */
    get devicePixelRatioUsed() {
        return this._devicePixelRatioUsed;
    }
    set devicePixelRatioUsed(value) {
        this.wake();
        if (value !== this._devicePixelRatioUsed) {
            this._overlayTransformDirty = true;
        }
        this._devicePixelRatioUsed = value;
        this.reportDisplayScale();
    }
    /**
     * @experimental (WebGL2 and WebGPU) Whether inkbleed antialiasing is in effect. Can only be
     * turned on if `enableInkbleed: true` was passed at construction.
     */
    get inkbleed() {
        return this._inkbleedCapable && this._inkbleed;
    }
    set inkbleed(value) {
        if (!this._inkbleedCapable) {
            if (value && !Rive.inkbleedNotCapableWarned) {
                Rive.inkbleedNotCapableWarned = true;
                console.warn("Rive: `inkbleed` can't be enabled on this instance. It needs `enableInkbleed: true` at construction, on @rive-app/webgl2 without `useOffscreenRenderer`.");
            }
            return;
        }
        this._inkbleed = value;
        if (this.renderer) {
            this.applyInkbleed();
        }
        this._needsRedraw = true;
        this.drawFrame();
    }
    applyInkbleed() {
        const enabled = this._inkbleed;
        const setInkbleed = this.renderer.setInkbleed;
        const supported = typeof setInkbleed === "function"
            ? setInkbleed.call(this.renderer, enabled)
            : !enabled;
        if (!supported) {
            this._inkbleedCapable = false;
            if (!Rive.inkbleedUnsupportedWarned) {
                Rive.inkbleedUnsupportedWarned = true;
                console.warn("Rive: `inkbleed` is not supported by this renderer (it needs @rive-app/webgl2 without `useOffscreenRenderer`, and a canvas context with depth and stencil). Rendering without it.");
            }
        }
    }
    reportDisplayScale() {
        if (this.artboard) {
            this.artboard.displayScale =
                this.canvasPixelRatio * this._layout.layoutScaleFactor;
        }
    }
    /**
     * Sets the main view model instance and applies it (rebinds). Equivalent to
     * `setViewModelInstance(vmi)` followed by `bind()`.
     */
    bindViewModelInstance(viewModelInstance) {
        this.wake();
        if (!viewModelInstance) {
            return;
        }
        this.setViewModelInstance(viewModelInstance);
        this.bind();
    }
    /**
     * Sets the main view model instance in the data context WITHOUT rebinding.
     * Call {@link bind} to apply. Use this with {@link setGlobalViewModelInstance}
     * to batch multiple changes into a single rebind.
     */
    setViewModelInstance(viewModelInstance) {
        this.wake();
        const runtimeInstance = viewModelInstance?.runtimeInstance;
        if (!this.artboard ||
            this.destroyed ||
            !viewModelInstance ||
            !runtimeInstance) {
            return;
        }
        this.holdViewModelInstance(viewModelInstance, this._viewModelInstance);
        this._viewModelInstance = viewModelInstance;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach((stateMachine) => stateMachine.instance.setViewModelInstance(runtimeInstance));
        }
        else {
            this.artboard.setViewModelInstance(runtimeInstance);
        }
    }
    /** Takes a reference to `next` in place of `previous`; with settling on, writes to `next` wake this instance. */
    holdViewModelInstance(next, previous) {
        next.internalIncrementReferenceCount();
        this.releaseViewModelInstance(previous);
        if (this._enableSettling) {
            next.internalAddWakeCallback(this._wakeFromViewModel);
        }
    }
    releaseViewModelInstance(instance) {
        instance?.internalRemoveWakeCallback(this._wakeFromViewModel);
        instance?.cleanup();
    }
    /**
     * Applies any pending `set*` view model instance changes by rebinding the
     * data binds once.
     * Implicitly creates and binds any view models that have not been set.
     */
    bind() {
        this.wake();
        if (!this.artboard || this.destroyed) {
            return;
        }
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach((stateMachine) => stateMachine.instance.bind());
        }
        else {
            this.artboard.bind();
        }
    }
    get viewModelInstance() {
        return this._viewModelInstance;
    }
    /**
     * Sets (or replaces) the global view model instance for the given global view
     * model name in the data context WITHOUT rebinding. The main instance and any
     * other globals keep their order. Call {@link bind} to apply — batch several
     * `set*` calls then a single `bind()` to avoid rebinding per set.
     * @param name - the name of the global view model
     * @param viewModelInstance - the instance to set for that global
     * @returns whether the instance was set (false if `name` does not match a
     * global view model in the file)
     */
    setGlobalViewModelInstance(name, viewModelInstance) {
        this.wake();
        const runtimeInstance = viewModelInstance?.runtimeInstance;
        if (!this.artboard || this.destroyed || !runtimeInstance) {
            return false;
        }
        let bound = false;
        if (this.animator.stateMachines.length > 0) {
            this.animator.stateMachines.forEach((stateMachine) => {
                if (stateMachine.instance.setGlobalViewModelInstance(name, runtimeInstance)) {
                    bound = true;
                }
            });
        }
        else {
            bound = this.artboard.setGlobalViewModelInstance(name, runtimeInstance);
        }
        if (bound) {
            this.holdViewModelInstance(viewModelInstance, this._globalViewModelInstances.get(name));
            this._globalViewModelInstances.set(name, viewModelInstance);
        }
        return bound;
    }
    /**
     * @param name - the name of the global view model
     * @returns the global view model instance bound under the given name — the
     * instance set via {@link setGlobalViewModelInstance} or one created by
     * auto-bind — or null if none has been set/created for that name (globals are
     * not auto-created; the getter never creates one).
     */
    globalViewModelInstance(name) {
        const cached = this._globalViewModelInstances.get(name);
        if (cached) {
            return cached;
        }
        if (!this.artboard || this.destroyed) {
            return null;
        }
        // State machines share the artboard's data context; query the first one
        // when present (mirroring how the setter routes), otherwise the artboard.
        // This is a pure read — it returns null unless an instance was set/bound.
        const runtimeInstance = this.animator.stateMachines.length > 0
            ? this.animator.stateMachines[0].instance.globalViewModelInstance(name)
            : this.artboard.globalViewModelInstance(name);
        if (runtimeInstance === null) {
            return null;
        }
        const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
        (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, runtimeInstance);
        this.holdViewModelInstance(viewModelInstance, undefined);
        this._globalViewModelInstances.set(name, viewModelInstance);
        return viewModelInstance;
    }
    /**
     * @returns the names of the file's global view models, in file order. Use
     * these with {@link setGlobalViewModelInstance} / {@link globalViewModelInstance}.
     */
    globalViewModelNames() {
        return this.file?.globalViewModelNames() ?? [];
    }
    viewModelByIndex(index) {
        const viewModel = this.file.viewModelByIndex(index);
        if (viewModel !== null) {
            return new ViewModel(viewModel);
        }
        return null;
    }
    viewModelByName(name) {
        return this.riveFile?.viewModelByName(name);
    }
    enums() {
        if (this._dataEnums === null) {
            const dataEnums = this.file.enums();
            this._dataEnums = dataEnums.map((dataEnum) => {
                return new DataEnum(dataEnum);
            });
        }
        return this._dataEnums;
    }
    defaultViewModel() {
        if (this.artboard) {
            const viewModel = this.file.defaultArtboardViewModel(this.artboard);
            if (viewModel) {
                return new ViewModel(viewModel);
            }
        }
        return null;
    }
    /**
     * @deprecated This function is deprecated. For better stability and memory management
     * use `getBindableArtboard()` instead.
     * @param {string} name - The name of the artboard.
     * @returns {Artboard} The artboard to bind to.
     */
    getArtboard(name) {
        return this.riveFile?.getArtboard(name) ?? null;
    }
    getBindableArtboard(name) {
        return this.riveFile?.getBindableArtboard(name) ?? null;
    }
    getDefaultBindableArtboard() {
        return this.riveFile?.getDefaultBindableArtboard() ?? null;
    }
    /**
     * Clear focus applicable to active state machines with focus nodes. Useful if users want to
     * reset focus state and behavior within the Rive graphic at any point (i.e. blurring off the canvas)
     */
    clearFocus() {
        const playingStateMachines = this.animator.stateMachines.filter((sm) => sm.playing && sm.hasFocusNodes);
        playingStateMachines.forEach((sm) => sm.clearFocus());
    }
}
Rive.inkbleedUnsupportedWarned = false;
Rive.replayContextLostWarned = false;
Rive.inkbleedNotCapableWarned = false;
// Error message for missing source or buffer
Rive.missingErrorMessage = "Rive source file or data buffer required";
// Error message for removed rive file
Rive.cleanupErrorMessage = "Attempt to use file after calling cleanup.";
// Asset changes have no owning instance, so they wake every settled one;
// a frame running now sees assetGeneration move.
Rive.wakeSettledInstances = () => {
    assetGeneration++;
    // Waking removes the instance from the set.
    Array.from(settledInstances).forEach((rive) => rive.wake());
};
// performance.now() at the current rAF batch's start; first frames seed from it.
Rive.batchStart = { time: -1, now: 0 };
var DataType;
(function (DataType) {
    DataType["none"] = "none";
    DataType["string"] = "string";
    DataType["number"] = "number";
    DataType["boolean"] = "boolean";
    DataType["color"] = "color";
    DataType["list"] = "list";
    DataType["enumType"] = "enumType";
    DataType["trigger"] = "trigger";
    DataType["viewModel"] = "viewModel";
    DataType["integer"] = "integer";
    DataType["listIndex"] = "listIndex";
    DataType["image"] = "image";
    DataType["artboard"] = "artboard";
})(DataType || (DataType = {}));
class ViewModel {
    constructor(viewModel) {
        this._viewModel = viewModel;
    }
    get instanceCount() {
        return this._viewModel.instanceCount;
    }
    get name() {
        return this._viewModel.name;
    }
    instanceByIndex(index) {
        const instance = this._viewModel.instanceByIndex(index);
        if (instance !== null) {
            const viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    }
    instanceByName(name) {
        const instance = this._viewModel.instanceByName(name);
        if (instance !== null) {
            const viewModelInstance = new ViewModelInstance(instance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, instance);
            return viewModelInstance;
        }
        return null;
    }
    defaultInstance() {
        const runtimeInstance = this._viewModel.defaultInstance();
        if (runtimeInstance !== null) {
            const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    }
    instance() {
        const runtimeInstance = this._viewModel.instance();
        if (runtimeInstance !== null) {
            const viewModelInstance = new ViewModelInstance(runtimeInstance, null);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    }
    get properties() {
        return this._viewModel.getProperties();
    }
    get instanceNames() {
        return this._viewModel.getInstanceNames();
    }
}
class DataEnum {
    constructor(dataEnum) {
        this._dataEnum = dataEnum;
    }
    get name() {
        return this._dataEnum.name;
    }
    get values() {
        return this._dataEnum.values;
    }
}
var PropertyType;
(function (PropertyType) {
    PropertyType["Number"] = "number";
    PropertyType["String"] = "string";
    PropertyType["Boolean"] = "boolean";
    PropertyType["Color"] = "color";
    PropertyType["Trigger"] = "trigger";
    PropertyType["Enum"] = "enum";
    PropertyType["List"] = "list";
    PropertyType["Image"] = "image";
    PropertyType["Font"] = "font";
    PropertyType["Artboard"] = "artboard";
})(PropertyType || (PropertyType = {}));
class ViewModelInstance {
    constructor(runtimeInstance, parent) {
        this._parents = [];
        this._children = [];
        this._viewModelInstances = new Map();
        this._propertiesWithCallbacks = [];
        this._referenceCount = 0;
        // One per Rive instance this is bound to as its main or a global instance,
        // with how many of that instance's slots hold this.
        this._wakeCallbacks = null;
        this.selfUnref = false;
        this._runtimeInstance = runtimeInstance;
        if (parent !== null) {
            this._parents.push(parent);
        }
    }
    get runtimeInstance() {
        return this._runtimeInstance;
    }
    get nativeInstance() {
        return this._runtimeInstance;
    }
    handleCallbacks() {
        if (this._propertiesWithCallbacks.length !== 0) {
            this._propertiesWithCallbacks.forEach((property) => {
                property.handleCallbacks();
            });
            this._propertiesWithCallbacks.forEach((property) => {
                property.clearChanges();
            });
        }
        this._children.forEach((child) => child.handleCallbacks());
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    internalAddWakeCallback(callback) {
        if (!this._wakeCallbacks) {
            this._wakeCallbacks = new Map();
        }
        this._wakeCallbacks.set(callback, (this._wakeCallbacks.get(callback) ?? 0) + 1);
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    internalRemoveWakeCallback(callback) {
        const count = this._wakeCallbacks?.get(callback);
        if (count === undefined) {
            return;
        }
        if (count > 1) {
            this._wakeCallbacks.set(callback, count - 1);
        }
        else {
            this._wakeCallbacks.delete(callback);
        }
    }
    /*
     * method for internal use, it shouldn't be called externally.
     * Wakes every Rive instance this is bound to, directly or through any parent.
     */
    internalWake() {
        // Only an instance with settling on has anything to wake, including one
        // mid-frame that hasn't settled yet.
        if (settlingEnabledInstanceCount > 0) {
            this.wakeOwners(new Set());
        }
    }
    wakeOwners(visited) {
        if (visited.has(this)) {
            return;
        }
        visited.add(this);
        this._wakeCallbacks?.forEach((_count, callback) => callback());
        // Walks the parent chain and wakes all Rive instance owners of that instance
        this._parents.forEach((parent) => parent.wakeOwners(visited));
    }
    addParent(parent) {
        if (!this._parents.includes(parent)) {
            this._parents.push(parent);
            if (this._propertiesWithCallbacks.length > 0 ||
                this._children.length > 0) {
                parent.addToViewModelCallbacks(this);
            }
        }
    }
    removeParent(parent) {
        const index = this._parents.indexOf(parent);
        if (index !== -1) {
            const parent = this._parents[index];
            parent.removeFromViewModelCallbacks(this);
            this._parents.splice(index, 1);
        }
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    addToPropertyCallbacks(property) {
        if (!this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks.push(property);
            if (this._propertiesWithCallbacks.length > 0) {
                this._parents.forEach((parent) => {
                    parent.addToViewModelCallbacks(this);
                });
            }
        }
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    removeFromPropertyCallbacks(property) {
        if (this._propertiesWithCallbacks.includes(property)) {
            this._propertiesWithCallbacks = this._propertiesWithCallbacks.filter((prop) => prop !== property);
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach((parent) => {
                    parent.removeFromViewModelCallbacks(this);
                });
            }
        }
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    addToViewModelCallbacks(instance) {
        if (!this._children.includes(instance)) {
            this._children.push(instance);
            this._parents.forEach((parent) => {
                parent.addToViewModelCallbacks(this);
            });
        }
    }
    /*
     * method for internal use, it shouldn't be called externally
     */
    removeFromViewModelCallbacks(instance) {
        if (this._children.includes(instance)) {
            this._children = this._children.filter((child) => child !== instance);
            if (this._children.length === 0 &&
                this._propertiesWithCallbacks.length === 0) {
                this._parents.forEach((parent) => {
                    parent.removeFromViewModelCallbacks(this);
                });
            }
        }
    }
    clearCallbacks() {
        this._propertiesWithCallbacks.forEach((property) => {
            property.clearCallbacks();
        });
    }
    propertyFromPath(path, type) {
        const pathSegments = path.split("/");
        return this.propertyFromPathSegments(pathSegments, 0, type);
    }
    viewModelFromPathSegments(pathSegments, index) {
        const viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
        if (viewModelInstance !== null) {
            if (index == pathSegments.length - 1) {
                return viewModelInstance;
            }
            else {
                return viewModelInstance.viewModelFromPathSegments(pathSegments, index++);
            }
        }
        return null;
    }
    propertyFromPathSegments(pathSegments, index, type) {
        if (index < pathSegments.length - 1) {
            const viewModelInstance = this.internalViewModelInstance(pathSegments[index]);
            if (viewModelInstance !== null) {
                return viewModelInstance.propertyFromPathSegments(pathSegments, index + 1, type);
            }
            else {
                return null;
            }
        }
        let instance = null;
        switch (type) {
            case PropertyType.Number:
                instance = this._runtimeInstance?.number(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceNumber(instance, this);
                }
                break;
            case PropertyType.String:
                instance = this._runtimeInstance?.string(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceString(instance, this);
                }
                break;
            case PropertyType.Boolean:
                instance = this._runtimeInstance?.boolean(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceBoolean(instance, this);
                }
                break;
            case PropertyType.Color:
                instance = this._runtimeInstance?.color(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceColor(instance, this);
                }
                break;
            case PropertyType.Trigger:
                instance = this._runtimeInstance?.trigger(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceTrigger(instance, this);
                }
                break;
            case PropertyType.Enum:
                instance = this._runtimeInstance?.enum(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceEnum(instance, this);
                }
                break;
            case PropertyType.List:
                instance = this._runtimeInstance?.list(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceList(instance, this);
                }
                break;
            case PropertyType.Image:
                instance = this._runtimeInstance?.image(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetImage(instance, this);
                }
                break;
            case PropertyType.Font:
                instance = this._runtimeInstance?.font(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceAssetFont(instance, this);
                }
                break;
            case PropertyType.Artboard:
                instance = this._runtimeInstance?.artboard(pathSegments[index]) ?? null;
                if (instance !== null) {
                    return new ViewModelInstanceArtboard(instance, this);
                }
                break;
        }
        return null;
    }
    internalViewModelInstance(name) {
        if (this._viewModelInstances.has(name)) {
            return this._viewModelInstances.get(name);
        }
        const viewModelRuntimeInstance = this._runtimeInstance?.viewModel(name);
        if (viewModelRuntimeInstance !== null) {
            const viewModelInstance = new ViewModelInstance(viewModelRuntimeInstance, this);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, viewModelRuntimeInstance);
            viewModelInstance.internalIncrementReferenceCount();
            this._viewModelInstances.set(name, viewModelInstance);
            return viewModelInstance;
        }
        return null;
    }
    /**
     * method to access a property instance of type number belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the number property
     */
    number(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Number);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type string belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the string property
     */
    string(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.String);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type boolean belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the boolean property
     */
    boolean(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Boolean);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type color belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the ttrigger property
     */
    color(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Color);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type trigger belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the trigger property
     */
    trigger(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Trigger);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type enum belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the enum property
     */
    enum(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Enum);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a property instance of type list belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the list property
     */
    list(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.List);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    image(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Image);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the font property
     */
    font(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Font);
        return viewmodelInstanceValue;
    }
    /**
     * method to access an artboard property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the image property
     */
    artboard(path) {
        const viewmodelInstanceValue = this.propertyFromPath(path, PropertyType.Artboard);
        return viewmodelInstanceValue;
    }
    /**
     * method to access a view model property instance belonging
     * to the view model instance or to a nested view model instance
     * @param path - path to the view model property
     */
    viewModel(path) {
        const pathSegments = path.split("/");
        const parentViewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        if (parentViewModelInstance != null) {
            return parentViewModelInstance.internalViewModelInstance(pathSegments[pathSegments.length - 1]);
        }
        return null;
    }
    internalReplaceViewModel(name, value) {
        if (value.runtimeInstance !== null) {
            const result = this._runtimeInstance?.replaceViewModel(name, value.runtimeInstance) ||
                false;
            if (result) {
                value.internalIncrementReferenceCount();
                const oldInstance = this.internalViewModelInstance(name);
                if (oldInstance !== null) {
                    oldInstance.removeParent(this);
                    if (this._children.includes(oldInstance)) {
                        this._children = this._children.filter((child) => child !== oldInstance);
                    }
                    oldInstance.cleanup();
                }
                this._viewModelInstances.set(name, value);
                value.addParent(this);
            }
            return result;
        }
        return false;
    }
    /**
     * method to replace a view model property with another view model value
     * @param path - path to the view model property
     * @param value - view model that will replace the original
     */
    replaceViewModel(path, value) {
        this.internalWake();
        const pathSegments = path.split("/");
        const viewModelInstance = pathSegments.length > 1
            ? this.viewModelFromPathSegments(pathSegments.slice(0, pathSegments.length - 1), 0)
            : this;
        return (viewModelInstance?.internalReplaceViewModel(pathSegments[pathSegments.length - 1], value) ?? false);
    }
    /*
     * method to add one to the reference counter of the instance.
     * Use if the file owning the reference is destroyed but the instance needs to stay around
     */
    incrementReferenceCount() {
        this._referenceCount++;
        this._runtimeInstance?.incrementReferenceCount();
    }
    /*
     * method to subtract one to the reference counter of the instance.
     * Use if incrementReferenceCount has been called
     */
    decrementReferenceCount() {
        this._referenceCount--;
        this._runtimeInstance?.decrementReferenceCount();
    }
    get properties() {
        return (this._runtimeInstance?.getProperties().map((prop) => ({ ...prop })) || []);
    }
    /**
     * Get the name of the ViewModel definition this instance was created from.
     */
    get viewModelName() {
        return this._runtimeInstance?.getViewModelName() ?? "";
    }
    internalIncrementReferenceCount() {
        this._referenceCount++;
    }
    cleanup() {
        this._referenceCount--;
        if (this._referenceCount <= 0) {
            if (this.selfUnref) {
                this._runtimeInstance?.unref();
            }
            this._runtimeInstance = null;
            this.clearCallbacks();
            this._propertiesWithCallbacks = [];
            this._viewModelInstances.forEach((value) => {
                value.cleanup();
            });
            this._viewModelInstances.clear();
            const children = [...this._children];
            this._children.length = 0;
            const parents = [...this._parents];
            this._parents.length = 0;
            children.forEach((child) => {
                child.removeParent(this);
            });
            parents.forEach((parent) => {
                parent.removeFromViewModelCallbacks(this);
            });
        }
    }
}
class ViewModelInstanceValue {
    constructor(instance, parent) {
        this.callbacks = [];
        this._viewModelInstanceValue = instance;
        this._parentViewModel = parent;
    }
    on(callback) {
        // Since we don't clean the changed flag for properties that don't have listeners,
        // we clean it the first time we add a listener to it
        if (this.callbacks.length === 0) {
            this._viewModelInstanceValue.clearChanges();
        }
        if (!this.callbacks.includes(callback)) {
            this.callbacks.push(callback);
            this._parentViewModel.addToPropertyCallbacks(this);
        }
    }
    off(callback) {
        if (!callback) {
            this.callbacks.length = 0;
        }
        else {
            this.callbacks = this.callbacks.filter((cb) => cb !== callback);
        }
        if (this.callbacks.length === 0) {
            this._parentViewModel.removeFromPropertyCallbacks(this);
        }
    }
    internalHandleCallback(callback) { }
    /** Wakes every Rive instance the owning view model instance is bound to. */
    wakeOwners() {
        this._parentViewModel.internalWake();
    }
    handleCallbacks() {
        if (this._viewModelInstanceValue.hasChanged) {
            this.callbacks.forEach((callback) => {
                this.internalHandleCallback(callback);
            });
        }
    }
    clearChanges() {
        this._viewModelInstanceValue.clearChanges();
    }
    clearCallbacks() {
        this.callbacks.length = 0;
    }
    get name() {
        return this._viewModelInstanceValue.name;
    }
}
class ViewModelInstanceString extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get value() {
        return this._viewModelInstanceValue.value;
    }
    set value(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.value = val;
    }
    internalHandleCallback(callback) {
        callback(this.value);
    }
}
class ViewModelInstanceNumber extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get value() {
        return this._viewModelInstanceValue.value;
    }
    set value(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.value = val;
    }
    internalHandleCallback(callback) {
        callback(this.value);
    }
}
class ViewModelInstanceBoolean extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get value() {
        return this._viewModelInstanceValue.value;
    }
    set value(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.value = val;
    }
    internalHandleCallback(callback) {
        callback(this.value);
    }
}
class ViewModelInstanceTrigger extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    trigger() {
        this.wakeOwners();
        return this._viewModelInstanceValue.trigger();
    }
    internalHandleCallback(callback) {
        callback();
    }
}
class ViewModelInstanceEnum extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get value() {
        return this._viewModelInstanceValue.value;
    }
    set value(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.value = val;
    }
    set valueIndex(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.valueIndex = val;
    }
    get valueIndex() {
        return this._viewModelInstanceValue
            .valueIndex;
    }
    get values() {
        return this._viewModelInstanceValue.values;
    }
    internalHandleCallback(callback) {
        callback(this.value);
    }
}
class ViewModelInstanceList extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get length() {
        return this._viewModelInstanceValue.size;
    }
    addInstance(instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.addInstance(instance.runtimeInstance);
            instance.addParent(this._parentViewModel);
        }
    }
    addInstanceAt(instance, index) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            if (this._viewModelInstanceValue.addInstanceAt(instance.runtimeInstance, index)) {
                instance.addParent(this._parentViewModel);
                return true;
            }
        }
        return false;
    }
    removeInstance(instance) {
        this.wakeOwners();
        if (instance.runtimeInstance != null) {
            this._viewModelInstanceValue.removeInstance(instance.runtimeInstance);
            instance.removeParent(this._parentViewModel);
        }
    }
    removeInstanceAt(index) {
        this.wakeOwners();
        this._viewModelInstanceValue.removeInstanceAt(index);
    }
    instanceAt(index) {
        const runtimeInstance = this._viewModelInstanceValue.instanceAt(index);
        if (runtimeInstance != null) {
            const viewModelInstance = new ViewModelInstance(runtimeInstance, this._parentViewModel);
            (0,_utils__WEBPACK_IMPORTED_MODULE_5__.createFinalization)(viewModelInstance, runtimeInstance);
            return viewModelInstance;
        }
        return null;
    }
    swap(a, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.swap(a, b);
    }
    internalHandleCallback(callback) {
        callback();
    }
}
class ViewModelInstanceColor extends ViewModelInstanceValue {
    constructor(instance, parent) {
        super(instance, parent);
    }
    get value() {
        return this._viewModelInstanceValue.value;
    }
    set value(val) {
        this.wakeOwners();
        this._viewModelInstanceValue.value = val;
    }
    rgb(r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.rgb(r, g, b);
    }
    rgba(r, g, b, a) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    }
    argb(a, r, g, b) {
        this.wakeOwners();
        this._viewModelInstanceValue.argb(a, r, g, b);
    }
    // Value 0 to 255
    alpha(a) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(a);
    }
    // Value 0 to 1
    opacity(o) {
        this.wakeOwners();
        this._viewModelInstanceValue.alpha(Math.round(Math.max(0, Math.min(1, o)) * 255));
    }
    internalHandleCallback(callback) {
        callback(this.value);
    }
}
class ViewModelInstanceAssetImage extends ViewModelInstanceValue {
    constructor(instance, root) {
        super(instance, root);
    }
    set value(image) {
        this.wakeOwners();
        this._viewModelInstanceValue.value(image?.nativeImage ?? null);
    }
    internalHandleCallback(callback) {
        callback();
    }
}
class ViewModelInstanceAssetFont extends ViewModelInstanceValue {
    constructor(instance, root) {
        super(instance, root);
    }
    set value(font) {
        this.wakeOwners();
        this._viewModelInstanceValue.value(font?.nativeFont ?? null);
    }
    internalHandleCallback(callback) {
        callback();
    }
}
class ViewModelInstanceArtboard extends ViewModelInstanceValue {
    constructor(instance, root) {
        super(instance, root);
    }
    set value(artboard) {
        this.wakeOwners();
        let bindableArtboard;
        if (artboard.isBindableArtboard) {
            bindableArtboard = artboard;
        }
        else {
            bindableArtboard = artboard.file.internalBindableArtboardFromArtboard(artboard.nativeArtboard);
        }
        this._viewModelInstanceValue.value(bindableArtboard?.nativeArtboard ?? null);
        if (bindableArtboard?.nativeViewModel) {
            this._viewModelInstanceValue.viewModelInstance(bindableArtboard?.nativeViewModel ?? null);
        }
    }
    internalHandleCallback(callback) {
        callback();
    }
}
// Loads Rive data from a URI via fetch.
const loadRiveFile = async (src) => {
    const req = new Request(src);
    const res = await fetch(req);
    if (!res.ok) {
        throw new Error(`Failed to fetch the Rive file: HTTP ${res.status}`);
    }
    const buffer = await res.arrayBuffer();
    return buffer;
};
// #endregion
// #region utility functions
/*
 * Utility function to ensure an object is a string array
 */
const mapToStringArray = (obj) => {
    if (typeof obj === "string") {
        return [obj];
    }
    else if (obj instanceof Array) {
        return obj;
    }
    // If obj is undefined, return empty array
    return [];
};
// #endregion
// #region testing utilities
// Exports to only be used for tests
const Testing = {
    EventManager: EventManager,
    TaskQueueManager: TaskQueueManager,
};
// #endregion
// #region asset loaders
/**
 * Decodes bytes into an audio asset.
 *
 * Be sure to call `.unref()` on the audio once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
const decodeAudio = async (bytes) => {
    const decodedPromise = new Promise((resolve) => _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.getInstance((rive) => {
        rive.decodeAudio(bytes, resolve, null);
    }));
    const audio = await decodedPromise;
    const audioWrapper = new _utils__WEBPACK_IMPORTED_MODULE_5__.AudioWrapper(audio);
    _utils__WEBPACK_IMPORTED_MODULE_5__.finalizationRegistry.register(audioWrapper, audio);
    return audioWrapper;
};
/**
 * Decodes bytes into an image.
 *
 * Resolves with the image straight away, so it can be handed to an asset at
 * once; it draws once the browser has decoded it. Await `image.decoded` to
 * know when that happens: it resolves once the image is decoded, and rejects with
 * an `Error` when the bytes are not an image the browser can decode.
 *
 * Be sure to call `.unref()` on the image once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
const decodeImage = async (bytes) => {
    // Immediate-typed on purpose, even for deferred files: the recorder routes
    // images it didn't make through the session's ForeignImageRegistry at draw,
    // so callers never need to know which mode their file imported in.
    // Only the length, so a decoded image doesn't keep its bytes alive.
    const byteLength = bytes.length;
    let finish = () => { };
    const decoded = new Promise((resolve, reject) => {
        finish = (ok) => ok
            ? resolve()
            : reject(new Error(`[Rive] decodeImage could not decode the image (${byteLength} bytes)`));
    });
    // Awaiting `decoded` is optional, so a rejection nobody awaits stays quiet.
    decoded.catch(() => { });
    const image = await new Promise((resolve) => _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.getInstance((rive) => {
        rive.decodeImage(bytes, resolve, null, finish);
    }));
    const imageWrapper = new _utils__WEBPACK_IMPORTED_MODULE_5__.ImageWrapper(image, decoded);
    _utils__WEBPACK_IMPORTED_MODULE_5__.finalizationRegistry.register(imageWrapper, image);
    return imageWrapper;
};
/**
 * Decodes bytes into a font.
 *
 * Be sure to call `.unref()` on the font once it is no longer needed. This
 * allows the engine to clean it up when it is not used by any more animations.
 */
const decodeFont = async (bytes) => {
    const decodedPromise = new Promise((resolve) => _runtimeLoader__WEBPACK_IMPORTED_MODULE_3__.RuntimeLoader.getInstance((rive) => {
        rive.decodeFont(bytes, resolve, null);
    }));
    const font = await decodedPromise;
    const fontWrapper = new _utils__WEBPACK_IMPORTED_MODULE_5__.FontWrapper(font);
    _utils__WEBPACK_IMPORTED_MODULE_5__.finalizationRegistry.register(fontWrapper, font);
    return fontWrapper;
};
// #endregion

})();

/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=rive.js.map