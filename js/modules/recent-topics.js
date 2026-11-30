/* Capital Wastelands / Recent topics v0.10
 * Real Foroactivo content only. Prefer the forum's recent-topic view
 * and RSS feed; active-topics and native widgets are fallbacks.
 * Prevent stale lists via no-store requests and periodic refresh.
 */
(function () {
  "use strict";
  var LIMIT = 16;
  var host = document.querySelector("[data-cw-latest-side]");
  if (!host || host.dataset.cwTopicsEngine === "v0.10") return;
  host.dataset.cwTopicsEngine = "v0.10";
  var parent = host.closest(".cw-latest-dock") || host.parentElement;
  var loading = false, pendingRefresh = false, timer = null;
  var REFRESH_MS = 120000;

  function normalized(text) { return String(text || "").replace(/\s+/g," ").trim(); }
  function topicURL(href) {
    try {
      var u = new URL(href, location.href);
      if (u.origin !== location.origin || !/^\/t\d+(?:p\d+)?(?:[-\/]|$)/i.test(u.pathname)) return "";
      return u.href;
    } catch (e) { return ""; }
  }
  function topicId(href) {
    var match = String(href || "").match(/\/t(\d+)/i);
    return match ? match[1] : "";
  }
  function topic(url, label, meta, source) {
    var href = topicURL(url);
    var title = normalized(label);
    if (!href || title.length < 3 || !topicId(href)) return null;
    return { href:href,title:title,meta:normalized(meta).slice(0,110),source:source,id:topicId(href) };
  }
  function extractFromHTML(html,source) {
    var doc = new DOMParser().parseFromString(html,"text/html");
    var main = doc.querySelector("#main-content, #page-body, .main-content, #main") || doc.body;
    if (!main) return [];
    var selectors = [
      ".topicslist a.topictitle[href]", "ul.topiclist a.topictitle[href]",
      ".topic-title-container a.topictitle[href]", ".topic-title-container a[href]",
      ".topic-title a[href]", "a.topictitle[href]",
      ".row h2 a[href]", ".latest-topic a[href]"
    ];
    var anchors = Array.prototype.slice.call(main.querySelectorAll(selectors.join(",")));
    if (!anchors.length) anchors = Array.prototype.slice.call(
      main.querySelectorAll("h2 a[href*='/t'], h3 a[href*='/t'], .row a[href*='/t'], a[href^='/t']")
    );
    var result = [],ids = new Set();
    anchors.forEach(function(a) {
      if (result.length >= LIMIT * 2) return;
      if (a.closest("nav, .navbar, #privmsgs-menu, .cw-latest-list, .cw-global-nav")) return;
      var container = a.closest("li.row, tr, .topic-row, .topicslist-row, .row, article, li") || a.parentElement;
      var metaEl = container && container.querySelector(".topic-author, .author, .topic-time, .lastpost-author, .date, time");
      var item = topic(a.getAttribute("href"),a.textContent || a.title,metaEl ? metaEl.textContent : "",source);
      if (item && !ids.has(item.id)) { ids.add(item.id); result.push(item); }
    });
    return result;
  }
  function nativeWidget() {
    var boxes = Array.prototype.slice.call(document.querySelectorAll(
      "#recent_topics, #comments_scroll_div, [data-module='recent_topics'], .module, .widget, .portal-module"
    ));
    var list = [], seen = new Set();
    boxes.forEach(function(box) {
      if (list.length >= LIMIT) return;
      var h=box.querySelector(".h3, h2, h3, .module-title");
      var isRecent = box.matches("#recent_topics, #comments_scroll_div, [data-module='recent_topics']") ||
        !!(h && /últimos temas|ultimos temas|recent topics|latest topics/i.test(h.textContent||""));
      if (!isRecent) return;
      Array.prototype.forEach.call(box.querySelectorAll("a[href*='/t']"),function(a) {
        var item=topic(a.getAttribute("href"),a.textContent || a.title,"","widget");
        if (item && !seen.has(item.id) && list.length<LIMIT) {seen.add(item.id);list.push(item);}
      });
    });
    return list;
  }
  function rssTopics(xml) {
    var doc = new DOMParser().parseFromString(xml, "application/xml");
    if (doc.querySelector("parsererror")) return [];
    var result=[],seen=new Set();
    var entries = doc.querySelectorAll("item, entry");
    Array.prototype.forEach.call(entries,function(entry) {
      var title = entry.querySelector("title");
      var link = entry.querySelector("link");
      var guid = entry.querySelector("guid, id");
      var href = (link && (link.getAttribute("href") || link.textContent)) ||
        (guid && guid.textContent) || "";
      var date = entry.querySelector("pubDate, published, updated");
      var item = topic(href,title ? title.textContent : "",date ? date.textContent : "","feed");
      if (item && !seen.has(item.id)) {
        item.date = date && Date.parse(date.textContent) || 0;
        seen.add(item.id);result.push(item);
      }
    });
    result.sort(function(a,b){return b.date-a.date;});
    return result.slice(0,LIMIT);
  }
  function requestHTML(path,extractor) {
    // The cache-busting argument is benign for both search and RSS endpoints.
    var join = path.indexOf("?") === -1 ? "?" : "&";
    var url=path+join+"cw_refresh="+Date.now();
    return fetch(url,{credentials:"same-origin",cache:"no-store",redirect:"follow"})
      .then(function(response) {
        if (!response.ok) throw new Error(response.status + " " + path);
        return response.text();
      })
      .then(extractor);
  }
  function merge(sources) {
    var merged=[],seen=new Set();
    sources.forEach(function(items) {
      items.forEach(function(item){
        if (!item || seen.has(item.id) || merged.length>=LIMIT)return;
        seen.add(item.id);merged.push(item);
      });
    });
    return merged;
  }
  function draw(items,note) {
    host.replaceChildren();
    host.scrollTop=0;
    if (!items.length) {
      var fallback=document.createElement("li");
      var anchor=document.createElement("a");
      anchor.href="/search?search_id=active_topics";
      anchor.textContent="Abrir actividad del foro";
      fallback.appendChild(anchor);host.appendChild(fallback);
    }
    items.forEach(function(item){
      var li=document.createElement("li");
      var anchor=document.createElement("a");
      anchor.href=item.href;
      anchor.className="cw-latest-topic";
      anchor.textContent=item.title;
      li.appendChild(anchor);
      if (item.meta) {
        var sub=document.createElement("small");
        sub.className="cw-latest-meta";
        sub.textContent=item.meta;
        li.appendChild(sub);
      }
      host.appendChild(li);
    });
    var source=parent.querySelector(".cw-latest-source");
    if (!source) {
      source=document.createElement("p");
      source.className="cw-latest-source cw-latest-note";
      parent.appendChild(source);
    }
    source.textContent=note;
    host.dataset.cwRecentState=items.length ? "ready":"empty";
    host.dataset.cwRecentCount=String(items.length);
    document.dispatchEvent(new CustomEvent("cw:recent-topics-updated",{
      detail:{count:items.length,origin:note}
    }));
  }
  function refresh() {
    if (loading) {pendingRefresh=true;return;}
    loading=true;
    host.setAttribute("aria-busy","true");
    // Latest is a public chronology on supported Foroactivo themes, but
    // may not exist on ModernBB; RSS and active search remain fallbacks.
    var latest=requestHTML("/latest",function(html){return extractFromHTML(html,"latest")})
      .catch(function(){return [];});
    var search=requestHTML("/search?search_id=active_topics",function(html){
      return extractFromHTML(html,"active");
    }).catch(function(){return [];});
    var feed=requestHTML("/feed",rssTopics).catch(function(){return [];});

    Promise.all([latest,feed,search]).then(function(results){
      var widget=nativeWidget();
      var items=merge([results[0],results[1],results[2],widget]);
      var source=results[0].length?"Últimos temas desde Foroactivo":
        results[1].length?"Fuente: RSS del foro":
        results[2].length?"Fuente: temas activos (pueden no estar ordenados por creación)":
        widget.length?"Fuente: widget de Foroactivo":"No se encontró una fuente reciente accesible para esta sesión";
      draw(items,source);
    }).catch(function(){
      var widget=nativeWidget();
      draw(widget,widget.length?"Fuente: widget de Foroactivo":"No se pudo consultar la actividad del foro");
    }).finally(function(){
      loading=false;
      host.removeAttribute("aria-busy");
      if (pendingRefresh) {pendingRefresh=false;refresh();}
    });
  }
  function armAutoRefresh() {
    if (timer) clearInterval(timer);
    timer=window.setInterval(function(){if(!document.hidden)refresh();},REFRESH_MS);
    document.addEventListener("visibilitychange",function(){if(!document.hidden)refresh();});
  }
  var tools=document.createElement("div");
  tools.className="cw-latest-heading";
  var label=document.createElement("span");
  label.className="cw-latest-note";
  label.textContent="Frecuencia del Yermo";
  var button=document.createElement("button");
  button.type="button";
  button.className="cw-latest-refresh";
  button.textContent="Actualizar";
  button.setAttribute("aria-label","Comprobar temas recientes reales del foro");
  button.addEventListener("click",refresh);
  tools.appendChild(label);
  tools.appendChild(button);
  parent.insertBefore(tools,host);
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",refresh,{once:true});
  else refresh();
  armAutoRefresh();
})();