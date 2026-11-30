/*
 * CAPITAL WASTELANDS / STABLE FOROACTIVO BOOTSTRAP
 * This is the single script already installed in Foroactivo.
 * GitHub Pages builds a tiny js/build-info.js with the deployment SHA.
 * A cache-busting request for that tiny file gives the latest version,
 * then all runtime JS/CSS are requested with that build ID.
 * No new Foroactivo template edits are required.
 */
(function () {
  "use strict";
  if (window.__cwMasterBootstrap) return;
  window.__cwMasterBootstrap = true;

  if (/(?:^|[?&])cw_off=1(?:&|$)/.test(location.search)) return;
  if (!document.head || !document.createElement) return;

  var BASE="https://morpheus-eko.github.io/Capital-Wastelands/";
  var launched=false;

  function loadRuntime(build) {
    if (launched) return;
    launched=true;
    var id=/^[a-f0-9]{40}$/i.test(String(build||"")) ?
      String(build) : "fallback-"+String(Date.now());
    window.CW_BUILD_ID=id;
    var runtime=document.createElement("script");
    runtime.src=BASE+"js/runtime-master.js?v="+encodeURIComponent(id);
    runtime.async=false;
    runtime.setAttribute("data-cw-runtime","true");
    runtime.onerror=function () {
      console.error("[Capital Wastelands] No se pudo cargar js/runtime-master.js");
    };
    document.head.appendChild(runtime);
  }

  // Classic script injection works across domains without fetch/CORS. Each
  // request has a unique URL to avoid a stale GitHub Pages CDN response.
  var manifest=document.createElement("script");
  manifest.src=BASE+"js/build-info.js?cw_refresh="+String(Date.now());
  manifest.async=false;
  manifest.setAttribute("data-cw-build-info","true");
  manifest.onload=function () { loadRuntime(window.CW_DEPLOY_SHA); };
  manifest.onerror=function () { loadRuntime(null); };
  document.head.appendChild(manifest);
})();