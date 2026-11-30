/* Capital Wastelands / Sticky navigation v0.11
 * Preserve the ORIGINAL nine horizontal navigation keys. The bar is
 * stationary in the masthead and follows the reader only once scrolled
 * past its starting position. No drawer, duplicate links or new templates.
 */
(function () {
  "use strict";
  if (window.__cwStickyNav) return;
  window.__cwStickyNav = true;

  function init() {
    var nav = document.querySelector("#cw-global-header .cw-global-nav");
    if (!nav || nav.dataset.cwStickyAttached === "true") return;
    nav.dataset.cwStickyAttached = "true";

    var marker = document.createElement("div");
    marker.className = "cw-nav-spacer";
    marker.setAttribute("aria-hidden","true");
    nav.parentNode.insertBefore(marker,nav);

    var following = false, raf = 0;
    function spacerHeight() {
      var st = getComputedStyle(nav);
      var m1 = parseFloat(st.marginTop) || 0;
      var m2 = parseFloat(st.marginBottom) || 0;
      return Math.ceil(nav.getBoundingClientRect().height + (following ? 10 : m1) + m2);
    }
    function paint() {
      raf = 0;
      // The marker is in the original document flow. Its position remains
      // stable when the navigation switches between static and fixed.
      var shouldFollow = marker.getBoundingClientRect().top <= 0 && window.scrollY > 0;
      if (shouldFollow === following) {
        if(following) marker.style.height = spacerHeight() + "px";
        return;
      }
      following = shouldFollow;
      nav.classList.toggle("cw-nav-following",following);
      marker.style.height = following ? spacerHeight() + "px" : "0";
      document.body.classList.toggle("cw-nav-is-following",following);
    }
    function schedule() {
      if (!raf) raf=requestAnimationFrame(paint);
    }
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    document.addEventListener("cw:modules-loaded",schedule);
    schedule();

    // Reuse the same visible navigation links as keyboard hotkeys.
    document.addEventListener("keydown",function(e){
      if (!e.ctrlKey || !e.shiftKey || e.altKey || e.metaKey) return;
      var codeMatch=/^Digit([1-9])$/.exec(e.code||"");
      var keyMatch=/^([1-9])$/.exec(e.key||"");
      var n=Number((codeMatch||keyMatch||[])[1]);
      if (!n || e.repeat) return;
      var el=document.activeElement;
      if (el && (el.matches("input,textarea,select") || el.isContentEditable ||
        el.closest("[contenteditable],.sceditor-container"))) return;
      var links=nav.querySelectorAll("a.cw-nav-key[href]");
      if (!links[n-1]) return;
      e.preventDefault();
      links[n-1].click();
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();