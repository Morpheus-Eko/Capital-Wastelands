/* Capital Wastelands / Original horizontal hotkeys v0.12
 * Same nine links, no duplication or popup. On scroll, move the live
 * navigation node to document.body so header stacking/overflow cannot
 * paint the buttons BEHIND cards, terminal panels or forum widgets.
 */
(function () {
  "use strict";
  if (window.__cwStickyNav) return;
  window.__cwStickyNav = true;

  function init() {
    var nav = document.querySelector("#cw-global-header .cw-global-nav");
    if (!nav || nav.dataset.cwStickyAttached === "true") return;
    nav.dataset.cwStickyAttached = "true";

    var originalParent = nav.parentNode;
    var marker = document.createElement("div");
    marker.className = "cw-nav-spacer";
    marker.setAttribute("aria-hidden", "true");
    originalParent.insertBefore(marker, nav);

    var following = false, raf = 0;
    function reserveHeight() {
      // Reserve the navigation's original footprint to prevent the page
      // jumping when its one and only DOM node moves to the body.
      return Math.ceil(nav.getBoundingClientRect().height);
    }
    function enterFollow() {
      if (following) return;
      var height = reserveHeight();
      marker.style.height = height + "px";
      // Moving the node out of the header escapes ancestor stacking
      // contexts. Existing listeners, links and attributes are preserved.
      document.body.appendChild(nav);
      nav.classList.add("cw-nav-following");
      following = true;
      document.body.classList.add("cw-nav-is-following");
    }
    function leaveFollow() {
      if (!following) return;
      nav.classList.remove("cw-nav-following");
      originalParent.insertBefore(nav, marker.nextSibling);
      marker.style.height = "0";
      following = false;
      document.body.classList.remove("cw-nav-is-following");
    }
    function paint() {
      raf = 0;
      if (marker.getBoundingClientRect().top <= 0 && window.scrollY > 0) {
        enterFollow();
        if (following) marker.style.height = reserveHeight() + "px";
      } else {
        leaveFollow();
      }
    }
    function schedule() { if (!raf) raf = window.requestAnimationFrame(paint); }
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule, {passive:true});
    document.addEventListener("cw:modules-loaded", schedule);
    schedule();

    // The existing buttons serve as keyboard hotkeys everywhere, including
    // during the body-level fixed position. Never invent destinations.
    document.addEventListener("keydown", function (event) {
      if (document.body.classList.contains("cw-terminal-open")) return;
      if (!event.ctrlKey || !event.shiftKey || event.altKey || event.metaKey || event.repeat) return;
      var digit = /^Digit([1-9])$/.exec(event.code || "") || /^([1-9])$/.exec(event.key || "");
      if (!digit) return;
      var active = document.activeElement;
      if (active && (active.matches("input,textarea,select") || active.isContentEditable ||
        active.closest("[contenteditable],.sceditor-container"))) return;
      var links = nav.querySelectorAll("a.cw-nav-key[href]");
      var link = links[Number(digit[1]) - 1];
      if (!link) return;
      event.preventDefault();
      link.click();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();