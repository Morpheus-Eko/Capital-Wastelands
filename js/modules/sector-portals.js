/* CAPITAL WASTELANDS / SECTOR PORTALS v0.23
 * Index: each entire category is ONE linked illustrated cover.
 * Interior: a real, shareable same-domain URL (?cw_sector=slug) that shows
 * the chosen category with ALL Foroactivo native forum/subforum links.
 * No accordion, synthetic forum IDs, cross-origin scraping or template edits.
 */
(function () {
  "use strict";
  if (window.__cwSectorPortalsV023) return;
  window.__cwSectorPortalsV023 = true;

  var QUERY_KEY = "cw_sector";
  function make(tag, cls, value) {
    var node=document.createElement(tag);
    if(cls)node.className=cls;
    if(typeof value==="string")node.textContent=value;
    return node;
  }
  function slug(value) {
    var s=String(value||"").toLowerCase();
    if(s.normalize)s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return s.replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"sector";
  }
  function cleanTitle(value) {
    // Foroactivo may expose a literal escaped category heading such as
    // "<H2> ZONA ADMIN </H2>". Treat it as a label, never as HTML.
    return String(value||"").replace(/&lt;/gi,"<").replace(/&gt;/gi,">")
      .replace(/<\/?\s*h[1-6](?:\s+[^>]*)?>/gi,"")
      .replace(/\s+/g," ").trim();
  }
  function safeImage(value) {
    if(!value)return "";
    try {
      var u=new URL(value,location.href);
      return /^https?:$/.test(u.protocol)?u.href:"";
    }catch(e){return "";}
  }
  function linkTo(slugName) {
    // A query-based page deliberately lives inside Foroactivo. We reuse
    // its original native index rendering, so private/visible forum
    // permissions and the original U_VIEWFORUM links are always respected.
    var u=new URL(location.pathname,location.origin);
    if(slugName)u.searchParams.set(QUERY_KEY,slugName);
    if(/(?:^|[?&])cw_debug=1(?:&|$)/.test(location.search))u.searchParams.set("cw_debug","1");
    return u.pathname+u.search;
  }
  function rowsFor(category) {
    var body=category.querySelector(":scope > .cw-category-body");
    return body?Array.prototype.filter.call(body.children,function(n){
      return n.classList && n.classList.contains("cw-forum-card");
    }):[];
  }
  function titleFor(category) {
    var head=category.querySelector(".cw-category-header h2, .cw-category-header h3");
    var heading=head ? cleanTitle(head.textContent) : "";
    if(heading)return heading;
    var label=cleanTitle(category.getAttribute("aria-label"));
    if(label && !/^(?:foros|forum|forums|categoria|category)$/i.test(label))return label;
    var headingLink=category.querySelector(".cw-category-header a[href]");
    if(headingLink && cleanTitle(headingLink.textContent))return cleanTitle(headingLink.textContent);
    return "";
  }
  function coverTone(title,rows,index) {
    var label=slug(title);
    // The CATEGORY name outranks subforum names. In particular,
    // "Comunidad" may contain "Avisos Administrativos" without being
    // an administrative sector itself.
    if(/admin|norma|reglamento|sistema|codigo|guia|protocolo|soporte|staff/.test(label))return "admin";
    if(/comunidad|presentacion|bienvenida|buzon|off-rol|social/.test(label))return "community";
    if(/refugio|vault|bunker|tecnolog|subterraneo/.test(label))return "vault";
    var words=slug(rows.slice(0,2).map(function(r){
      var a=r.querySelector(".forumtitle");return a ? a.textContent : "";
    }).join(" "));
    if(/refugio|vault|bunker|tecnolog/.test(words))return "vault";
    if(/admin|norma|reglamento|sistema/.test(words))return "admin";
    return index%2 ? "community" : "wasteland";
  }
  function imageFor(rows,category,index) {
    // Images explicitly placed in forum descriptions take precedence.
    // Folder-status icons are tiny and should never be blown up as scenery.
    for(var i=0;i<rows.length;i++){
      var photo=rows[i].querySelector(".cw-forum-desc img");
      var url=photo&&safeImage(photo.getAttribute("src"));
      if(url)return url;
      var own=rows[i].style&&rows[i].style.getPropertyValue("--cw-forum-image");
      var match=own&&own.match(/^\s*url\(\s*["']?([^"'\)]+)["']?\s*\)\s*$/i);
      if(match && safeImage(match[1]))return safeImage(match[1]);
      var img=rows[i].querySelector(".cw-forum-media img");
      var src=img&&img.getAttribute("src") || "";
      if(src && !/(?:folder|status|icon|f_old|f_new|no_new|forum_[a-z]+)\b/i.test(src)
          && img && img.naturalWidth>=260 && safeImage(src))return safeImage(src);
    }
    var tone=coverTone(titleFor(category),rows,index||0);
    return "https://morpheus-eko.github.io/Capital-Wastelands/assets/ui/sector-"+tone+".svg";
  }
  function previewsFor(rows) {
    var shown=[],seen=new Set();
    function add(name,topic) {
      name=cleanTitle(name);
      if(!name||seen.has(slug(name)))return;
      seen.add(slug(name));
      shown.push({name:name,topic:topic||""});
    }
    // One entry per parent first, so a category with multiple areas
    // doesn't show only subforums of the first parent. Then child names.
    rows.forEach(function(row){
      var parent=row.querySelector(".cw-forum-main .forumtitle");
      var child=row.querySelector(".cw-subforum-links a");
      var last=row.querySelector('.cw-forum-last a[href*="/t"]');
      add(child?child.textContent:parent&&parent.textContent,last?last.textContent.trim():"");
    });
    if(shown.length<4){
      rows.forEach(function(row){
        Array.prototype.forEach.call(row.querySelectorAll(".cw-subforum-links a"),function(a){add(a.textContent,"");});
      });
    }
    if(shown.length<4)rows.forEach(function(row){
      var parent=row.querySelector(".cw-forum-main .forumtitle");
      add(parent&&parent.textContent,"");
    });
    return shown.slice(0,4);
  }
  function keyFor(category,index,used) {
    var base=slug(titleFor(category)||"sector-"+(index+1)),key=base,number=2;
    while(used.has(key))key=base+"-"+(number++);
    used.add(key);
    return key;
  }
  function buildCover(category,rows,index,key) {
    var number=String(index+1).padStart(2,"0");
    var title=titleFor(category);
    if(!title) {
      // A real forum name is a safer last resort than a blank cover.
      var first=rows[0]&&rows[0].querySelector(".cw-forum-main .forumtitle");
      title=first&&cleanTitle(first.textContent) || "SECTOR "+number;
    }
    var tone=coverTone(title,rows,index);
    var art=imageFor(rows,category,index);
    var cover=make("a","cw-sector-cover");
    cover.dataset.cwCoverTone=tone;
    cover.href=linkTo(key);
    cover.dataset.cwSectorKey=key;
    cover.setAttribute("aria-label","Abrir sector "+title+" y consultar sus subforos");
    var artBox=make("span","cw-sector-cover-art");
    var img=make("img");img.loading="lazy";img.decoding="async";img.alt="";
    img.src=art;artBox.appendChild(img);
    cover.appendChild(artBox);
    var seal=make("span","cw-sector-cover-seal");
    seal.appendChild(make("span","cw-cover-seal-line","CIVIL DEFENSE / CAPITAL WASTELAND"));
    seal.appendChild(make("span","cw-cover-seal-number",number));
    cover.appendChild(seal);
    var copy=make("span","cw-sector-cover-copy");
    copy.appendChild(make("span","cw-sector-cover-kicker","ARCHIVO TERRITORIAL · SECTOR "+String(index+1).padStart(2,"0")));
    copy.appendChild(make("strong","cw-sector-cover-title",title));
    copy.appendChild(make("span","cw-sector-cover-description","Explora las localidades, rutas y comunicaciones de este sector."));
    copy.appendChild(make("span","cw-sector-cover-meta",rows.length+(rows.length===1?" archivo disponible":" archivos disponibles")));
    cover.appendChild(copy);
    var bottom=make("span","cw-sector-cover-bottom");
    var preview=make("span","cw-sector-cover-preview");
    preview.appendChild(make("span","cw-sector-cover-preview-heading","VISTA PREVIA DE SUBFOROS"));
    var names=make("span","cw-sector-cover-preview-names");
    previewsFor(rows).forEach(function(item){
      var row=make("span","cw-sector-cover-preview-entry");
      row.appendChild(make("strong","",item.name));
      if(item.topic)row.appendChild(make("small","","Último tema · "+item.topic));
      names.appendChild(row);
    });
    preview.appendChild(names);
    if(rows.length>4)preview.appendChild(make("span","cw-sector-cover-more","Y otros archivos del sector"));
    bottom.appendChild(preview);
    var cta=make("span","cw-sector-cover-action");
    cta.appendChild(make("strong","","ENTRAR AL SECTOR"));
    cta.appendChild(make("span","cw-sector-cover-arrow","↗"));
    bottom.appendChild(cta);
    cover.appendChild(bottom);
    return cover;
  }
  function buildRouteHeading(category,rows,key) {
    var outer=make("div","cw-sector-destination-head");
    var nav=make("nav","cw-sector-destination-nav");
    nav.setAttribute("aria-label","Navegación del sector");
    var back=make("a","cw-sector-destination-back","← VOLVER AL ÍNDICE");
    back.href=linkTo("");
    nav.appendChild(back);
    nav.appendChild(make("span","","ROBCO / MAPA DE SECTORES"));
    outer.appendChild(nav);
    var hero=make("header","cw-sector-destination-hero");
    var art=make("div","cw-sector-destination-art");
    var img=make("img");img.src=imageFor(rows,category,0);img.alt="";img.decoding="async";
    art.appendChild(img);hero.appendChild(art);
    var copy=make("div","cw-sector-destination-copy");
    copy.appendChild(make("span","cw-sector-destination-kicker","ARCHIVO TERRITORIAL / VISTA COMPLETA"));
    var h=make("h1","",titleFor(category));h.id="cw-sector-destination-title";
    copy.appendChild(h);
    copy.appendChild(make("p","","Subforos, asentamientos y transmisiones disponibles en este sector."));
    var meta=make("div","cw-sector-destination-meta");
    meta.appendChild(make("span","",rows.length+(rows.length===1?" localidad":" localidades")));
    meta.appendChild(make("span","","Enlaces y registros actualizados por Foroactivo"));
    copy.appendChild(meta);
    hero.appendChild(copy);outer.appendChild(hero);
    var guide=make("div","cw-sector-destination-guide");
    guide.appendChild(make("strong","","EXPEDIENTES DEL SECTOR"));
    guide.appendChild(make("span","","Pulsa una localidad o subforo para acceder a sus temas y mensajes."));
    outer.appendChild(guide);
    return outer;
  }
  function mountRoute(root,group,entries,requested) {
    var active=entries.find(function(x){
      return x.key===requested || x.legacyKey===requested;
    });
    if(!active)return false;
    var board=root.querySelector(".cw-board-anchor");
    if(!board)return false;
    root.classList.add("cw-sector-destination");
    document.body.classList.add("cw-sector-page-active");
    root.dataset.cwSectorActive=active.key;
    active.category.classList.add("cw-sector-selected");
    var heading=buildRouteHeading(active.category,active.rows,active.key);
    board.insertBefore(heading,group);
    // All other category sections are still present in the DOM; they are
    // only excluded from this dedicated view by CSS. No native link,
    // stat, description, subforum or permission information is deleted.
    var main=root.querySelector(".cw-index-center");
    if(main)main.setAttribute("aria-label","Subforos de "+titleFor(active.category));
    return true;
  }
  function mountIndex(root,entries){
    root.classList.add("cw-sector-cover-index");
    entries.forEach(function(entry,index){
      var cat=entry.category;
      cat.classList.add("cw-sector-as-cover");
      cat.dataset.cwSectorKey=entry.key;
      var cover=buildCover(cat,entry.rows,index,entry.key);
      cat.insertBefore(cover,cat.firstChild);
    });
  }
  function init(){
    var root=document.getElementById("cw-index-root");
    if(!root)return;
    var group=root.querySelector(".cw-board-anchor .cw-indexbox");
    if(!group)return;
    var categories=Array.prototype.slice.call(group.children).filter(function(n){
      return n.classList&&n.classList.contains("cw-category")&&rowsFor(n).length;
    });
    if(!categories.length)return;
    var seen=new Set();
    var entries=categories.map(function(cat,i){
      var raw=cat.querySelector(".cw-category-header h2, .cw-category-header h3");
      return {category:cat,rows:rowsFor(cat),key:keyFor(cat,i,seen),
        legacyKey:raw?slug(raw.textContent):""};
    });
    var requested=new URLSearchParams(location.search).get(QUERY_KEY);
    if(requested && mountRoute(root,group,entries,requested))return;
    mountIndex(root,entries);
    // Bad or deleted slug must never strand the user on an empty page.
    if(requested){
      var note=make("p","cw-sector-missing","Este sector ya no está disponible. Elige otra portada del índice.");
      group.insertBefore(note,group.firstChild);
    }
  }
  window.CWSectorPortals=Object.freeze({
    version:"0.25.0",slug:slug,linkTo:linkTo,cleanTitle:cleanTitle
  });
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();