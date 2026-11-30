/* Capital Wastelands / Global quick-access hatch v0.9
   A top-hinged hotkey drawer, always available while navigating Forumactivo.
   Uses native header links where present, with safe generic fallbacks.
*/
(function() {
  "use strict";
  var dock, trigger, grid, readyLinks = false;
  var PREVIEW = /\/preview(?:-[a-z-]+)?\.html$/i.test(location.pathname);
  var sections = [
    {label:"Índice",href:"/",icon:"⌂"},
    {label:"Tablón",href:"/#cw-portal-title",icon:"▤"},
    {label:"Zonas",href:"/#cw-forum-index",icon:"⌖"},
    {label:"Actividad",href:"/#cw-activity",icon:"◉"},
    {label:"Supervivientes",href:"/#cw-radar",icon:"✦"},
    {label:"Miembros",href:"/memberlist",icon:"♙"},
    {label:"Mensajes",href:"/privmsg?folder=inbox",icon:"✉"},
    {label:"Buscar",href:"/search",icon:"⌕"}
  ];
  if (PREVIEW) sections = [
    {label:"Índice",href:"./preview.html",icon:"⌂"},
    {label:"Tablón",href:"./preview.html#cw-settlement-communications",icon:"▤"},
    {label:"Zonas",href:"./preview-forum.html",icon:"⌖"},
    {label:"Actividad",href:"./preview.html#actividad",icon:"◉"},
    {label:"Supervivientes",href:"./preview-members.html",icon:"✦"},
    {label:"Perfil",href:"./preview-profile.html",icon:"♙"},
    {label:"Mensajes",href:"./preview-dispatch.html",icon:"✉"},
    {label:"Buscar",href:"./preview-terminal.html",icon:"⌕"}
  ];
  function element(name,className,text) {
    var node=document.createElement(name);
    if(className)node.className=className;
    if(typeof text==="string")node.textContent=text;
    return node;
  }
  function safePath(href) {
    try {
      var u=new URL(href,location.href);
      if(u.origin!==location.origin || !/^https?:$/.test(u.protocol))return "";
      return u.pathname+u.search+u.hash;
    } catch(e){return "";}
  }
  function isTyping() {
    var active=document.activeElement;
    return !!(active && (active.matches("input,textarea,select")||active.isContentEditable||
      (active.closest && active.closest(".sceditor-container,[contenteditable='true']"))));
  }
  function closeDock(focus) {
    if(!dock || dock.hidden)return;
    dock.hidden=true;
    trigger.setAttribute("aria-expanded","false");
    document.body.classList.remove("cw-hotkeys-open");
    if(focus)trigger.focus();
  }
  function openDock() {
    if(!dock)return;
    dock.hidden=false;
    trigger.setAttribute("aria-expanded","true");
    document.body.classList.add("cw-hotkeys-open");
    var first=dock.querySelector("a[href],button");
    if(first)first.focus();
  }
  function toggleDock() {dock.hidden ? openDock() : closeDock(true);}
  function link(label,path,glyph,number) {
    var a=element("a","cw-hotkey-entry");
    a.href=path;
    a.title=label+(number && number<=9 ? " (Ctrl+Shift+"+number+")" : "");
    a.appendChild(element("span","cw-hotkey-icon",glyph));
    var text=element("span","cw-hotkey-copy");
    text.appendChild(element("strong","",label));
    if(number && number<=9)text.appendChild(element("small","","Ctrl+Shift+"+number));
    a.appendChild(text);
    return a;
  }
  function buildEntries() {
    if(!grid)return;
    var nativeNav=document.querySelector("#cw-global-header .cw-global-nav");
    var seen=new Set();
    var items=[];
    function add(label,href,icon) {
      var path=safePath(href);
      if(!path || seen.has(path) || !label)return;
      seen.add(path);
      items.push({label:label,href:path,icon:icon});
    }
    // First include the persistent index hotkeys. They work from every page.
    sections.forEach(function(s){add(s.label,s.href,s.icon);});
    // Preserve any real destinations already exposed by the user's forum.
    if(nativeNav) Array.prototype.forEach.call(nativeNav.querySelectorAll("a[href]"),function(a){
      var title=(a.textContent||"").replace(/\s+/g," ").trim();
      add(title,a.getAttribute("href"),"▸");
    });
    grid.replaceChildren();
    items.slice(0,12).forEach(function(item,i){
      grid.appendChild(link(item.label,item.href,item.icon,i+1));
    });
    var command=element("button","cw-hotkey-entry cw-hotkey-command");
    command.type="button";
    command.appendChild(element("span","cw-hotkey-icon","⌕"));
    var label=element("span","cw-hotkey-copy");
    label.appendChild(element("strong","","Terminal completo"));
    label.appendChild(element("small","","Ctrl+K"));
    command.appendChild(label);
    command.addEventListener("click",function(){
      closeDock(false);
      var launcher=document.getElementById("cw-terminal-launcher");
      if(launcher)launcher.click();
      else if(PREVIEW)location.assign(safePath("./preview-terminal.html"));
    });
    grid.appendChild(command);
    readyLinks=!!nativeNav;
  }
  function setup() {
    if(document.getElementById("cw-top-hotkey-launcher"))return;
    trigger=element("button","cw-top-hotkey-launcher");
    trigger.type="button";
    trigger.id="cw-top-hotkey-launcher";
    trigger.setAttribute("aria-controls","cw-top-hotkeys");
    trigger.setAttribute("aria-expanded","false");
    trigger.title="Desplegar atajos desde cualquier página";
    trigger.appendChild(element("span","cw-hotkey-latch-icon","⌘"));
    trigger.appendChild(element("span","cw-hotkey-latch-label","ATAJOS DEL YERMO"));
    trigger.appendChild(element("span","cw-hotkey-latch-chevron","⌄"));
    trigger.addEventListener("click",toggleDock);

    dock=element("nav","cw-top-hotkeys");
    dock.id="cw-top-hotkeys";
    dock.hidden=true;
    dock.setAttribute("aria-label","Atajos rápidos disponibles en todo el foro");
    var head=element("header","cw-hotkey-head");
    var heading=element("div");
    heading.appendChild(element("span","cw-hotkey-eyebrow","RobCo / Central de acceso"));
    heading.appendChild(element("strong","cw-hotkey-title","Panel de acceso rápido"));
    var x=element("button","cw-hotkey-close","×");
    x.type="button";
    x.setAttribute("aria-label","Cerrar atajos");
    x.addEventListener("click",function(){closeDock(true);});
    head.appendChild(heading);head.appendChild(x);
    grid=element("div","cw-hotkey-grid");
    var foot=element("div","cw-hotkey-footer","Atajos disponibles en todo el Yermo · Esc para cerrar");
    dock.appendChild(head);dock.appendChild(grid);dock.appendChild(foot);
    document.body.appendChild(dock);
    document.body.appendChild(trigger);
    buildEntries();
    if(!readyLinks) {
      var observer=new MutationObserver(function(){
        if(document.querySelector("#cw-global-header .cw-global-nav")){
          buildEntries();
          observer.disconnect();
        }
      });
      observer.observe(document.body,{childList:true,subtree:true});
    }
    document.addEventListener("pointerdown",function(e) {
      if(!dock.hidden && !dock.contains(e.target) && !trigger.contains(e.target))closeDock(false);
    });
    document.addEventListener("keydown",function(e){
      if(e.key==="Escape" && dock && !dock.hidden){e.preventDefault();closeDock(true);return;}
      if(isTyping() || e.altKey || e.metaKey || !e.ctrlKey || !e.shiftKey)return;
      var digit=/^Digit([1-9])$/.exec(e.code||"") || /^([1-9])$/.exec(e.key||"");
      if(!digit)return;
      var items=grid.querySelectorAll("a.cw-hotkey-entry");
      var n=Number(digit[1])-1;
      if(n>=items.length)return;
      e.preventDefault();
      location.assign(items[n].href);
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});
  else setup();
})();