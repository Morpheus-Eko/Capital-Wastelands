(function () {
  "use strict";

  var CONFIG = {
    stylePage: "/h2-estilos-1",
    forumBase: window.location.origin,
    forumHome: window.location.origin + "/forum",
    siteName: "Capital Wastelands RPG Foro Rol",
    siteTagline: "Foro de rol narrativo // Senal principal del Yermo Capital",
    guestAvatar: "https://i.pinimg.com/736x/38/79/c9/3879c9ac6f176e09e9d6d937db809821.jpg",
    radioImage: "https://i.pinimg.com/736x/30/cc/bd/30ccbd7e63eb7d88535a29bd9b2bb037.jpg",
    admins: [
      { id: 1, name: "Administracion", role: "Supervision del Yermo", image: "https://i.pinimg.com/1200x/c7/4e/bf/c74ebf701c2378defadf49d257cb30bb.jpg" },
      { id: 2, name: "Narracion", role: "Control de misiones", image: "https://i.pinimg.com/736x/db/83/d3/db83d34b7606cd66da1bf25f05261d6d.jpg" },
      { id: 3, name: "Moderacion", role: "Orden y reportes", image: "https://i.pinimg.com/736x/7d/7c/6c/7d7c6c0daa62f4319f293955b7862b74.jpg" },
      { id: 4, name: "Radio", role: "Senal GNR", image: "https://i.pinimg.com/736x/90/28/38/9028382e234ab79a880fe68b80c43273.jpg" }
    ],
    forumImages: [
      ["reglamento", "https://i.pinimg.com/736x/8e/62/27/8e6227403981c52aa20a2a56880b9637.jpg"],
      ["ambientacion", "https://i.pinimg.com/1200x/35/6b/fa/356bfa2ca84ca3635978ad2707d64dbc.jpg"],
      ["zona de contencion", "https://i.pinimg.com/736x/33/27/00/332700ab41a2d0cd48b74c5f259e6ec4.jpg"],
      ["razas", "https://i.pinimg.com/736x/c2/b3/fe/c2b3fea82f11d827dabbaedfaf257c8e.jpg"],
      ["holocintas", "https://i.pinimg.com/736x/67/09/ca/6709ca3aa8d3ccd795c577afbc1b545e.jpg"],
      ["s.p.e.c.i.a.l", "https://i.pinimg.com/736x/61/97/d2/6197d2126786253a6fa582ee7e2271e1.jpg"],
      ["special", "https://i.pinimg.com/736x/61/97/d2/6197d2126786253a6fa582ee7e2271e1.jpg"],
      ["sistemas", "https://i.pinimg.com/1200x/1e/4a/da/1e4ada714cbac71b8605c7d4189a9100.jpg"],
      ["registro unico", "https://i.pinimg.com/736x/40/ef/3b/40ef3bae2c296aa83913d272e8c2b767.jpg"],
      ["eventos", "https://i.pinimg.com/1200x/67/8b/c7/678bc7485c8306b7b750900e8360f147.jpg"],
      ["mercado negro", "https://i.pinimg.com/736x/47/61/00/476100873c2b4d63bdfeb862a63a0d29.jpg"],
      ["mercado", "https://i.pinimg.com/736x/b4/82/fa/b482fa1f137d437621f82a92a36148af.jpg"],
      ["looteo", "https://i.pinimg.com/736x/89/f5/5c/89f55c1aaa373ccc59b7a438c5f1aa8b.jpg"],
      ["taller", "https://i.pinimg.com/736x/9c/b7/10/9cb710df9ad4a06e70b031009a8141ce.jpg"],
      ["mascotas", "https://i.pinimg.com/1200x/90/94/13/90941353bf8fed2a0941eae621adfa34.jpg"],
      ["refugios", "https://i.pinimg.com/736x/8d/ad/a8/8dada8a8a36ea3a9d4051f64bed0de71.jpg"],
      ["hermandad", "https://i.pinimg.com/736x/b2/9d/10/b29d10dd9cb31e8509246024b63a780a.jpg"],
      ["enclave", "https://i.pinimg.com/1200x/6a/c4/e1/6ac4e1a7473ea59fb248a246547f044e.jpg"],
      ["ferrocarril", "https://i.pinimg.com/736x/88/61/21/886121b984766271832bb0eb446e33a6.jpg"],
      ["vault", "https://i.pinimg.com/736x/9c/52/d4/9c52d4d18ffeb9331e0cee79ebb472f1.jpg"],
      ["mapa", "https://i.pinimg.com/736x/9b/e4/83/9be483c3fcdcb67d49d753a6e09e1af9.jpg"],
      ["megaton", "https://i.pinimg.com/1200x/c6/37/9f/c6379f9368552a303a645baa56cfcb08.jpg"],
      ["rivet city", "https://i.pinimg.com/736x/a4/16/f2/a416f2787f8845e6b927b3d60343d3be.jpg"],
      ["paradise falls", "https://i.pinimg.com/736x/f9/25/b5/f925b5a9b898ed8feaaf9103ecce7b3e.jpg"],
      ["capitolio", "https://i.pinimg.com/1200x/d9/63/29/d963296a6690b123be8dd416097a1d94.jpg"],
      ["little lamplight", "https://i.pinimg.com/1200x/c2/cb/c7/c2cbc79b61832ee397a1eed6445b33bf.jpg"],
      ["naturales", "https://i.pinimg.com/736x/b7/82/da/b782dac5851cec46fd6eaae1d5dc012c.jpg"],
      ["subterraneo", "https://i.pinimg.com/736x/ab/fe/32/abfe32976fc0f21a1cef532d5f9af675.jpg"],
      ["carreteras", "https://i.pinimg.com/1200x/be/a3/0f/bea30f1b7313b73eeaa4af22112923d5.jpg"],
      ["ruinas", "https://i.pinimg.com/736x/a1/f5/45/a1f545dd2f9f92d5bbcc9c65ea576380.jpg"],
      ["inexploradas", "https://i.pinimg.com/736x/f9/85/52/f98552bd1647d4dab44a2ad45f9ee93d.jpg"],
      ["buzon", "https://i.pinimg.com/736x/65/f6/d6/65f6d6ff968ac222644f22a05606942e.jpg"],
      ["noticias", "https://i.pinimg.com/736x/e4/b7/1f/e4b71f44eb2331676dd823d9bb603a32.jpg"],
      ["ocio", "https://i.pinimg.com/736x/35/04/27/350427ab593bc3aacd847b46068cf0d8.jpg"],
      ["graficos", "https://i.pinimg.com/1200x/c9/17/ab/c917ab359c650390a0983b8558bb1bce.jpg"],
      ["afiliaciones", "https://i.pinimg.com/736x/15/d2/d0/15d2d0a62c835c17a2833b9eec69c600.jpg"]
    ]
  };

  function ready(fn) {
    if (document.readyState === "complete" || document.readyState === "interactive") setTimeout(fn, 1);
    else if (document.addEventListener) document.addEventListener("DOMContentLoaded", fn, false);
    else window.attachEvent("onload", fn);
  }

  function q(selector, root) { return (root || document).querySelector(selector); }
  function qa(selector, root) { return (root || document).querySelectorAll(selector); }
  function on(node, eventName, handler) {
    if (!node) return;
    if (node.addEventListener) node.addEventListener(eventName, handler, false);
    else if (node.attachEvent) node.attachEvent("on" + eventName, handler);
  }
  function addClass(node, name) {
    if (!node) return;
    if (node.classList) node.classList.add(name);
    else if ((" " + node.className + " ").indexOf(" " + name + " ") < 0) node.className += " " + name;
  }
  function setText(node, value) {
    if (!node) return;
    if (typeof node.textContent !== "undefined") node.textContent = value;
    else node.innerText = value;
  }
  function trim(value) { return String(value || "").replace(/^\s+|\s+$/g, ""); }
  function norm(value) {
    var text = trim(value).toLowerCase();
    if (text.normalize) text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return text.replace(/[^a-z0-9]+/g, " ").replace(/^\s+|\s+$/g, "");
  }
  function escapeHtml(value) {
    return String(value || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function absoluteUrl(url) {
    var a = document.createElement("a");
    a.href = url || "/";
    return a.href;
  }
  function forumUrl(path) { return CONFIG.forumBase + (path.charAt(0) === "/" ? path : "/" + path); }
  function homeUrl() { return CONFIG.forumHome; }

  function status(message, isError) {
    var node = q("#cw-skin-status");
    if (!node) {
      node = document.createElement("div");
      node.id = "cw-skin-status";
      document.body.appendChild(node);
    }
    setText(node, message);
    node.className = isError ? "is-error" : "";
    if (!isError && message === "Skin lista") addClass(node, "is-ready");
  }

  function extractCss(html) {
    var parser = new DOMParser();
    var parsed = parser.parseFromString(String(html || ""), "text/html");
    var source = parsed.querySelector('script#cw-global-css[type="text/plain"]');
    return source ? source.textContent.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n") : "";
  }

  function splitCss(css, maxLength) {
    var chunks = [], start = 0, lastBoundary = 0, depth = 0;
    var quote = "", comment = false, escaped = false, i, chr, next;
    for (i = 0; i < css.length; i += 1) {
      chr = css.charAt(i);
      next = css.charAt(i + 1);
      if (comment) {
        if (chr === "*" && next === "/") { comment = false; i += 1; }
        continue;
      }
      if (quote) {
        if (escaped) escaped = false;
        else if (chr === "\\") escaped = true;
        else if (chr === quote) quote = "";
        continue;
      }
      if (chr === "/" && next === "*") { comment = true; i += 1; continue; }
      if (chr === '"' || chr === "'") { quote = chr; continue; }
      if (chr === "{") depth += 1;
      else if (chr === "}") {
        depth -= 1;
        if (depth === 0) {
          lastBoundary = i + 1;
          if (lastBoundary - start >= maxLength) {
            chunks.push(css.slice(start, lastBoundary));
            start = lastBoundary;
          }
        }
      }
    }
    if (start < css.length) chunks.push(css.slice(start));
    return chunks;
  }

  function injectCss(css) {
    if (!css || css.indexOf("--cw-bg") < 0) return false;
    var old = qa('style[data-cw-global-style="true"], #cw-global-style');
    var head = document.getElementsByTagName("head")[0];
    var fragment = document.createDocumentFragment();
    var chunks = splitCss(css, 12000);
    var i, style;
    for (i = 0; i < old.length; i += 1) {
      if (old[i].parentNode) old[i].parentNode.removeChild(old[i]);
    }
    for (i = 0; i < chunks.length; i += 1) {
      style = document.createElement("style");
      if (i === 0) style.id = "cw-global-style";
      style.type = "text/css";
      style.setAttribute("data-cw-global-style", "true");
      style.appendChild(document.createTextNode(chunks[i]));
      fragment.appendChild(style);
    }
    head.appendChild(fragment);
    return true;
  }

  function loadStyles(done) {
    if (q("#cw-global-style")) { done(true); return; }
    status("Cargando interfaz", false);
    fetch(CONFIG.stylePage + (CONFIG.stylePage.indexOf("?") > -1 ? "&" : "?") + "v=1.6.4", {
      credentials: "same-origin"
    })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(function (html) {
        if (!injectCss(extractCss(html))) throw new Error("CSS global ausente o invalido");
        done(true);
      })
      .catch(function () {
        status("No se pudo cargar " + CONFIG.stylePage, true);
        done(false);
      });
  }

  function pageKind() {
    var path = location.pathname.toLowerCase();
    if (q("#cw-index-root") || path === "/" || path === "/index" || path === "/forum") return "index";
    if (q("#cw-viewtopic-root") || /^\/t\d+/.test(path)) return "topic";
    if (q("#cw-viewforum-root") || /^\/f\d+/.test(path)) return "forum";
    if (q("#cw-memberlist-root") || path.indexOf("memberlist") > -1) return "members";
    if (q("#cw-profile-root") || /^\/u\d+/.test(path)) return "profile";
    if (q("#cw-pm-root") || path.indexOf("privmsg") > -1) return "messages";
    if (q("#cw-rpg-root") || path.indexOf("rpg_sheet") > -1) return "inventory";
    if (q("#cw-posting-root") || path.indexOf("/post") === 0 || q('form[name="post"][action*="post"]')) return "posting";
    return "page";
  }

  function createGlobalHeader() {
    if (q("#cw-global-header")) return;
    var host = q("#page-body") || q("#main-content") || document.body;
    var node = document.createElement("header");
    node.id = "cw-global-header";
    node.innerHTML =
      '<a class="cw-home-banner cw-frame cw-screen-lines" href="' + homeUrl() + '" data-cw-home title="Ir al indice">' +
        '<span class="cw-home-device" aria-hidden="true"></span>' +
        '<span class="cw-home-copy"><span class="cw-kicker">Pip-Boy 3000 // Yermo Capital</span><h1>' + escapeHtml(CONFIG.siteName) + '</h1><p>' + escapeHtml(CONFIG.siteTagline) + '</p></span>' +
        '<span class="cw-radial" aria-hidden="true"></span>' +
      '</a>' +
      '<nav class="cw-global-nav cw-frame" aria-label="Navegacion principal">' +
        navKey(homeUrl(), "Indice", "Indice") +
        navKey(forumUrl("/memberlist"), "Miembros", "Miembros") +
        accountNavKey() +
        navKey(forumUrl("/profile?mode=editprofile"), "Perfil", "Perfil") +
        navKey(forumUrl("/privmsg?folder=inbox"), "Mensajeria", "Mensajes") +
        navKey(forumUrl("/search"), "Busqueda", "Buscar") +
        navKey(forumUrl("/f13-reglamento"), "Normas", "Normas") +
        navKey(forumUrl("/f13-reglamento"), "Guia", "Guia", "Reglamento") +
        navKey(forumUrl("/f53-galaxy-news-radio"), "Radio", "Radio") +
      '</nav>';
    if (host.firstChild) host.insertBefore(node, host.firstChild);
    else host.appendChild(node);
  }

  function navKey(href, label, shortLabel, target) {
    return '<a class="cw-nav-key" href="' + href + '" title="' + label + '"' + (target ? ' data-cw-target="' + target + '"' : '') + '><span>' + shortLabel + '</span></a>';
  }

  function accountNavKey() {
    var logout = q('a[href*="logout"], a[href*="mode=logout"]');
    if (logout) return navKey(logout.href, "Desconectarse", "Salir");
    var login = q('a[href*="/login"], a[href*="login.forum"]');
    return navKey(login ? login.href : forumUrl("/login"), "Conectarse o registrarse", "Acceso");
  }

  function createFloatStack() {
    if (q("#cw-float-stack")) return;
    var node = document.createElement("div");
    node.id = "cw-float-stack";
    node.className = "cw-float-stack";
    node.innerHTML =
      '<div class="cw-float-pager"><button type="button" data-cw-page="top" title="Subir">UP</button><button type="button" data-cw-page="bottom" title="Bajar">DN</button></div>' +
      '<a class="cw-float-radio" href="' + forumUrl("/f53-galaxy-news-radio") + '" title="Galaxy News Radio">GNR</a>';
    document.body.appendChild(node);
    var adminLink = q('a[href*="/admin/index.forum"], a[href^="/admin"]');
    if (adminLink) {
      var adminButton = document.createElement("a");
      adminButton.className = "cw-float-admin";
      adminButton.href = adminLink.href;
      adminButton.textContent = "Panel admin";
      adminButton.title = "Abrir el panel de administracion";
      node.insertBefore(adminButton, node.firstChild);
    }
    on(q('[data-cw-page="top"]', node), "click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    on(q('[data-cw-page="bottom"]', node), "click", function () { window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); });
  }

  function collectForumMap() {
    var links = qa("a.forumtitle, .cw-forum-card a[href*='/f']");
    var map = {};
    var i, key, href;
    for (i = 0; i < links.length; i += 1) {
      key = norm(links[i].textContent || links[i].innerText);
      href = links[i].getAttribute("href");
      if (key && href && !map[key]) map[key] = absoluteUrl(href);
    }
    try {
      if (Object.keys(map).length) localStorage.setItem("cwForumMap", JSON.stringify(map));
      else map = JSON.parse(localStorage.getItem("cwForumMap") || "{}");
    } catch (ignore) {}
    return map;
  }

  function bestTarget(map, wanted) {
    var target = norm(wanted), key;
    if (!target) return "";
    if (map[target]) return map[target];
    for (key in map) {
      if (map.hasOwnProperty(key) && (key.indexOf(target) > -1 || target.indexOf(key) > -1)) return map[key];
    }
    return "";
  }

  function resolveTargets(map) {
    var nodes = qa("[data-cw-target]"), i, href;
    for (i = 0; i < nodes.length; i += 1) {
      href = bestTarget(map, nodes[i].getAttribute("data-cw-target"));
      if (href) nodes[i].setAttribute("href", href);
    }
  }

  function collectMapFrom(root) {
    var links = qa("a.forumtitle, .cw-forum-card a[href*='/f']", root);
    var map = {}, i, key, href;
    for (i = 0; i < links.length; i += 1) {
      key = norm(links[i].textContent || links[i].innerText);
      href = links[i].getAttribute("href");
      if (key && href && !map[key]) map[key] = absoluteUrl(href);
    }
    return map;
  }

  function hydrateForumMap(currentMap) {
    resolveTargets(currentMap);
    if (pageKind() === "index" || Object.keys(currentMap).length > 12) return;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", homeUrl(), true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4 || xhr.status < 200 || xhr.status >= 400) return;
      var doc = document.implementation.createHTMLDocument("");
      doc.documentElement.innerHTML = xhr.responseText;
      var remoteMap = collectMapFrom(doc), key;
      for (key in currentMap) if (currentMap.hasOwnProperty(key) && !remoteMap[key]) remoteMap[key] = currentMap[key];
      try { localStorage.setItem("cwForumMap", JSON.stringify(remoteMap)); } catch (ignore) {}
      resolveTargets(remoteMap);
    };
    xhr.send(null);
  }

  function toneFor(text) {
    text = norm(text);
    if (/admin/.test(text)) return "admin";
    if (/comunidad|aviso|noticia/.test(text)) return "community";
    if (/registro|norma|sistema|special|s p e c i a l/.test(text)) return "records";
    if (/mercado|caravana|comercio|loot|taller/.test(text)) return "trade";
    if (/refugio|faccion|hermandad|enclave|ferrocarril|vault/.test(text)) return "vault";
    if (/inexplor|peligro|radioactiv|roja/.test(text)) return "danger";
    if (/rol|megaton|rivet|capitolio|lamplight|paradise|mundo|mapa/.test(text)) return "role";
    if (/off|ocio|grafico|afiliacion/.test(text)) return "offrol";
    return "world";
  }

  function imageFor(text) {
    text = norm(text);
    var i;
    for (i = 0; i < CONFIG.forumImages.length; i += 1) {
      if (text.indexOf(norm(CONFIG.forumImages[i][0])) > -1) return CONFIG.forumImages[i][1];
    }
    return "https://i.pinimg.com/736x/88/0e/18/880e18f89d2700a9f839a642af4dc75d.jpg";
  }

  function decorateBoard() {
    var categories = qa(".cw-category"), i, title, cards, j, name, img, imageUrl;
    for (i = 0; i < categories.length; i += 1) {
      title = q("h2", categories[i]);
      categories[i].setAttribute("data-tone", toneFor(title ? title.textContent : ""));
      cards = qa(".cw-forum-card", categories[i]);
      for (j = 0; j < cards.length; j += 1) {
        name = q(".forumtitle", cards[j]);
        img = q(".cw-forum-media img", cards[j]);
        if (name) {
          imageUrl = imageFor(name.textContent);
          cards[j].style.setProperty("--cw-forum-image", 'url("' + imageUrl + '")');
          if (img) img.setAttribute("src", imageUrl);
        }
      }
    }
  }

  function fillLatestTopics() {
    if (window.CW_USE_RECENT_V2) return;
    var hosts = qa("[data-cw-latest-side]");
    if (!hosts.length) return;
    var links = qa(".cw-forum-last a[href*='/t'], .lastpost a[href*='/t']");
    var used = {}, entries = [];
    function topicContainer(node) {
      var current = node;
      while (current && current !== document.body) {
        var className = " " + String(current.className || "") + " ";
        if (/ cw-forum-last | lastpost | topic-row | topicslist-row | row /.test(className) || current.tagName === "TR") return current;
        current = current.parentNode;
      }
      return node.parentNode;
    }
    function entryMeta(link, label) {
      var container = topicContainer(link), authorNode, timeNode, author = "", when = "", raw, anchors, k;
      if (!container) return "";
      authorNode = q(".author, .topic-author, .lastpost-author, [data-author]", container);
      timeNode = q("time, .topic-time, .lastpost-time, .date", container);
      if (authorNode) author = trim(authorNode.textContent || authorNode.innerText);
      if (!author) {
        anchors = qa("a", container);
        for (k = anchors.length - 1; k >= 0; k -= 1) {
          if (anchors[k] !== link && anchors[k].getAttribute("href") && anchors[k].getAttribute("href").indexOf("/u") > -1) {
            author = trim(anchors[k].textContent || anchors[k].innerText);
            break;
          }
        }
      }
      if (timeNode) when = trim(timeNode.textContent || timeNode.innerText);
      if (!when) {
        raw = trim((container.textContent || container.innerText || "").replace(/\s+/g, " "));
        if (label) raw = trim(raw.replace(label, ""));
        if (author) raw = trim(raw.replace(author, ""));
        raw = raw.replace(/^[\s,·|\-]+|[\s,·|\-]+$/g, "");
        if (raw.length > 80) raw = raw.slice(0, 77) + "...";
        when = raw;
      }
      return (author ? "Por " + author : "") + (author && when ? " · " : "") + when;
    }
    function add(source) {
      var key, textValue, j;
      for (j = 0; j < source.length && entries.length < 8; j += 1) {
        key = source[j].getAttribute("href");
        textValue = trim(source[j].textContent || source[j].innerText);
        if (!key || !textValue || used[key]) continue;
        used[key] = true;
        entries.push({ href: key, label: textValue, meta: entryMeta(source[j], textValue) });
      }
    }
    function render() {
      var value = "", i, j;
      for (i = 0; i < entries.length; i += 1) {
        value += '<li><a class="cw-latest-topic" href="' + escapeHtml(entries[i].href) + '">' + escapeHtml(entries[i].label) + '</a>' +
          (entries[i].meta ? '<small class="cw-latest-meta">' + escapeHtml(entries[i].meta) + '</small>' : '') + '</li>';
      }
      if (!value) value = '<li><a href="/search?search_id=newposts">No hay transmisiones recientes.</a></li>';
      for (j = 0; j < hosts.length; j += 1) hosts[j].innerHTML = value;
    }
    add(links);
    render();
    if (entries.length >= 8) return;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "/search?search_id=newposts", true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4 || xhr.status < 200 || xhr.status >= 400) return;
      var doc = document.implementation.createHTMLDocument("");
      doc.documentElement.innerHTML = xhr.responseText;
      add(doc.querySelectorAll("a.topictitle, a[href*='/t']"));
      render();
    };
    xhr.send(null);
  }

  function initCarousel() {
    var viewport = q("[data-cw-carousel-viewport]"), track = q("[data-cw-carousel-track]");
    if (!viewport || !track) return;
    var cards = qa(".cw-search-card", track), index = 0, visible = 3, timer;
    function countVisible() {
      visible = window.innerWidth < 620 ? 1 : (window.innerWidth < 900 ? 2 : 3);
    }
    function move(next) {
      countVisible();
      var max = Math.max(0, cards.length - visible);
      index = Math.max(0, Math.min(max, next));
      var card = cards[0];
      if (!card) return;
      var gap = 12;
      track.style.transform = "translateX(-" + ((card.offsetWidth + gap) * index) + "px)";
    }
    function cycle() { move(index >= Math.max(0, cards.length - visible) ? 0 : index + 1); }
    on(q("[data-cw-carousel-prev]"), "click", function () { move(index - 1); });
    on(q("[data-cw-carousel-next]"), "click", function () { move(index + 1); });
    on(window, "resize", function () { move(index); });
    timer = setInterval(cycle, 6500);
    on(viewport, "mouseenter", function () { clearInterval(timer); });
    on(viewport, "mouseleave", function () { timer = setInterval(cycle, 6500); });
  }

  function initDock() {
    var panel = q("[data-cw-dock-scroll]"), up = q("[data-cw-dock-up]"), down = q("[data-cw-dock-down]");
    if (!panel) return;
    on(up, "click", function () { panel.scrollTop = Math.max(0, panel.scrollTop - 240); });
    on(down, "click", function () { panel.scrollTop += 240; });
  }

  function userData() {
    var data = { id: 0, name: "Visitante", avatar: "" };
    var u = window._userdata || {};
    data.id = parseInt(u.user_id || u.userid || 0, 10) || 0;
    data.name = u.username || u.user_name || data.name;
    if (u.avatar) {
      var box = document.createElement("div");
      box.innerHTML = u.avatar;
      var img = q("img", box);
      if (img) data.avatar = img.getAttribute("src") || "";
      else if (/^(?:https?:)?\/\//i.test(String(u.avatar))) data.avatar = String(u.avatar);
    }
    if (!data.id) {
      var profile = q("#fa_usermenu a[href^='/u'], a[href^='/u'][title*='perfil'], a[href^='/u'][title*='Profile']");
      if (profile) {
        var match = profile.getAttribute("href").match(/\/u(\d+)/);
        if (match) data.id = parseInt(match[1], 10);
        if (trim(profile.textContent || profile.innerText)) data.name = trim(profile.textContent || profile.innerText);
      }
    }
    if (!data.avatar) {
      var localImg = q("#fa_usermenu img, .fa_avatar img");
      if (localImg) data.avatar = localImg.getAttribute("src") || "";
    }
    return data;
  }

  function applyUser(data) {
    var names = qa("[data-cw-user-name]"), avatars = qa("[data-cw-user-avatar]"), links = qa("[data-cw-user-profile]"), i;
    for (i = 0; i < names.length; i += 1) setText(names[i], data.name);
    for (i = 0; i < avatars.length; i += 1) avatars[i].setAttribute("src", data.avatar || CONFIG.guestAvatar);
    for (i = 0; i < links.length; i += 1) links[i].setAttribute("href", data.id ? "/u" + data.id : "/login");
  }

  function hydrateUserCard() {
    var data = userData();
    applyUser(data);
    if (!data.id) return;
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "/u" + data.id, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4 || xhr.status < 200 || xhr.status >= 400) return;
      var doc = document.implementation.createHTMLDocument("");
      doc.documentElement.innerHTML = xhr.responseText;
      var img = doc.querySelector(".cw-profile-photo img, .postprofile-avatar img, #profile-advanced-right img, img[alt*='Avatar'], .module img");
      if (img && img.getAttribute("src")) {
        data.avatar = absoluteUrl(img.getAttribute("src"));
        applyUser(data);
      }
    };
    xhr.send(null);
  }

  function populateAdmins() {
    var host = q("[data-cw-admins]");
    if (!host || host.getAttribute("data-ready")) return;
    var html = "", i, item;
    for (i = 0; i < CONFIG.admins.length; i += 1) {
      item = CONFIG.admins[i];
      html += '<a class="cw-admin-card" href="/u' + item.id + '"><img src="' + item.image + '" alt=""><span><strong>' + escapeHtml(item.name) + '</strong><small>' + escapeHtml(item.role) + '</small></span></a>';
    }
    host.innerHTML = html;
    host.setAttribute("data-ready", "1");
  }

  function fillSpecials() {
    var cells = qa("[data-cw-special]"), rows, i, j, label, value, key, output;
    if (!cells.length) return;
    rows = qa("#cw-profile-root dl");
    for (i = 0; i < cells.length; i += 1) {
      key = norm(cells[i].getAttribute("data-cw-special"));
      output = q("strong", cells[i]);
      for (j = 0; j < rows.length; j += 1) {
        label = q("dt", rows[j]);
        value = q("dd", rows[j]);
        if (label && value && norm(label.textContent).indexOf(key) > -1) {
          setText(output, trim(value.textContent) || "-");
          break;
        }
      }
    }
  }

  function fieldText(node) {
    if (!node) return "";
    var holder = document.createElement("div");
    holder.innerHTML = String(node.innerHTML || "").replace(/<br\s*\/?\s*>/gi, "\n");
    return trim(holder.textContent || holder.innerText || "");
  }

  function mergeFields(target, source) {
    var key;
    for (key in source) if (source.hasOwnProperty(key) && source[key] && !target[key]) target[key] = source[key];
    return target;
  }

  function collectFields(root) {
    var map = {}, rows = qa("[data-cw-field-row]", root), i, label, value, dls;
    for (i = 0; i < rows.length; i += 1) {
      label = q("[data-cw-field-label]", rows[i]);
      value = q("[data-cw-field-value]", rows[i]);
      if (label && value && norm(label.textContent)) map[norm(label.textContent)] = fieldText(value);
    }
    dls = qa("dl", root);
    for (i = 0; i < dls.length; i += 1) {
      label = q("dt", dls[i]);
      value = q("dd", dls[i]);
      if (label && value && norm(label.textContent)) map[norm(label.textContent)] = fieldText(value);
    }
    return map;
  }

  function findField(map, names) {
    var i, key, wanted;
    for (i = 0; i < names.length; i += 1) {
      wanted = norm(names[i]);
      if (map[wanted]) return map[wanted];
      for (key in map) if (map.hasOwnProperty(key) && (key.indexOf(wanted) > -1 || wanted.indexOf(key) > -1)) return map[key];
    }
    return "";
  }

  function counterValue(value) {
    var match = String(value || "").replace(/\s+/g, " ").match(/-?[0-9][0-9.,]*/);
    return match ? match[0] : (trim(value) || "-");
  }

  var profileCache = {};
  function loadProfileFields(url, callback) {
    if (!url) { callback({}); return; }
    url = absoluteUrl(url);
    if (profileCache[url] && profileCache[url].data) { callback(profileCache[url].data); return; }
    if (profileCache[url] && profileCache[url].wait) { profileCache[url].wait.push(callback); return; }
    profileCache[url] = { wait: [callback], data: null };
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      var data = {}, wait = profileCache[url].wait, i;
      if (xhr.status >= 200 && xhr.status < 400) {
        var doc = document.implementation.createHTMLDocument("");
        doc.documentElement.innerHTML = xhr.responseText;
        data = collectFields(doc);
      }
      profileCache[url].data = data;
      for (i = 0; i < wait.length; i += 1) wait[i](data);
      profileCache[url].wait = [];
    };
    xhr.send(null);
  }

  function fillPostData(card, map) {
    var aliases = {
      mensajes: ["mensajes", "posts"],
      tapas: ["tapas", "puntos", "dinero", "caps"],
      clase: ["clase", "raza", "especie"],
      afiliacion: ["afiliacion", "faccion", "grupo"],
      fuerza: ["fuerza"], percepcion: ["percepcion"], resistencia: ["resistencia"],
      carisma: ["carisma"], inteligencia: ["inteligencia"], agilidad: ["agilidad"], suerte: ["suerte"]
    };
    var nodes = qa("[data-cw-stat]", card), i, key, value;
    for (i = 0; i < nodes.length; i += 1) {
      key = nodes[i].getAttribute("data-cw-stat");
      value = findField(map, aliases[key] || [key]);
      if (key === "mensajes" || key === "tapas") value = counterValue(value);
      if (value) setText(nodes[i], value);
    }
  }

  function initPostProfiles() {
    var cards = qa("[data-cw-post-profile]"), i;
    for (i = 0; i < cards.length; i += 1) (function (card) {
      var buttons = qa("[data-cw-post-flip]", card), j, local = collectFields(card);
      fillPostData(card, local);
      for (j = 0; j < buttons.length; j += 1) on(buttons[j], "click", function () {
        var flipped = (" " + card.className + " ").indexOf(" is-flipped ") > -1;
        if (card.classList) card.classList.toggle("is-flipped");
        else card.className = flipped ? card.className.replace(/\s*is-flipped/g, "") : card.className + " is-flipped";
        var front = q(".cw-post-face-front", card), back = q(".cw-post-face-back", card);
        if (front) front.setAttribute("aria-hidden", flipped ? "false" : "true");
        if (back) back.setAttribute("aria-hidden", flipped ? "true" : "false");
      });
      var profileLink = q(".cw-post-name a[href*='/u']", card);
      if (profileLink) loadProfileFields(profileLink.getAttribute("href"), function (remote) {
        fillPostData(card, mergeFields(local, remote));
      });
    }(cards[i]));
  }

  function labelPostContacts() {
    var links = qa(".cw-post-contact a"), i, clue, label;
    for (i = 0; i < links.length; i += 1) {
      clue = norm((links[i].getAttribute("href") || "") + " " + (links[i].getAttribute("title") || "") + " " + (links[i].getAttribute("aria-label") || "") + " " + (links[i].textContent || ""));
      if (/privmsg|mensaje|message| mp /.test(" " + clue + " ")) label = "Mensaje";
      else if (/mailto|correo|email| e mail/.test(clue)) label = "Correo";
      else label = "Perfil";
      links[i].setAttribute("data-cw-contact-label", label);
      links[i].setAttribute("aria-label", label);
    }
  }

  function initMemberCards() {
    var cards = qa(".cw-member-card"), i, profile, match, userId, pm, inventory;
    for (i = 0; i < cards.length; i += 1) {
      profile = q(".cw-member-avatar[href], .cw-member-name[href]", cards[i]);
      match = profile ? String(profile.getAttribute("href") || "").match(/\/u(\d+)/i) : null;
      if (!match) continue;
      userId = match[1];
      pm = q('[data-cw-member-action="pm"]', cards[i]);
      inventory = q('[data-cw-member-action="inventory"]', cards[i]);
      if (pm) {
        pm.href = forumUrl("/privmsg?mode=post&u=" + userId);
        pm.setAttribute("aria-label", "Enviar mensaje privado");
        pm.title = "Enviar mensaje privado";
      }
      if (inventory) {
        inventory.href = forumUrl("/u" + userId + "rpgsheet");
        inventory.setAttribute("aria-label", "Ver inventario");
        inventory.title = "Ver inventario";
      }
    }
  }

  function parseRecords(value) {
    var lines = String(value || "").replace(/\r/g, "").split("\n"), records = [], i, parts;
    for (i = 0; i < lines.length; i += 1) {
      if (!trim(lines[i])) continue;
      parts = lines[i].split("|");
      records.push({
        name: trim(parts[0]) || "Objeto sin identificar",
        quantity: trim(parts[1]) || "1",
        uses: trim(parts[2]) || "-",
        image: trim(parts[3]) || "",
        description: trim(parts.slice(4).join("|")) || "Sin descripcion registrada."
      });
    }
    return records;
  }

  function inventoryCard(record, achievement) {
    return '<article class="cw-inventory-item' + (achievement ? ' is-achievement' : '') + '">' +
      '<div class="cw-inventory-item-image"' + (record.image ? ' style="background-image:url(&quot;' + escapeHtml(record.image) + '&quot;)"' : '') + '></div>' +
      '<h3>' + escapeHtml(record.name) + '</h3><p>' + escapeHtml(record.description) + '</p>' +
      (achievement ? '' : '<footer><span>Cant. ' + escapeHtml(record.quantity) + '</span><span>Usos ' + escapeHtml(record.uses) + '</span></footer>') +
      '</article>';
  }

  function initInventoryProfile() {
    var root = q("#cw-profile-root");
    if (!root) return;
    var map = collectFields(root), slots = qa("[data-cw-slot]", root), inventory = parseRecords(findField(map, ["mochila", "inventario"]));
    var achievements = parseRecords(findField(map, ["logros", "reconocimientos", "medallas"]));
    var i, key, records, slot, preview = q("[data-cw-achievement-preview]", root);
    for (i = 0; i < slots.length; i += 1) {
      slot = slots[i]; key = slot.getAttribute("data-cw-slot");
      records = key === "mochila" ? inventory : parseRecords(findField(map, [key]));
      if (records.length) {
        addClass(slot, "has-item");
        slot.innerHTML = '<span class="cw-slot-image"' + (records[0].image ? ' style="background-image:url(&quot;' + escapeHtml(records[0].image) + '&quot;)"' : '') + '></span><strong>' + escapeHtml(key === "mochila" ? "Mochila" : records[0].name) + '</strong><small>' + (key === "mochila" ? records.length + " objetos" : escapeHtml(records[0].description)) + '</small>';
      }
    }
    if (preview) {
      preview.innerHTML = "";
      for (i = 0; i < achievements.length && i < 3; i += 1) preview.innerHTML += inventoryCard(achievements[i], true);
      if (!achievements.length) preview.innerHTML = '<p class="cw-empty-note">Sin logros registrados.</p>';
    }
    var modal = q("[data-cw-inventory-modal]", root), openers = qa("[data-cw-open-inventory]", root);
    function closeModal() { if (!modal) return; modal.setAttribute("aria-hidden", "true"); modal.style.display = "none"; }
    function openModal(type) {
      if (!modal) return;
      var list = type === "logros" ? achievements : inventory, grid = q("[data-cw-inventory-grid]", modal), empty = q("[data-cw-inventory-empty]", modal), title = q("[data-cw-inventory-title]", modal);
      setText(title, type === "logros" ? "Medallero" : "Mochila");
      grid.innerHTML = "";
      for (var k = 0; k < list.length; k += 1) grid.innerHTML += inventoryCard(list[k], type === "logros");
      empty.style.display = list.length ? "none" : "block";
      modal.style.display = "grid"; modal.setAttribute("aria-hidden", "false");
    }
    for (i = 0; i < openers.length; i += 1) on(openers[i], "click", function () { openModal(this.getAttribute("data-cw-open-inventory")); });
    on(q("[data-cw-inventory-close]", modal), "click", closeModal);
    on(modal, "click", function (event) { if (event.target === modal) closeModal(); });
    on(document, "keydown", function (event) { if ((event.key || event.keyCode) === "Escape" || event.keyCode === 27) closeModal(); });
  }

  function initHomeBanner() {
    var nodes = qa("[data-cw-home]"), i;
    for (i = 0; i < nodes.length; i += 1) on(nodes[i], "click", function (event) {
      if (event && event.preventDefault) event.preventDefault();
      location.href = homeUrl();
      return false;
    });
  }

  function markActiveNavigation() {
    var kind = pageKind(), label = { index:"indice", members:"miembros", profile:"perfil", messages:"mensajes" }[kind];
    if (!label) return;
    var keys = qa(".cw-nav-key"), i;
    for (i = 0; i < keys.length; i += 1) {
      if (norm(keys[i].textContent) === label) addClass(keys[i], "is-active");
    }
  }

  function finalize() {
    addClass(document.body, "cw-skin-ready");
    addClass(document.body, "cw-page-" + pageKind());
    createGlobalHeader();
    createFloatStack();
    decorateBoard();
    var map = collectForumMap();
    hydrateForumMap(map);
    fillLatestTopics();
    initCarousel();
    initDock();
    hydrateUserCard();
    populateAdmins();
    fillSpecials();
    initPostProfiles();
    labelPostContacts();
    initMemberCards();
    initInventoryProfile();
    initHomeBanner();
    markActiveNavigation();
    status("Skin lista", false);
  }

  ready(function () {
    loadStyles(function (loaded) {
      if (!loaded) return;
      finalize();
    });
  });
}());