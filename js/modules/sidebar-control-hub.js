/* Capital Wastelands / Right-rail sticky controls v0.17
 * Move the existing LIVE access dock, navigation-terminal launcher, GNR
 * panel and UP/DN controls into one right-side cockpit beneath Operator.
 * No links, buttons or event listeners are copied or recreated.
 * Other forum pages retain their floating controls.
 */
(function () {
  "use strict";
  var group, root, right;
  function find() {
    root=document.querySelector("#cw-index-root, .cw-index");
    right=root && root.querySelector(".cw-index-layout > .cw-index-right");
    return !!right;
  }
  function make(tag,cls,text) {
    var el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text)el.textContent=text;
    return el;
  }
  function integrate() {
    if(!find()) return;
    var dock=right.querySelector(".cw-profile-access-dock");
    if(!dock) return;
    var dockUp=dock.querySelector("[data-cw-dock-up]");
    var dockDown=dock.querySelector("[data-cw-dock-down]");
    // Distinguish shortcut-list navigation from the page-wide UP/DN pair.
    // Only labels change; original scrolling listeners remain attached.
    if(dockUp) {
      dockUp.textContent="▲";
      dockUp.setAttribute("aria-label","Desplazar accesos rápidos hacia arriba");
    }
    if(dockDown) {
      dockDown.textContent="▼";
      dockDown.setAttribute("aria-label","Desplazar accesos rápidos hacia abajo");
    }
    if(!group) {
      group=make("section","cw-sidebar-follow");
      group.id="cw-sidebar-follow-controls";
      group.setAttribute("aria-label","Controles de navegación del Yermo");
      // Place directly after the profile and immediately before the access
      // dock. Moving the dock into the panel preserves UP/DN scroll handlers.
      right.insertBefore(group,dock);
      group.appendChild(dock);
      group.classList.add("cw-sidebar-follow-ready");
    } else if(dock.parentElement!==group) {
      group.insertBefore(dock,group.firstChild);
    }
    var terminal=document.getElementById("cw-terminal-launcher");
    if(terminal && terminal.parentElement!==group) {
      terminal.classList.add("cw-sidebar-terminal-button");
      group.appendChild(terminal);
    }
    // The existing illustrated Galaxy News Radio portal card becomes the
    // narrow radio window. It remains a normal forum link, not an audio player.
    var radio=root.querySelector(".cw-gnr-panel:not(.cw-sidebar-gnr)");
    if(radio) {
      radio.classList.add("cw-sidebar-gnr");
      radio.setAttribute("aria-label","Abrir Galaxy News Radio");
      group.appendChild(radio);
    }
    var float=document.getElementById("cw-float-stack");
    if(float && float.parentElement!==group) {
      float.classList.add("cw-sidebar-nav-tools");
      group.appendChild(float);
    }
    if(float) {
      var oldRadio=float.querySelector(".cw-float-radio");
      var illustratedRadio=group.querySelector(".cw-sidebar-gnr");
      // The large illustrated radio is already clickable, so avoid showing
      // a duplicate GNR shortcut in the same narrow sidebar.
      if(oldRadio) oldRadio.hidden=!!illustratedRadio;
      if(illustratedRadio && oldRadio && illustratedRadio.tagName==="A") {
        var currentHref=illustratedRadio.getAttribute("href");
        if(!currentHref || currentHref==="/") illustratedRadio.href=oldRadio.href;
      }
    }
    root.classList.add("cw-right-cockpit-mounted");
    group.dataset.cwVersion="0.17";
    updateOffset();
  }
  var frame=0;
  function updateOffset() {
    if(!group) return;
    var nav=document.querySelector(".cw-global-nav.cw-nav-following");
    var offset=nav ? Math.ceil(nav.getBoundingClientRect().height)+12 : 14;
    root.style.setProperty("--cw-right-cockpit-top",offset+"px");
  }
  function schedule() {
    if(frame) return;
    frame=requestAnimationFrame(function(){frame=0;updateOffset();});
  }
  function ready() {
    integrate();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    document.addEventListener("cw:settlement-merged",integrate);
    document.addEventListener("cw:terminal-ready",integrate);
    document.addEventListener("cw:modules-loaded",integrate);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});
  else ready();
})();