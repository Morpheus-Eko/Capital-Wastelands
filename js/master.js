/*
 * CAPITAL WASTELANDS / GITHUB MASTER LOADER
 * One bootstrap in Foroactivo; styles and code live in this repository.
 * Native Foroactivo templates must still be installed in the admin panel.
 */
(function () {
  "use strict";
  if (window.__cwMasterV2) return;
  window.__cwMasterV2 = true;

  // Emergency switch: append ?cw_off=1 to the forum URL to skip this loader.
  if (/(?:^|[?&])cw_off=1(?:&|$)/.test(location.search)) return;
  if (!document.head || !document.createElement) return;

  var BASE = "https://morpheus-eko.github.io/Capital-Wastelands/";
  var VERSION = "0.9.0";
  var IS_INDEX = /^(?:\/|\/index(?:\.forum)?|\/forum)$/i.test(location.pathname);
  var IS_FORUM = /^\/f\d+(?:p\d+)?(?:-|\/|$)/i.test(location.pathname);
  var IS_TOPIC = /^\/t\d+(?:p\d+)?(?:-|\/|$)/i.test(location.pathname);
  var IS_MEMBERS = /^\/memberlist(?:\/|$)/i.test(location.pathname);
  var IS_PRIVMSG = /^\/privmsg(?:\/|$)/i.test(location.pathname);
  var IS_POSTING = /^\/post(?:\/|$)/i.test(location.pathname);
  var IS_PROFILE = /^\/u\d+(?:-|\/|$)/i.test(location.pathname) ||
    (location.pathname === "/profile" && /(?:^|&)mode=viewprofile(?:&|$)/i.test(location.search.slice(1)));
  var DEBUG = /(?:^|[?&])cw_debug=1(?:&|$)/.test(location.search);
  window.CW_USE_RECENT_V2 = true;

  function log(message, error) {
    if (DEBUG || error) (error ? console.error : console.info)("[Capital Wastelands] " + message, error || "");
  }
  function file(path) { return BASE + path + "?v=" + encodeURIComponent(VERSION); }
  function css(path) {
    return new Promise(function (resolve, reject) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = file(path);
      link.setAttribute("data-cw-v2-file", path);
      link.onload = resolve;
      link.onerror = function () { reject(new Error("CSS no disponible: " + path)); };
      document.head.appendChild(link);
    });
  }
  function js(path) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = file(path);
      script.async = false;
      script.setAttribute("data-cw-v2-file", path);
      script.onload = resolve;
      script.onerror = function () { reject(new Error("JS no disponible: " + path)); };
      document.head.appendChild(script);
    });
  }
  function whenDOM() {
    return new Promise(function (resolve) {
      // A body element can exist before Foroactivo has parsed the posts.
      // Defer all page-specific modules until its HTML is complete.
      if (document.readyState === "interactive" || document.readyState === "complete") resolve();
      else document.addEventListener("DOMContentLoaded", resolve, { once: true });
    });
  }
  function markStylesPreloaded() {
    // The migrated legacy runtime looks for this marker to skip the old
    // /h2-estilos-1 CSS fetch. Actual CSS is already served from GitHub.
    if (!document.getElementById("cw-global-style")) {
      var marker = document.createElement("style");
      marker.id = "cw-global-style";
      marker.textContent = "/* CSS already loaded from GitHub Pages */";
      document.head.appendChild(marker);
    }
  }
  function showError(error) {
    log("Error al cargar módulos", error);
    var fn = function () {
      if (document.querySelector("#cw-v2-loading-error")) return;
      var n = document.createElement("div");
      n.id = "cw-v2-loading-error";
      n.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:2147483640;padding:9px 12px;background:#251912;border:1px solid #bf8b55;color:#f0d4a0;font:12px monospace;max-width:270px";
      n.textContent = "Capital Wastelands: error de carga. Abre ?cw_off=1 para desactivar la nueva skin.";
      document.body.appendChild(n);
    };
    if (document.body) fn();
    else document.addEventListener("DOMContentLoaded", fn, { once: true });
  }

  // Keep the old behavior available while the ModernBB templates are
  // progressively rebuilt. Never inject third-party skin code.
  css("css/legacy-foundation.css")
    .then(function () { return css("css/wasteland.css").then(function () { return css("css/ornaments.css"); }); })
    .then(function () { return IS_FORUM ? css("css/viewforum.css") : Promise.resolve(); })
    .then(function () { return IS_TOPIC ? css("css/viewtopic.css") : Promise.resolve(); })
    .then(function () { return (IS_MEMBERS || IS_PROFILE) ? css("css/personnel.css") : Promise.resolve(); })
    .then(function () { return (IS_PRIVMSG || IS_POSTING) ? css("css/dispatch.css") : Promise.resolve(); })
    .then(function () { return css("css/navigation-terminal.css"); })
    .then(function () { return css("css/settlement-hub.css"); })
    .then(function () { return css("css/global-hotkeys.css"); })
    .then(function () {
      markStylesPreloaded();
      document.documentElement.classList.add("cw-assets-loaded");
      return js("js/legacy-runtime.js");
    })
    .then(function () {
      return whenDOM().then(function () {
        document.body.classList.add("cw-v2");
        return js("js/modules/recent-topics.js");
      });
    })
    .then(function () { return js("js/modules/enhancements.js"); })
    .then(function () { return js("js/modules/navigation-terminal.js"); })
    .then(function () { return js("js/modules/global-hotkeys.js"); })
    .then(function () { return js("js/modules/settlement-hub.js"); })
    .then(function () { return IS_INDEX ? js("js/modules/activity-feed.js") : Promise.resolve(); })
    .then(function () { return IS_FORUM ? js("js/modules/viewforum.js") : Promise.resolve(); })
    .then(function () { return IS_TOPIC ? js("js/modules/viewtopic.js") : Promise.resolve(); })
    .then(function () { return (IS_MEMBERS || IS_PROFILE) ? js("js/modules/personnel.js") : Promise.resolve(); })
    .then(function () { return (IS_PRIVMSG || IS_POSTING) ? js("js/modules/dispatch.js") : Promise.resolve(); })
    .then(function () {
      document.dispatchEvent(new CustomEvent("cw:modules-loaded", { detail: { version: VERSION } }));
      log("Skin cargada correctamente");
    })
    .catch(showError);
})();