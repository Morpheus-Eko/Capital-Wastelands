/* CAPITAL WASTELANDS / SETTLEMENT HUB v0.8
 * Move existing, live widgets into the Settlement Terminal without replacing
 * their nodes, cloning links, or changing Forumactif native templates.
 */
(function () {
  "use strict";
  function onReady(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else fn();
  }
  function create(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (typeof text === "string") node.textContent = text;
    return node;
  }
  function init() {
    var root = document.querySelector("#cw-index-root, .cw-index");
    if (!root || root.dataset.cwSettlementMerged === "true") return;
    var layout = root.querySelector(".cw-index-layout");
    var left = layout && layout.querySelector(".cw-index-left");
    var center = layout && layout.querySelector(".cw-index-center");
    var portal = center && center.querySelector(".cw-portal");
    var grid = portal && portal.querySelector(".cw-portal-grid");
    if (!layout || !left || !grid) return;
    // Both widgets must exist before collapsing the left column. Otherwise
    // leave the old layout unchanged rather than make live elements disappear.
    var access = left.querySelector(".cw-dock");
    if (access && !access.querySelector(".cw-dock-links")) access = null;
    var recent = left.querySelector(".cw-latest-dock");
    if (!access || !recent) return;

    var group = create("section", "cw-portal-subsystems");
    group.setAttribute("aria-label", "Accesos al Yermo y temas recientes");
    group.id = "cw-settlement-communications";

    var label = create("header", "cw-portal-subsystems-head");
    var intro = create("div", "cw-portal-subsystems-intro");
    intro.appendChild(create("span", "cw-kicker", "RobCo / Panel integrado"));
    intro.appendChild(create("h3", "", "Archivos y comunicaciones"));
    label.appendChild(intro);
    var indicator = create("span", "cw-portal-link-status", "● SEÑAL DE TERMINAL ACTIVA");
    label.appendChild(indicator);
    group.appendChild(label);

    // Move the *real* widgets, preserving the recent-topics refresh handler,
    // the dock scroll controls, the links, and their native identity.
    access.classList.add("cw-portal-access-panel");
    access.setAttribute("aria-label", "Accesos al Yermo");
    var accessTitle = access.querySelector(".cw-dock-title");
    if (accessTitle) accessTitle.textContent = "Accesos al Yermo";

    recent.classList.add("cw-portal-recent-panel");
    recent.setAttribute("aria-label", "Nuevos temas");
    var recentTitle = recent.querySelector(".cw-dock-title");
    if (recentTitle) recentTitle.textContent = "Nuevos temas";

    // The existing activity anchor is used by shortcut navigation.
    if (!recent.id) recent.id = "cw-activity";

    group.appendChild(access);
    group.appendChild(recent);

    // Keep the existing field manual, administrative notices, external
    // frequencies and radio cards ABOVE the communications tray. The v0.8
    // insertion after the carousel pushed them below a very tall panel.
    // Never replace these cards or native board/category content.
    grid.appendChild(group);

    // Do not discard any additional modules that might exist in a customized
    // left rail. Rehome those sections rather than hiding them with the rail.
    Array.prototype.slice.call(left.children).forEach(function (remaining) {
      if (remaining === access || remaining === recent) return;
      if (remaining.nodeType === 1) {
        remaining.classList.add("cw-portal-recovered-module");
        group.appendChild(remaining);
      }
    });

    left.hidden = true;
    root.classList.add("cw-settlement-merged");
    root.dataset.cwSettlementMerged = "true";
    document.dispatchEvent(new CustomEvent("cw:settlement-merged", {
      detail: { access: true, recent: true, version: "0.9.0" }
    }));
  }
  onReady(init);
})();