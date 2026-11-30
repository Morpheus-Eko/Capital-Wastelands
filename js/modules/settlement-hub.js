/* CAPITAL WASTELANDS / Settlement hub v0.15
 * The original ModernBB template places ADMINISTRATION in the right rail.
 * Move the live recent-topics widget into that exact slot and the original
 * shortcut dock immediately under the operator/profile.
 */
(function () {
  "use strict";
  function init() {
    var root = document.querySelector("#cw-index-root, .cw-index");
    if (!root || root.dataset.cwSettlementVersion === "0.15") return;
    var layout = root.querySelector(".cw-index-layout");
    var left = layout && layout.querySelector(".cw-index-left");
    var right = layout && layout.querySelector(".cw-index-right");
    if (!left || !right) return;
    var access = Array.prototype.find.call(root.querySelectorAll(".cw-dock"), function (dock) {
      return !!dock.querySelector(".cw-dock-links");
    });
    var recent = root.querySelector(".cw-latest-dock");
    var profile = right.querySelector(".cw-user-card");
    if (!access || !recent || !profile) return;

    var adminList = right.querySelector("[data-cw-admins], .cw-admin-list");
    var adminCard = adminList && adminList.closest(".cw-dock");
    if (!adminCard) {
      adminCard = Array.prototype.find.call(right.children, function (card) {
        var title = card.querySelector(".cw-dock-title");
        return !!title && /^administraci[oó]n$/i.test(title.textContent.trim());
      });
    }
    // Never remove a different card or alter actual moderation permissions.
    if (adminCard && adminCard !== recent && adminCard.parentElement === right) {
      right.insertBefore(recent, adminCard);
      adminCard.hidden = true;
      adminCard.classList.add("cw-admin-showcase-replaced");
    } else if (recent.parentElement !== right || recent.nextElementSibling !== profile) {
      right.insertBefore(recent, profile);
    }
    recent.classList.add("cw-portal-recent-panel", "cw-sidebar-recent");
    recent.setAttribute("aria-label", "Nuevos temas del foro");
    var recentTitle = recent.querySelector(".cw-dock-title");
    if (recentTitle) recentTitle.textContent = "Nuevos temas";
    if (!recent.id) recent.id = "cw-activity";

    access.classList.add("cw-portal-access-panel", "cw-profile-access-dock");
    access.setAttribute("aria-label", "Accesos rápidos del foro");
    var accessTitle = access.querySelector(".cw-dock-title");
    if (accessTitle) accessTitle.textContent = "Accesos rápidos";
    profile.insertAdjacentElement("afterend", access);
    // Preserve any additional modules in the old left rail.
    Array.prototype.slice.call(left.children).forEach(function (node) {
      if (node.nodeType === 1) right.appendChild(node);
    });
    var oldGroup = root.querySelector("#cw-settlement-communications");
    if (oldGroup) {
      Array.prototype.slice.call(oldGroup.children).forEach(function (node) {
        if (!node.classList.contains("cw-portal-subsystems-head")) right.appendChild(node);
      });
      oldGroup.remove();
    }
    left.hidden = true;
    root.classList.add("cw-settlement-merged");
    root.dataset.cwSettlementMerged = "true";
    root.dataset.cwSettlementVersion = "0.15";
    document.dispatchEvent(new CustomEvent("cw:settlement-merged", {
      detail: { access: true, recent: true, administrationReplaced: !!adminCard, version: "0.15.0" }
    }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();
