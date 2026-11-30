/**
 * CAPITAL WASTELANDS / VIEWFORUM ENGINE v0.3
 * Progressive visual decoration over native ModernBB topics_list_box.
 * Never replaces topic markup, existing links, selection inputs or permissions.
 */
(function () {
  "use strict";

  function boot() {
    var root = document.getElementById("cw-viewforum-root");
    if (!root || root.dataset.cwViewforumReady === "true") return;
    root.dataset.cwViewforumReady = "true";

    var container = root.querySelector("#cw-native-topics");
    var filter = root.querySelector("#cw-topic-filter");
    var counter = root.querySelector("[data-cw-filter-count]");
    var totalLabel = root.querySelector("[data-cw-topic-count]");
    var empty = root.querySelector("[data-cw-filter-empty]");
    var clear = root.querySelector("[data-cw-filter-clear]");
    var groups = container ? Array.prototype.slice.call(container.querySelectorAll(".forumbg")) : [];
    var rows = [];
    var unread = 0;

    function normalized(text) {
      text = String(text || "").toLowerCase();
      if (text.normalize) text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return text.replace(/\s+/g, " ").trim();
    }
    function setText(node, text) {
      if (node) node.textContent = String(text);
    }
    function create(tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (typeof text === "string") node.textContent = text;
      return node;
    }
    function groupTitle(group, index) {
      if (group.classList.contains("announcement")) return "Bandos y comunicaciones prioritarias";
      if (index === 0) return "Comunicaciones del sector";
      return "Expedientes y transmisiones del sector";
    }
    function enhanceGroup(group, index) {
      var nativeList = group.querySelector("ul.topiclist.topics:not(.bg_none)") ||
        group.querySelector("ul.topiclist.topics");
      if (nativeList && !group.querySelector(".cw-group-heading")) {
        var title = create("div", "cw-group-heading", groupTitle(group, index));
        group.insertBefore(title, nativeList);
      }
      var nativeRows = group.querySelectorAll("li.row");
      Array.prototype.forEach.call(nativeRows, function (row) {
        var topicLink = row.querySelector("a.topictitle");
        if (!topicLink || row.dataset.cwTopicEnhanced) return;
        row.dataset.cwTopicEnhanced = "true";
        row.classList.add("cw-topic-card");
        var term = row.querySelector("dd.dterm");
        var containerTitle = row.querySelector(".topic-title-container");
        var icon = row.querySelector("dl.icon");
        var folder = normalized(term ? term.getAttribute("title") : "");
        var type = normalized(containerTitle ? containerTitle.textContent : "");

        // Only use native labels; do not invent unread or locked status.
        if (/(verrouill|locked|cerrado|bloquead)/i.test(folder)) row.classList.add("is-locked");
        if (/(new post|nouveau|nuevos mensajes|new message|nuevas respuestas)/i.test(folder) &&
            !/(no new|pas de nouveau|sin nuevos)/i.test(folder)) {
          row.classList.add("is-unread");
          unread += 1;
        }
        if (/^(anuncio|annonce|announcement|global announcement|anuncio global)\b/.test(type)) {
          row.classList.add("is-announcement");
        }

        var indexNo = rows.length + 1;
        var serial = String(indexNo).padStart(3, "0");
        var status = row.classList.contains("is-locked") ? " / restringido" :
          row.classList.contains("is-announcement") ? " / comunicado" : "";
        var id = create("span", "cw-record-id", "Registro " + serial + status);
        if (term) {
          if (containerTitle) term.insertBefore(id, containerTitle);
          else term.insertBefore(id, term.firstChild);
        }

        if (icon) icon.classList.add("cw-native-folder-icon");
        var data = normalized(
          (topicLink.textContent || "") + " " +
          ((row.querySelector(".topic-description") || {}).textContent || "") + " " +
          ((row.querySelector(".topic-author") || {}).textContent || "")
        );
        row.dataset.cwFilterText = data;
        rows.push(row);
      });
    }

    groups.forEach(enhanceGroup);

    var subforums = root.querySelector(".cw-sector-subforums");
    if (subforums && !subforums.querySelector(".cw-category, .cw-indexbox, .cw-forum-card")) {
      subforums.hidden = true;
    }
    var count = rows.length;
    if (count) {
      setText(totalLabel, count + " expedientes en esta página");
    } else {
      setText(totalLabel, "Sin expedientes en esta página");
    }

    function applyFilter() {
      var term = normalized(filter ? filter.value : "");
      var visible = 0;
      rows.forEach(function (row) {
        var matches = !term || row.dataset.cwFilterText.indexOf(term) !== -1;
        row.classList.toggle("is-filtered", !matches);
        if (!matches) row.setAttribute("aria-hidden", "true");
        else { row.removeAttribute("aria-hidden"); visible++; }
      });
      if (counter) {
        counter.textContent = term ?
          "Mostrando " + visible + " de " + rows.length + " expedientes de esta página" :
          "Se muestran " + rows.length + " expedientes de esta página";
      }
      if (empty) empty.hidden = !rows.length || visible > 0 || !term;
      if (clear) clear.disabled = !term;
      groups.forEach(function (group) {
        var contained = Array.prototype.some.call(group.querySelectorAll("li.row.cw-topic-card"), function (row) {
          return !row.classList.contains("is-filtered");
        });
        // Keep the group header when no filter is being used.
        group.classList.toggle("cw-group-filter-empty", !!term && !contained &&
          group.querySelector("li.row.cw-topic-card") !== null);
      });
    }

    if (filter) {
      filter.addEventListener("input", applyFilter);
      filter.addEventListener("search", applyFilter);
    }
    if (clear && filter) {
      clear.addEventListener("click", function () {
        filter.value = "";
        applyFilter();
        filter.focus();
      });
    }
    applyFilter();

    // Provide natural native-link behavior with no AJAX content replacement.
    var navigable = root.querySelectorAll("a.topictitle");
    Array.prototype.forEach.call(navigable, function (link) {
      if (!link.getAttribute("title")) link.setAttribute("title", "Abrir expediente: " + link.textContent.trim());
    });
    document.dispatchEvent(new CustomEvent("cw:viewforum-ready", {
      detail: { count: count, unread: unread }
    }));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();