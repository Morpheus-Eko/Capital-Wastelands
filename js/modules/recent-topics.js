/* Capital Wastelands — latest topics / v0.1
 * Prefer native Forumactivo widget; otherwise query public active-topics search.
 * Never invent or hardcode topic activity.
 */
(function () {
  "use strict";
  var LIMIT = 16;
  var host = document.querySelector("[data-cw-latest-side]");
  if (!host) return;

  var parent = host.closest(".cw-latest-dock") || host.parentElement;
  var loading = false;

  function topicURL(href) {
    try {
      var url = new URL(href, location.origin);
      if (url.origin !== location.origin || !/^\/t\d+(?:[-/?#]|$)/i.test(url.pathname + url.search + url.hash)) return "";
      return url.href;
    } catch (e) { return ""; }
  }
  function normalizeLabel(text) { return (text || "").replace(/\s+/g, " ").trim(); }
  function getTitle(anchor) {
    return normalizeLabel(anchor.textContent || anchor.getAttribute("title") || "");
  }
  function fromLinks(root, selector, source) {
    var list = [], known = new Set();
    Array.prototype.forEach.call(root.querySelectorAll(selector), function (link) {
      if (list.length >= LIMIT) return;
      var url = topicURL(link.getAttribute("href"));
      var key = url.split("?")[0].split("#")[0];
      var title = getTitle(link);
      if (!url || title.length < 3 || known.has(key)) return;
      known.add(key);
      var region = link.closest(".mod-recent-row, .topic-row, .topicslist-row, .row, li, tr") || link.parentElement;
      var metaEl = region && region.querySelector("time, .topic-author, .topic-time, .lastpost-author, .date");
      var meta = metaEl ? normalizeLabel(metaEl.textContent).slice(0, 80) : "";
      list.push({ href: url, title: title, meta: meta, source: source });
    });
    return list;
  }
  function nativeWidget() {
    var direct = document.querySelector("#recent_topics, #comments_scroll_div, [data-module='recent_topics']");
    if (direct) {
      var items = fromLinks(direct, "a[href*='/t']", "widget");
      if (items.length) return items;
    }
    var modules = document.querySelectorAll(".module, .widget, .module-border, .portal-module");
    for (var i = 0; i < modules.length; i += 1) {
      var heading = modules[i].querySelector(".h3, h2, h3, .module-title");
      if (heading && /últimos temas|ultimos temas|recent topics|latest topics/i.test(heading.textContent || "")) {
        var topics = fromLinks(modules[i], "a[href*='/t']", "widget");
        if (topics.length) return topics;
      }
    }
    return [];
  }
  function draw(items, note) {
    host.replaceChildren();
    if (!items.length) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = "/search?search_id=active_topics";
      link.textContent = "Consultar actividad del foro";
      li.appendChild(link);
      host.appendChild(li);
    }
    items.forEach(function (item) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = item.href;
      link.className = "cw-latest-topic";
      link.textContent = item.title;
      li.appendChild(link);
      if (item.meta) {
        var meta = document.createElement("small");
        meta.className = "cw-latest-meta";
        meta.textContent = item.meta;
        li.appendChild(meta);
      }
      host.appendChild(li);
    });
    var caption = parent.querySelector(".cw-latest-source");
    if (!caption) {
      caption = document.createElement("p");
      caption.className = "cw-latest-source cw-latest-note";
      parent.appendChild(caption);
    }
    caption.textContent = note;
    host.dataset.cwRecentState = items.length ? "ready" : "empty";
  }
  function publicSearch() {
    // Search is same-origin, and respects each visitor's permissions.
    return fetch("/search?search_id=active_topics", { credentials: "same-origin" })
      .then(function (response) {
        if (!response.ok) throw Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var panel = doc.querySelector(".topicslist, .forumbg, #main-content") || doc;
        return fromLinks(panel, "a.topictitle[href], .topic-title-container a[href], a[href*='/t']", "search");
      });
  }
  function mergeTopics(primary, secondary) {
    var out = [];
    var seen = new Set();
    primary.concat(secondary).forEach(function (topic) {
      if (out.length >= LIMIT) return;
      var match = String(topic.href || "").match(/\/t(\d+)/i);
      var id = match ? match[1] : String(topic.href).split("?")[0].split("#")[0];
      if (!seen.has(id)) { seen.add(id); out.push(topic); }
    });
    return out;
  }
  function refresh() {
    if (loading) return;
    loading = true;
    host.setAttribute("aria-busy", "true");
    var nativeItems = nativeWidget();
    var source = nativeItems.length >= LIMIT
      ? Promise.resolve(nativeItems)
      : publicSearch().then(function (searchItems) {
          return mergeTopics(nativeItems, searchItems);
        }).catch(function () {
          // Keep the native widget when the public search cannot be accessed.
          return nativeItems;
        });
    source.then(function (items) {
      var hasNative = items.some(function (item) { return item.source === "widget"; });
      var hasSearch = items.some(function (item) { return item.source === "search"; });
      var note = !items.length
        ? "Sin datos recientes disponibles para esta sesión"
        : hasNative && hasSearch
          ? "Fuentes: widget de Foroactivo y temas activos"
          : hasNative ? "Fuente: módulo Últimos temas de Foroactivo"
          : "Fuente: búsqueda pública de temas activos";
      draw(items.slice(0, LIMIT), note);
    }).catch(function () {
      draw([], "No se pudo cargar la actividad; accede a la búsqueda del foro");
    }).finally(function () {
      loading = false;
      host.removeAttribute("aria-busy");
    });
  }

  var tools = document.createElement("div");
  tools.className = "cw-latest-heading";
  var label = document.createElement("span");
  label.className = "cw-latest-note";
  label.textContent = "Frecuencia del Yermo";
  var refreshButton = document.createElement("button");
  refreshButton.type = "button";
  refreshButton.className = "cw-latest-refresh";
  refreshButton.textContent = "Actualizar";
  refreshButton.setAttribute("aria-label", "Actualizar temas recientes");
  refreshButton.addEventListener("click", refresh);
  tools.appendChild(label);
  tools.appendChild(refreshButton);
  parent.insertBefore(tools, host);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", refresh, { once: true });
  else refresh();
})();