/* Capital Wastelands / Recent topics v0.11
 * Show actual recent TOPICS (newer topic IDs first), not stale fake entries.
 * Reads the existing index's last-post links and native public Foroactivo
 * latest/active-topic/RSS endpoints. Never changes the forum's backend.
 */
(function () {
  "use strict";
  var LIMIT=16, REFRESH_MS=90000, host=document.querySelector("[data-cw-latest-side]");
  if(!host || host.dataset.cwTopicsEngine==="v0.11")return;
  host.dataset.cwTopicsEngine="v0.11";
  var parent=host.closest(".cw-latest-dock") || host.parentElement;
  var loading=false, pending=false, lastRequest=0;

  function clean(s){return String(s||"").replace(/\s+/g," ").trim();}
  function topicURL(href) {
    try {
      var u=new URL(href,location.href);
      if(u.origin!==location.origin || !/^\/t\d+(?:p\d+)?(?:[-\/]|$)/i.test(u.pathname))return "";
      return u.href;
    } catch(e){return "";}
  }
  function topic(href,title,meta,source) {
    var url=topicURL(href),m=url.match(/\/t(\d+)/i);
    var label=clean(title);
    if(!url || !m || label.length<3)return null;
    return {id:Number(m[1]),href:url,title:label,meta:clean(meta).slice(0,100),source:source};
  }
  function indexLastPosts(root) {
    var out=[],seen=new Set();
    var list=root.querySelectorAll(".cw-forum-last a[href*='/t'], .lastpost a[href*='/t'], .last-post a[href*='/t'], .last-post-icon a[href*='/t']");
    Array.prototype.forEach.call(list,function(a){
      var container=a.closest(".cw-forum-last,.lastpost,.last-post") || a.parentElement;
      var title=a.getAttribute("title")||a.textContent;
      var item=topic(a.getAttribute("href"),title,container?container.textContent:"","index");
      if(item && !seen.has(item.id)){
        seen.add(item.id);out.push(item);
      }
    });
    return out;
  }
  function parseHTML(html,source) {
    var doc=new DOMParser().parseFromString(html,"text/html");
    var root=doc.querySelector("#main-content, #page-body, .main-content, #main") || doc.body;
    if(!root)return [];
    var selectors=[
      ".topicslist a.topictitle[href]", "ul.topiclist a.topictitle[href]",
      ".topic-title-container a.topictitle[href]",
      ".topic-title-container a[href]",".topic-title a[href]",
      "a.topictitle[href]",".row h2 a[href]",".latest-topic a[href]"
    ];
    var links=Array.prototype.slice.call(root.querySelectorAll(selectors.join(",")));
    if(!links.length)links=Array.prototype.slice.call(
      root.querySelectorAll(".row a[href*='/t'], h2 a[href*='/t'], h3 a[href*='/t'], a[href^='/t']")
    );
    var out=[],seen=new Set();
    links.forEach(function(a){
      if(out.length>=LIMIT*4)return;
      if(a.closest("nav,.navbar,#privmsgs-menu,.cw-latest-list,.cw-global-nav"))return;
      var row=a.closest("li.row,tr,.topic-row,.topicslist-row,.row,article,li")||a.parentElement;
      var meta=row&&row.querySelector(".topic-author,.author,.topic-time,.lastpost-author,.date,time");
      var item=topic(a.getAttribute("href"),a.textContent||a.title,meta?meta.textContent:"",source);
      if(item&&!seen.has(item.id)){seen.add(item.id);out.push(item);}
    });
    if(source==="index")out=out.concat(indexLastPosts(root));
    return out;
  }
  function parseFeed(xml) {
    var doc=new DOMParser().parseFromString(xml,"application/xml");
    if(doc.querySelector("parsererror"))return [];
    var out=[],seen=new Set();
    Array.prototype.forEach.call(doc.querySelectorAll("item,entry"),function(entry){
      var title=entry.querySelector("title"),link=entry.querySelector("link");
      var guid=entry.querySelector("guid,id");
      var url=(link&&(link.getAttribute("href")||link.textContent))||(guid&&guid.textContent)||"";
      var date=entry.querySelector("pubDate,published,updated");
      var item=topic(url,title?title.textContent:"",date?date.textContent:"","rss");
      if(item&&!seen.has(item.id)){seen.add(item.id);out.push(item);}
    });
    return out;
  }
  function nativeWidget() {
    var boxes=document.querySelectorAll("#recent_topics,#comments_scroll_div,[data-module='recent_topics'],.module,.widget,.portal-module");
    var out=[],seen=new Set();
    Array.prototype.forEach.call(boxes,function(box){
      var h=box.querySelector(".h3,h2,h3,.module-title");
      var valid=box.matches("#recent_topics,#comments_scroll_div,[data-module='recent_topics']")||
        !!(h&&/últimos temas|ultimos temas|recent topics|latest topics/i.test(h.textContent||""));
      if(!valid)return;
      Array.prototype.forEach.call(box.querySelectorAll("a[href*='/t']"),function(a){
        var item=topic(a.getAttribute("href"),a.textContent||a.title,"","widget");
        if(item&&!seen.has(item.id)){seen.add(item.id);out.push(item);}
      });
    });
    return out;
  }
  function query(path,parser) {
    var sep=path.indexOf("?")<0?"?":"&";
    return fetch(path+sep+"cw_refresh="+Date.now(),{
      credentials:"same-origin",cache:"no-store",redirect:"follow"
    }).then(function(r){
      if(!r.ok)throw Error("HTTP "+r.status+" "+path);
      if(new URL(r.url,location.href).origin!==location.origin)throw Error("Redirección externa");
      return r.text();
    }).then(parser).catch(function(){return [];});
  }
  function merge(sources) {
    var all=[],known=new Set();
    sources.forEach(function(items){
      items.forEach(function(item){
        if(!item||known.has(item.id))return;
        known.add(item.id);all.push(item);
      });
    });
    // Foroactivo assigns increasing IDs to newly created topics. This
    // represents most recently CREATED topics, not last reply activity.
    all.sort(function(a,b){return b.id-a.id;});
    return all.slice(0,LIMIT);
  }
  function draw(items,source) {
    host.replaceChildren();
    host.scrollTop=0;
    if(!items.length) {
      var li=document.createElement("li"),a=document.createElement("a");
      a.href="/search?search_id=activetopics";
      a.textContent="Abrir los temas activos del foro";
      li.appendChild(a);host.appendChild(li);
    }
    items.forEach(function(item){
      var li=document.createElement("li"),a=document.createElement("a");
      a.href=item.href;a.className="cw-latest-topic";a.textContent=item.title;
      li.appendChild(a);
      if(item.meta) {
        var note=document.createElement("small");
        note.className="cw-latest-meta";note.textContent=item.meta;
        li.appendChild(note);
      }
      host.appendChild(li);
    });
    var label=parent.querySelector(".cw-latest-source");
    if(!label){
      label=document.createElement("p");
      label.className="cw-latest-source cw-latest-note";
      parent.appendChild(label);
    }
    label.textContent=source+(items.length?" · "+items.length+" temas encontrados":"");
    host.dataset.cwRecentState=items.length?"ready":"empty";
    host.dataset.cwRecentCount=String(items.length);
    document.dispatchEvent(new CustomEvent("cw:recent-topics-updated",{detail:{
      count:items.length,source:source
    }}));
  }
  function refresh() {
    if(loading){pending=true;return;}
    loading=true;host.setAttribute("aria-busy","true");lastRequest=Date.now();

    var board=indexLastPosts(document);
    var calls=[
      query("/latest",function(s){return parseHTML(s,"latest");}),
      // Important: Foroactivo's documented query is "activetopics", not "active_topics".
      query("/search?search_id=activetopics",function(s){return parseHTML(s,"active");}),
      query("/feed",parseFeed)
    ];
    Promise.all(calls).then(function(results){
      var widgets=nativeWidget();
      var all=merge([results[0],board,results[1],results[2],widgets]);
      var sources=[];
      if(results[0].length)sources.push("Últimos temas");
      if(board.length)sources.push("Índice");
      if(results[1].length)sources.push("Temas activos");
      if(results[2].length)sources.push("RSS");
      if(widgets.length)sources.push("Widget");
      draw(all,sources.length?"Fuentes: "+sources.join(" / "):
        "Sin temas accesibles desde las fuentes públicas");
    }).catch(function(){
      var fallback=merge([board,nativeWidget()]);
      draw(fallback,fallback.length?"Fuente: índice / widget":
        "No se pudo consultar la actividad; utiliza la búsqueda del foro");
    }).finally(function(){
      loading=false;host.removeAttribute("aria-busy");
      if(pending){pending=false;refresh();}
    });
  }
  function schedule() {
    window.setInterval(function(){
      if(!document.hidden&&Date.now()-lastRequest>=REFRESH_MS)refresh();
    },REFRESH_MS);
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden&&Date.now()-lastRequest>=20000)refresh();
    });
  }
  var head=document.createElement("div");head.className="cw-latest-heading";
  var note=document.createElement("span");note.className="cw-latest-note";note.textContent="Nuevos temas publicados";
  var button=document.createElement("button");button.type="button";
  button.className="cw-latest-refresh";button.textContent="Actualizar";
  button.setAttribute("aria-label","Volver a consultar los temas nuevos del foro");
  button.addEventListener("click",refresh);
  head.appendChild(note);head.appendChild(button);parent.insertBefore(head,host);
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",refresh,{once:true});
  else refresh();
  schedule();
})();