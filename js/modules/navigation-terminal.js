/**
 * CAPITAL WASTELANDS · TERMINAL DE NAVEGACION v0.7
 * GitHub-only enhancement. No Foroactivo template replacements.
 * All navigation targets originate in current native links or same-origin
 * validated URL paths; no network requests and no fabricated forum data.
 */
(function () {
  "use strict";

  if (window.__cwNavigationTerminalV7) return;
  window.__cwNavigationTerminalV7 = true;

  var STORE_ZONES = "cw-terminal-zones-v1";
  var STORE_FAVS = "cw-terminal-favorites-v1";
  var STORE_RECENTS = "cw-terminal-recent-v1";
  var MAX_ZONES = 100;
  var MAX_FAVS = 24;
  var MAX_RECENTS = 12;
  var PREVIEW = /(?:^|\/)preview-terminal\.html$/i.test(location.pathname);
  var state = { mode: "all", term: "", results: [], visible: [], previousFocus: null, isOpen: false };
  var ui = {};
  var categories = {
    home: "Accesos", member: "Accesos", pm: "Accesos", search: "Accesos",
    zone: "Localidades", topic: "Expedientes", saved: "Guardados", recent: "Recientes"
  };

  function ready(fn) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function create(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (typeof text === "string") n.textContent = text;
    return n;
  }
  function normalized(value) {
    var s = String(value || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/\s+/g, " ").trim();
  }
  function safeUrl(value) {
    try {
      var url = new URL(value, location.href);
      if (url.origin !== location.origin) return "";
      if (url.protocol !== "https:" && url.protocol !== "http:") return "";
      if (url.pathname !== "/" && !/^\/(?:f\d+|t\d+|memberlist|privmsg|search|u\d+|profile|post|index|forum)(?:p\d+)?(?:[-/?#]|$)/i.test(url.pathname)) {
        if (!PREVIEW || !/\/preview-(?:forum|topic|profile|members|dispatch|letter|compose|terminal)\.html$/i.test(url.pathname)) return "";
      }
      return url.pathname + url.search + url.hash;
    } catch (error) { return ""; }
  }
  function isZone(url) { return /^\/f\d+(?:p\d+)?(?:[-/?#]|$)/i.test(url); }
  function isTopic(url) { return /^\/t\d+(?:p\d+)?(?:[-/?#]|$)/i.test(url); }
  function isLocation(url) { return isZone(url) || isTopic(url); }
  function dedupId(url) {
    var m = String(url).match(/^\/([ft])(\d+)/i);
    return m ? m[1].toLowerCase() + m[2] : String(url).split("?")[0].split("#")[0];
  }
  function titleText(label, max) {
    var s = String(label || "").replace(/\s+/g, " ").trim();
    if (s.length > max) s = s.slice(0, max - 1).trim() + "…";
    return s;
  }
  function read(key, limit) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(value)) return [];
      var list = [], seen = {};
      value.slice(0, limit * 3).forEach(function (x) {
        if (!x || typeof x !== "object" || typeof x.label !== "string") return;
        var path = safeUrl(x.url);
        if (!path) return;
        var id = dedupId(path);
        if (seen[id]) return;
        seen[id] = true;
        list.push({ url: path, label: titleText(x.label, 105), kind: isZone(path) ? "zone" : isTopic(path) ? "topic" : "link" });
      });
      return list.slice(0, limit);
    } catch (error) { return []; }
  }
  function write(key, items) {
    try {
      localStorage.setItem(key, JSON.stringify(items));
      return true;
    } catch (error) { return false; }
  }
  function pathFromAnchor(a) {
    return safeUrl(a && a.getAttribute("href"));
  }
  function classifyLink(path) {
    if (isZone(path)) return "zone";
    if (isTopic(path)) return "topic";
    return "link";
  }
  function fromDOM() {
    var items = [], seen = {};
    var links = document.querySelectorAll(
      "a.forumtitle, .cw-forum-card a[href*='/f'], a.topictitle, .cw-zone-head h1 a, .cw-topic-banner h1 a"
    );
    Array.prototype.forEach.call(links, function (a) {
      if (items.length >= MAX_ZONES) return;
      if (a.closest("#cw-command-terminal")) return;
      var path = pathFromAnchor(a);
      if (!isLocation(path)) return;
      var label = titleText(a.textContent, 105);
      if (!label || /^\d+$/.test(label)) return;
      var id = dedupId(path);
      if (seen[id]) return;
      seen[id] = true;
      items.push({url:path,label:label,kind:classifyLink(path)});
    });
    return items;
  }
  function fromLegacyMap() {
    var items = [], seen = {};
    try {
      var data = JSON.parse(localStorage.getItem("cwForumMap") || "{}");
      if (!data || Array.isArray(data) || typeof data !== "object") return [];
      Object.keys(data).slice(0, MAX_ZONES).forEach(function (k) {
        var path = safeUrl(data[k]);
        if (!isZone(path)) return;
        var id = dedupId(path);
        if (seen[id]) return;
        seen[id] = true;
        items.push({url:path,label:titleText(k,105),kind:"zone"});
      });
    } catch (error) {}
    return items;
  }
  function merge(primary, secondary, limit) {
    var seen = {}, result = [];
    primary.concat(secondary).forEach(function (item) {
      if (result.length >= limit || !item) return;
      var url = safeUrl(item.url);
      if (!url) return;
      var id = dedupId(url);
      if (seen[id]) return;
      seen[id] = true;
      result.push({url:url,label:titleText(item.label,105),kind:item.kind || classifyLink(url)});
    });
    return result;
  }
  function currentRecord() {
    var path = safeUrl(location.pathname + location.search);
    if (!isLocation(path)) return null;
    var title = document.querySelector(
      "#cw-viewtopic-root .cw-topic-banner h1, #cw-viewforum-root .cw-zone-head h1, .page-title, h1"
    );
    var label = title ? titleText(title.textContent,105) : titleText(document.title,105);
    if (!label) return null;
    return {url:path,label:label,kind:classifyLink(path)};
  }
  function writeRecent() {
    var current = currentRecord();
    if (!current) return;
    write(STORE_RECENTS, merge([current],read(STORE_RECENTS,MAX_RECENTS),MAX_RECENTS));
  }
  function collectKnown() {
    var nativeItems = fromDOM();
    var fromCache = read(STORE_ZONES, MAX_ZONES);
    var legacy = fromLegacyMap();
    var merged = merge(nativeItems,merge(legacy,fromCache,MAX_ZONES),MAX_ZONES);
    // Only retain public forum/topic URLs, never private messages or user profiles.
    merged = merged.filter(function (entry) {return isLocation(entry.url);});
    if (nativeItems.length || legacy.length) write(STORE_ZONES,merged);
    return merged;
  }
  function shortcut(label,href,kind) {
    var url = safeUrl(href);
    return url ? {label:label,url:url,kind:kind || "link"} : null;
  }
  function shortList() {
    var items = PREVIEW ? [
      shortcut("Portada de demostración", "./preview.html", "home"),
      shortcut("Directorio de ejemplo", "./preview-members.html", "member"),
      shortcut("Bandeja de demostración", "./preview-dispatch.html", "pm"),
      shortcut("Explorar una localidad", "./preview-forum.html", "search")
    ].filter(Boolean) : [
      shortcut("Índice principal", "/", "home"),
      shortcut("Directorio de supervivientes", "/memberlist", "member"),
      shortcut("Mensajería privada", "/privmsg?folder=inbox", "pm"),
      shortcut("Búsqueda de Foroactivo", "/search", "search")
    ].filter(Boolean);

    // Additional actions are exposed only when the live page contains their real
    // native URLs and permissions. No links to unauthorized forms are generated.
    var newPost = document.querySelector(
      '#cw-viewforum-root a[href*="mode=newtopic"], a[href*="/post?f="][href*="mode=newtopic"], a[href*="/post?f="]'
    );
    var href = pathFromAnchor(newPost);
    if (href && /^\/post(?:[?/#]|$)/i.test(href))
      items.push({label:"Crear nuevo tema",url:href,kind:"home"});
    return items;
  }
  function previewItems() {
    if (!PREVIEW) return [];
    var list = [];
    document.querySelectorAll("[data-cw-preview-place]").forEach(function (a) {
      var path = pathFromAnchor(a);
      if (path) list.push({
        label:titleText(a.textContent,105),url:path,
        kind:a.getAttribute("data-cw-preview-place") === "topic" ? "topic" : "zone"
      });
    });
    return list;
  }
  function favorites() { return read(STORE_FAVS,MAX_FAVS); }
  function isFavorite(path) {
    return favorites().some(function (x) {return dedupId(x.url) === dedupId(path);});
  }
  function saveFavorite(record) {
    var entry = record || currentRecord();
    if (!entry) return false;
    var all = favorites();
    var key = dedupId(entry.url);
    if (all.some(function (x) {return dedupId(x.url) === key;})) {
      all = all.filter(function (x) {return dedupId(x.url) !== key;});
    } else {
      all = merge([entry], all, MAX_FAVS);
    }
    write(STORE_FAVS,all);
    render();
    updateBookmark();
    return true;
  }
  function findCandidates() {
    var saved = favorites();
    var recent = read(STORE_RECENTS,MAX_RECENTS);
    var known = merge(previewItems(),collectKnown(),MAX_ZONES);
    var all = [];
    if (state.mode === "saved") all = saved;
    else if (state.mode === "recent") all = recent;
    else if (state.mode === "zones") all = known.filter(function (x) {return x.kind === "zone";});
    else all = merge(shortList(),merge(saved,merge(recent,known,MAX_ZONES),MAX_ZONES),MAX_ZONES + 4);
    if (state.term) {
      var term = normalized(state.term);
      all = all.filter(function (x) {
        return normalized(x.label).indexOf(term) >= 0 || normalized(x.url).indexOf(term) >= 0;
      });
    }
    return all.slice(0,50);
  }
  function makeResult(item) {
    var li = create("li","cw-terminal-result");
    var kind = item.kind;
    var icon = create("span","cw-terminal-result-glyph", {
      zone:"⌖",topic:"▤",home:"⌂",member:"♙",pm:"✉",search:"⌕",link:"›"
    }[kind] || "›");
    icon.setAttribute("aria-hidden","true");
    var link = create("a","cw-terminal-result-link");
    link.href = item.url;
    var title = create("strong","",item.label);
    var meta = create("small","",categories[kind] || "Archivo");
    link.appendChild(title);
    link.appendChild(meta);
    var dest = create("span","cw-terminal-result-dest",isZone(item.url) ? "ZONA" :
      isTopic(item.url) ? "TEMA" : "ABRIR");
    dest.setAttribute("aria-hidden","true");
    li.appendChild(icon);
    li.appendChild(link);
    li.appendChild(dest);
    if (isLocation(item.url) || PREVIEW) {
      var fav = create("button","cw-terminal-star",isFavorite(item.url)?"★":"☆");
      fav.type = "button";
      fav.title = isFavorite(item.url) ? "Quitar de guardados" : "Guardar acceso";
      fav.setAttribute("aria-label", fav.title + ": " + item.label);
      fav.setAttribute("aria-pressed",isFavorite(item.url)?"true":"false");
      fav.addEventListener("click",function () { saveFavorite(item); });
      li.appendChild(fav);
    }
    return li;
  }
  function render() {
    if (!ui.results) return;
    ui.results.replaceChildren();
    var list = findCandidates();
    state.visible = list;
    ui.counter.textContent = list.length + " accesos disponibles" +
      (state.mode === "zones" ? " · únicamente localidades" : "");
    if (!list.length) {
      var empty = create("li","cw-terminal-no-results",state.term ?
        "No hay enlaces coincidentes. Prueba otro nombre o abre la búsqueda del foro." :
        state.mode === "zones" ? "Aún no se han registrado localidades. Visita el índice para identificarlas." :
        state.mode === "saved" ? "Todavía no has guardado expedientes o localidades." :
        "No existen accesos recientes en este navegador.");
      ui.results.appendChild(empty);
    } else list.forEach(function (item) { ui.results.appendChild(makeResult(item)); });
    Array.prototype.forEach.call(ui.tabs.querySelectorAll("[data-cw-terminal-tab]"),function (button) {
      var active=button.getAttribute("data-cw-terminal-tab") === state.mode;
      button.classList.toggle("is-active",active);
      button.setAttribute("aria-selected",active?"true":"false");
      button.setAttribute("tabindex","0");
    });
  }
  function updateBookmark() {
    if (!ui.bookmark) return;
    var current = currentRecord();
    if (!current) {
      ui.bookmark.hidden = true;
      return;
    }
    ui.bookmark.hidden = false;
    var saved = isFavorite(current.url);
    ui.bookmark.textContent = saved ? "★ Guardado" : "☆ Guardar página";
    ui.bookmark.setAttribute("aria-pressed",saved?"true":"false");
  }
  function focusables() {
    return Array.prototype.filter.call(
      ui.overlay.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex="0"]'),
      function (node) {
        return !node.hidden && !node.closest("[hidden]") &&
          node.getAttribute("tabindex") !== "-1" &&
          window.getComputedStyle(node).visibility !== "hidden";
      }
    );
  }
  function open() {
    if (state.isOpen) return;
    state.isOpen = true;
    state.previousFocus = document.activeElement;
    ui.overlay.hidden = false;
    document.body.classList.add("cw-terminal-open");
    ui.launcher.setAttribute("aria-expanded","true");
    state.mode = "all";
    state.term = "";
    ui.search.value = "";
    render();
    updateBookmark();
    ui.search.focus();
  }
  function close() {
    if (!state.isOpen) return;
    state.isOpen = false;
    ui.overlay.hidden = true;
    document.body.classList.remove("cw-terminal-open");
    ui.launcher.setAttribute("aria-expanded","false");
    var prior = state.previousFocus;
    if (prior && document.contains(prior) && typeof prior.focus === "function")
      prior.focus();
    else ui.launcher.focus();
  }
  function toggle() {state.isOpen ? close() : open();}
  function onKeyDown(event) {
    var element = document.activeElement;
    var editing = element && (element.matches("input,textarea,select") || element.isContentEditable ||
      (element.closest && element.closest('[contenteditable="true"],.sceditor-container')));
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !editing) {
      event.preventDefault();toggle();return;
    }
    if (event.key === "/" && !event.altKey && !event.metaKey && !event.ctrlKey &&
        !editing && !state.isOpen) {
      event.preventDefault();open();return;
    }
    if (!state.isOpen) return;
    if (event.key === "Escape") {event.preventDefault();close();return;}
    if (event.key === "Tab") {
      var items=focusables(),first=items[0],last=items[items.length-1];
      if (!items.length) {event.preventDefault();ui.search.focus();return;}
      if (!ui.overlay.contains(document.activeElement)) {
        event.preventDefault();first.focus();return;
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();first.focus();
      }
    }
    if (event.key === "Enter" && document.activeElement === ui.search && state.visible.length) {
      event.preventDefault();
      var url=safeUrl(state.visible[0].url);
      if (url) location.assign(url);
    }
  }
  function makeUI() {
    ui.launcher = create("button","cw-terminal-launcher");
    ui.launcher.id = "cw-terminal-launcher";
    ui.launcher.type = "button";
    ui.launcher.setAttribute("aria-haspopup","dialog");
    ui.launcher.setAttribute("aria-controls","cw-command-terminal");
    ui.launcher.setAttribute("aria-expanded","false");
    ui.launcher.title="Abrir terminal de navegación (Ctrl+K)";
    ui.launcher.appendChild(create("span","cw-terminal-launcher-symbol","⌖"));
    ui.launcher.appendChild(create("span","cw-terminal-launcher-label","TERMINAL"));
    ui.launcher.addEventListener("click",toggle);

    ui.overlay = create("div","cw-terminal-backdrop");
    ui.overlay.id = "cw-command-terminal";
    ui.overlay.hidden = true;
    ui.overlay.addEventListener("mousedown",function(event) {
      if (event.target===ui.overlay) close();
    });
    var dialog = create("section","cw-terminal-panel");
    dialog.setAttribute("role","dialog");
    dialog.setAttribute("aria-modal","true");
    dialog.setAttribute("aria-labelledby","cw-terminal-heading");
    dialog.setAttribute("aria-describedby","cw-terminal-intro");
    var top = create("header","cw-terminal-top");
    var mark = create("div","cw-terminal-crest");
    mark.setAttribute("aria-hidden","true");
    var heading = create("div","cw-terminal-heading");
    heading.appendChild(create("span","cw-terminal-kicker","RobCo · Interfaz civil de acceso"));
    var h2 = create("h2","","Terminal de navegación");
    h2.id = "cw-terminal-heading";
    heading.appendChild(h2);
    var description = create("p","","Accede a localidades, expedientes y archivos registrados en el foro.");
    description.id = "cw-terminal-intro";
    heading.appendChild(description);
    ui.close = create("button","cw-terminal-close","×");
    ui.close.type="button";
    ui.close.setAttribute("aria-label","Cerrar terminal");
    ui.close.addEventListener("click",close);
    top.appendChild(mark);
    top.appendChild(heading);
    top.appendChild(ui.close);

    var searchRow = create("div","cw-terminal-search-row");
    var label = create("label","cw-terminal-search-label","BUSCAR EN LOS ARCHIVOS DISPONIBLES");
    label.setAttribute("for","cw-terminal-search");
    ui.search = create("input","cw-terminal-search");
    ui.search.type="search";
    ui.search.id="cw-terminal-search";
    ui.search.placeholder="Ej.: Megaton, transmisiones, expediente…";
    ui.search.autocomplete="off";
    ui.search.setAttribute("aria-controls","cw-terminal-results");
    ui.search.addEventListener("input",function () {
      state.term=ui.search.value;
      render();
    });
    searchRow.appendChild(label);
    searchRow.appendChild(ui.search);

    ui.tabs = create("div","cw-terminal-tabs");
    ui.tabs.setAttribute("role","tablist");
    ui.tabs.setAttribute("aria-label","Filtrar accesos");
    [["all","Todo"],["zones","Localidades"],["saved","Guardados"],["recent","Recientes"]].forEach(function (pair) {
      var button = create("button","cw-terminal-tab",pair[1]);
      button.type="button";
      button.setAttribute("role","tab");
      button.setAttribute("data-cw-terminal-tab",pair[0]);
      button.addEventListener("click",function() {
        state.mode=pair[0];render();
      });
      ui.tabs.appendChild(button);
    });

    var controls = create("div","cw-terminal-controls");
    ui.bookmark = create("button","cw-terminal-bookmark");
    ui.bookmark.type="button";
    ui.bookmark.addEventListener("click",function(){saveFavorite();});
    ui.counter = create("span","cw-terminal-counter","");
    ui.counter.setAttribute("aria-live","polite");
    controls.appendChild(ui.bookmark);
    controls.appendChild(ui.counter);

    var scroll = create("div","cw-terminal-scroll");
    ui.results = create("ul","cw-terminal-results");
    ui.results.id="cw-terminal-results";
    ui.results.setAttribute("aria-label","Enlaces disponibles");
    scroll.appendChild(ui.results);

    var bottom = create("footer","cw-terminal-foot");
    bottom.appendChild(create("span","","↵ Abrir primero"));
    bottom.appendChild(create("span","","ESC Cerrar"));
    bottom.appendChild(create("span","","Ctrl+K Terminal"));
    var live = create("span","cw-terminal-local-note","Accesos personales guardados solo en este navegador");
    live.setAttribute("role","note");

    dialog.appendChild(top);
    dialog.appendChild(searchRow);
    dialog.appendChild(ui.tabs);
    dialog.appendChild(controls);
    dialog.appendChild(scroll);
    dialog.appendChild(bottom);
    dialog.appendChild(live);
    ui.overlay.appendChild(dialog);
    document.body.appendChild(ui.launcher);
    document.body.appendChild(ui.overlay);
  }
  function init() {
    if (!document.body || document.querySelector("#cw-terminal-launcher")) return;
    writeRecent();
    collectKnown();
    makeUI();
    render();
    updateBookmark();
    document.addEventListener("keydown",onKeyDown);
    document.dispatchEvent(new CustomEvent("cw:terminal-ready", {detail:{version:"0.7.0"}}));
  }
  ready(init);
})();