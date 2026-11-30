/*
 * CAPITAL WASTELANDS / GITHUB RUNTIME LOADER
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
  var VERSION = "0.25.0";
  window.CW_VERSION = VERSION;
  var IS_INDEX = /^(?:\/|\/index(?:\.forum)?|\/forum)$/i.test(location.pathname);
  var IS_FORUM = /^\/f\d+(?:p\d+)?(?:-|\/|$)/i.test(location.pathname);
  var IS_TOPIC = /^\/t\d+(?:p\d+)?(?:-|\/|$)/i.test(location.pathname);
  var IS_MEMBERS = /^\/memberlist(?:\/|$)/i.test(location.pathname);
  var IS_PRIVMSG = /^\/privmsg(?:\/|$)/i.test(location.pathname);
  var IS_POSTING = /^\/post(?:\/|$)/i.test(location.pathname);
  var IS_RPG = /^\/u\d+rpg(?:sheet)?(?:-|\/|$)/i.test(location.pathname) ||
    /^\/rpg_sheet(?:_edit)?(?:\.php|\.forum)?$/i.test(location.pathname) ||
    (/^\/profile(?:\.forum)?$/i.test(location.pathname) &&
      /(?:^|&)page_profil=rpg(?:&|$)/i.test(location.search.slice(1)));
  var IS_PROFILE_EDIT = /^\/profile(?:\.forum|\.php)?$/i.test(location.pathname) &&
    (/(?:^|[?&])mode=edit_?profile(?:&|$)/i.test(location.search) ||
      (/(?:^|[?&])page_profil=(?:preferences|signature|avatar|friendsfoes|notifications|watched|favourites|rpg|inventory)(?:&|$)/i.test(location.search) &&
       !/(?:^|[?&])mode=viewprofile(?:&|$)/i.test(location.search)));
  var IS_PROFILE = /^\/u\d+(?:-|\/|$)/i.test(location.pathname) ||
    (location.pathname === "/profile" && /(?:^|&)mode=viewprofile(?:&|$)/i.test(location.search.slice(1)));
  var DEBUG = /(?:^|[?&])cw_debug=1(?:&|$)/.test(location.search);
  window.CW_USE_RECENT_V2 = true;

  function log(message, error) {
    if (DEBUG || error) (error ? console.error : console.info)("[Capital Wastelands] " + message, error || "");
  }
  function file(path) { return BASE + path + "?v=" + encodeURIComponent(window.CW_BUILD_ID || VERSION); }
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
  function optionalCSS(path) {
    return css(path).catch(function (error) {
      log("El estilo opcional no pudo cargarse: " + path, error);
    });
  }
  function optionalJS(path) {
    return js(path).catch(function (error) {
      log("El módulo opcional no pudo cargarse: " + path, error);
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
    .then(function () { return (IS_RPG || IS_PROFILE) ? optionalCSS("css/rpg-inventory-reader.css") : Promise.resolve(); })
    .then(function () { return IS_PROFILE_EDIT ? optionalCSS("css/profile-editor.css") : Promise.resolve(); })
    .then(function () { return (IS_PRIVMSG || IS_POSTING) ? css("css/dispatch.css") : Promise.resolve(); })
    .then(function () { return css("css/navigation-terminal.css"); })
    .then(function () { return optionalCSS("css/settlement-hub.css"); })

    .then(function () { return optionalCSS("css/sticky-navigation.css"); })
    .then(function () { return IS_INDEX ? optionalCSS("css/sidebar-control-hub.css") : Promise.resolve(); })
    .then(function () { return IS_INDEX ? optionalCSS("css/sector-portals.css") : Promise.resolve(); })
    .then(function () { return (IS_INDEX || IS_FORUM) ? optionalCSS("css/subforum-interior.css") : Promise.resolve(); })
    .then(function () {
      markStylesPreloaded();
      document.documentElement.classList.add("cw-assets-loaded");
      return js("js/legacy-runtime.js");
    })
    .then(function () {
      return whenDOM().then(function () {
        document.body.classList.add("cw-v2");
        return optionalJS("js/modules/recent-topics.js");
      });
    })
    .then(function () { return js("js/modules/enhancements.js"); })
    .then(function () { return js("js/modules/navigation-terminal.js"); })
    .then(function () { return optionalJS("js/modules/sticky-navigation.js"); })
    .then(function () { return optionalJS("js/modules/settlement-hub.js"); })

    .then(function () { return IS_INDEX ? optionalJS("js/modules/sidebar-control-hub.js") : Promise.resolve(); })
    .then(function () { return IS_INDEX ? optionalJS("js/modules/sector-portals.js") : Promise.resolve(); })
    .then(function () { return IS_INDEX ? optionalJS("js/modules/activity-feed.js") : Promise.resolve(); })
    .then(function () { return IS_FORUM ? js("js/modules/viewforum.js") : Promise.resolve(); })
    .then(function () { return (IS_INDEX || IS_FORUM) ? optionalJS("js/modules/subforum-interior.js") : Promise.resolve(); })
    .then(function () { return IS_TOPIC ? js("js/modules/viewtopic.js") : Promise.resolve(); })
    .then(function () { return (IS_MEMBERS || IS_PROFILE) ? js("js/modules/personnel.js") : Promise.resolve(); })
    .then(function () { return (IS_RPG || IS_PROFILE) ? optionalJS("js/modules/rpg-inventory-reader.js") : Promise.resolve(); })
    .then(function () { return IS_PROFILE_EDIT ? optionalJS("js/modules/profile-editor.js") : Promise.resolve(); })
    .then(function () { return (IS_PRIVMSG || IS_POSTING) ? js("js/modules/dispatch.js") : Promise.resolve(); })
    .then(function () {
      document.dispatchEvent(new CustomEvent("cw:modules-loaded", { detail: { version: VERSION } }));
      if (DEBUG) {
        var badge = document.getElementById("cw-debug-build");
        if (!badge) {
          badge = document.createElement("div");
          badge.id = "cw-debug-build";
          badge.style.cssText = "position:fixed;left:9px;bottom:9px;z-index:2147483640;background:#14271d;color:#d2e8b3;border:1px solid #9fbd84;padding:9px 12px;font:700 11px monospace;box-shadow:0 5px 17px #0009";
          document.body.appendChild(badge);
        }
        badge.textContent = "Capital Wastelands v" + VERSION + " · build " + String(window.CW_BUILD_ID || "local").slice(0,9) + " · módulos cargados";
      }
      log("Skin cargada correctamente");
    })
    .catch(showError);
})();