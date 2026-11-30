/* CAPITAL WASTELANDS / SETTLEMENT HUB v0.14
 * One-column board, existing activity in the administration slot, and
 * original shortcut dock immediately after the user's profile.
 */
(function () {
  "use strict";
  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function init() {
    var root = document.querySelector("#cw-index-root, .cw-index");
    if (!root || root.dataset.cwSettlementMerged === "true") return;
    var layout = root.querySelector(".cw-index-layout");
    var left = layout && layout.querySelector(".cw-index-left");
    var right = layout && layout.querySelector(".cw-index-right");
    var center = layout && layout.querySelector(".cw-index-center");
    var grid = center && center.querySelector(".cw-portal .cw-portal-grid");
    if (!left || !right || !grid) return;
    var access = Array.prototype.find.call(left.querySelectorAll(".cw-dock"), function (dock) {
      return !!dock.querySelector(".cw-dock-links");
    });
    var recent = left.querySelector(".cw-latest-dock");
    if (!access || !recent) return;

    // Move original nodes so links, scroll controls, refresh listeners and
    // activity-feed enhancements continue working.
    var profile = right.querySelector(".cw-user-card");
    access.classList.add("cw-portal-access-panel", "cw-profile-access-dock");
    access.setAttribute("aria-label", "Accesos rápidos del foro");
    var accessTitle = access.querySelector(".cw-dock-title");
    if (accessTitle) accessTitle.textContent = "Accesos rápidos";
    if (profile && profile.parentElement === right) profile.insertAdjacentElement("afterend", access);
    else right.appendChild(access);

    recent.classList.add("cw-portal-recent-panel");
    recent.setAttribute("aria-label", "Nuevos temas");
    var recentTitle = recent.querySelector(".cw-dock-title");
    if (recentTitle) recentTitle.textContent = "Nuevos temas";
    if (!recent.id) recent.id = "cw-activity";

    // Replace only the administration showcase in the portal; never touch
    // the actual administrative category, permissions or moderation links.
    var adminList = grid.querySelector("[data-cw-admins], .cw-admin-list");
    var adminCard = adminList && adminList.closest(".cw-portal-card");
    if (!adminCard) {
      adminCard = Array.prototype.find.call(grid.children, function (card) {
        if (!card.classList.contains("cw-portal-card")) return false;
        var title = card.querySelector("h2,h3,h4,.cw-kicker");
        return !!title && /^administraci[oó]n$/i.test(title.textContent.trim());
      });
    }
    var group = document.createElement("section");
    group.className = "cw-portal-subsystems cw-portal-activity-slot";
    group.id = "cw-settlement-communications";
    group.setAttribute("aria-label", "Nuevos temas del foro");
    group.appendChild(recent);
    if (adminCard && adminCard.parentElement === grid) {
      group.classList.add("cw-replaces-admin");
      grid.insertBefore(group, adminCard);
      adminCard.hidden = true;
      adminCard.classList.add("cw-admin-showcase-replaced");
    } else {
      grid.appendChild(group);
    }

    // Preserve any other native widgets rather than dropping them.
    Array.prototype.slice.call(left.children).forEach(function (node) {
      if (node.nodeType === 1) {
        node.classList.add("cw-portal-recovered-module");
        right.appendChild(node);
      }
    });
    left.hidden = true;
    root.classList.add("cw-settlement-merged");
    root.dataset.cwSettlementMerged = "true";
    document.dispatchEvent(new CustomEvent("cw:settlement-merged", {
      detail: { access: true, recent: true, version: "0.14.0" }
    }));
  }
  onReady(init);
})();
