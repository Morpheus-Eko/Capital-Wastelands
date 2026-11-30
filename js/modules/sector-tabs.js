/* CAPITAL WASTELANDS / Sector archive accordion v0.22
 * Compact preview outside each sector. Expand to see forum titles.
 * Each real forum row expands to reveal native child-forum links and
 * original topics/posts/last-post information. All native anchors survive.
 */
(function () {
  "use strict";
  if (window.__cwSectorTabsV022) return;
  window.__cwSectorTabsV022 = true;

  function make(tag, cls, value) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (typeof value === "string") n.textContent = value;
    return n;
  }
  function activateForum(card, categoryIndex, forumIndex) {
    var main = card.querySelector(".cw-forum-main");
    var title = main && main.querySelector(".forumtitle");
    if (!main || !title) return;
    var footer = card.querySelector(".cw-forum-footer");
    var links = main.querySelector(".cw-forum-links");
    if (!footer && !links) return;
    card.classList.add("cw-forum-tab");
    if (links) links.classList.add("cw-forum-inline-links");
    var id = "cw-sector-forum-detail-" + categoryIndex + "-" + forumIndex;
    var tray = make("div", "cw-forum-detail-tray");
    tray.id = id;
    tray.hidden = true;
    // Child subforum shortcuts remain in the visible forum row as soon
    // as the sector opens. The optional tray only hides noisy activity.
    if (footer) tray.appendChild(footer);
    card.appendChild(tray);

    var button = make("button", "cw-forum-reveal");
    button.type = "button";
    button.setAttribute("aria-controls", id);
    button.setAttribute("aria-expanded", "false");
    var caption = make("span", "cw-forum-reveal-label", "ACTIVIDAD");
    button.appendChild(caption);
    button.appendChild(make("span", "cw-forum-reveal-chevron", "+"));
    button.setAttribute("aria-label", "Mostrar última actividad de " + title.textContent.trim());
    button.addEventListener("click", function () {
      var opening = tray.hidden;
      tray.hidden = !opening;
      card.classList.toggle("cw-forum-expanded", opening);
      button.setAttribute("aria-expanded", String(opening));
      caption.textContent = opening ? "PLEGAR" : "ACTIVIDAD";
      button.querySelector(".cw-forum-reveal-chevron").textContent = opening ? "−" : "+";
      button.setAttribute("aria-label", (opening ? "Ocultar" : "Mostrar") +
        " última actividad de " + title.textContent.trim());
    });
    card.appendChild(button);
  }

  function activateCategory(category, index) {
    var header = category.querySelector(".cw-category-header");
    var body = category.querySelector(".cw-category-body");
    if (!header || !body) return;
    var rows = Array.prototype.slice.call(body.children).filter(function (n) {
      return n.classList && n.classList.contains("cw-forum-card");
    });
    if (!rows.length || category.classList.contains("cw-sector-tab")) return;
    var title = header.querySelector("h2,h3");
    var label = title ? title.textContent.trim() : "Sector " + (index + 1);
    var bodyId = body.id || "cw-sector-tab-body-" + (index + 1);
    body.id = bodyId;
    category.classList.add("cw-sector-tab");
    category.dataset.cwSectorTabs = "0.22";

    rows.forEach(function (row, i) { activateForum(row, index + 1, i + 1); });

    var toggle = make("button", "cw-sector-tab-toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", bodyId);
    toggle.setAttribute("aria-expanded", "false");
    var labelNode = make("span", "cw-sector-toggle-label", "DESPLEGAR SECTOR");
    var glyph = make("span", "cw-sector-toggle-glyph", "+");
    glyph.setAttribute("aria-hidden", "true");
    toggle.appendChild(labelNode);
    toggle.appendChild(glyph);
    toggle.setAttribute("aria-label", "Desplegar " + label);
    header.appendChild(toggle);

    // A preview is built only from actual forum links already in the page,
    // never from fabricated category names or scraped external sources.
    var peek = make("nav", "cw-sector-tab-preview");
    peek.setAttribute("aria-label", "Vista previa de " + label);
    var count = make("span", "cw-sector-tab-count",
      rows.length + (rows.length === 1 ? " archivo" : " archivos"));
    peek.appendChild(count);
    rows.slice(0, 3).forEach(function (card) {
      var original = card.querySelector(".cw-forum-main .forumtitle");
      if (!original) return;
      var href = original.getAttribute("href");
      if (!href) return;
      var link = make("a", "cw-sector-preview-link", original.textContent.trim());
      link.href = href;
      link.title = "Entrar a " + original.textContent.trim();
      peek.appendChild(link);
    });
    if (rows.length > 3) {
      peek.appendChild(make("span", "cw-sector-preview-more", "+" + (rows.length - 3) + " más"));
    }
    header.insertAdjacentElement("afterend", peek);

    // The preview is always visible. The complete list only appears after
    // the sector's deliberate expand action (accessible by keyboard).
    body.hidden = true;
    function toggleBody() {
      var expanded = body.hidden;
      body.hidden = !expanded;
      category.classList.toggle("cw-sector-tab-open", expanded);
      toggle.setAttribute("aria-expanded", String(expanded));
      labelNode.textContent = expanded ? "CERRAR SECTOR" : "DESPLEGAR SECTOR";
      glyph.textContent = expanded ? "−" : "+";
      toggle.setAttribute("aria-label", (expanded ? "Cerrar " : "Desplegar ") + label);
    }
    toggle.addEventListener("click", toggleBody);
  }
  function init() {
    var index = document.querySelector("#cw-index-root");
    if (!index) return;
    var categories = index.querySelectorAll(".cw-board-anchor .cw-indexbox > .cw-category");
    Array.prototype.forEach.call(categories, activateCategory);
    if (categories.length) index.classList.add("cw-sectors-compact-ready");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {once:true});
  } else init();
})();