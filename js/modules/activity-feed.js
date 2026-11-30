/* Capital Wastelands / Pip-Boy feed v0.9
   Decorate only real topic links and animate a compact four-row viewport.
   No replacement of topic data or native refresh controls.
*/
(function () {
  "use strict";
  var base = "https://morpheus-eko.github.io/Capital-Wastelands/assets/ui/";
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  var list, panel, toggle, ticker, userPaused = false, pointerIn = false, touchUntil = 0;
  var INTERVAL_MS = 5100;

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, {once:true});
    else fn();
  }
  function iconFor(title) {
    title = String(title || "").toLowerCase();
    if (/radio|frecuenc|emisora|transmisi|antena|señal|senal|notici/.test(title)) return "topic-radio.svg";
    if (/caravan|mercad|comerci|intercambi|ruta|convoy|transporte/.test(title)) return "topic-caravan.svg";
    if (/yermo|zona|explor|asentamiento|ruina|camino|refugio/.test(title)) return "topic-wasteland.svg";
    return "topic-dossier.svg";
  }
  function enhance() {
    if (!list) return;
    Array.prototype.forEach.call(list.querySelectorAll("li"),function(item) {
      var link = item.querySelector("a.cw-latest-topic");
      if (!link || item.querySelector(".cw-latest-record-art")) return;
      var figure = document.createElement("span");
      figure.className = "cw-latest-record-art";
      figure.setAttribute("aria-hidden", "true");
      var img = document.createElement("img");
      img.src = base + iconFor(link.textContent);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      figure.appendChild(img);
      item.insertBefore(figure, item.firstChild);
      link.title = link.textContent.trim();
    });
    if (toggle) {
      toggle.disabled = list.querySelectorAll("li a.cw-latest-topic").length <= 4 ||
        !!(reducedMotion && reducedMotion.matches);
      toggle.hidden = list.querySelectorAll("li a.cw-latest-topic").length <= 4;
    }
  }
  function tickerStop() {
    if (ticker) { window.clearInterval(ticker); ticker = null; }
  }
  function isPaused() {
    return userPaused || pointerIn || document.hidden || Date.now() < touchUntil ||
      !!(reducedMotion && reducedMotion.matches) ||
      !!(list && list.contains(document.activeElement));
  }
  function step() {
    if (!list || isPaused()) return;
    var rows = Array.prototype.slice.call(list.querySelectorAll("li")).filter(function(el){
      return !!el.querySelector("a.cw-latest-topic");
    });
    if (rows.length <= 4 || list.scrollHeight <= list.clientHeight + 12) return;
    var current = list.scrollTop;
    var bottom = list.scrollHeight-list.clientHeight;
    if (current >= bottom-4) {
      list.scrollTo({top:0,behavior:"auto"});
      return;
    }
    var listTop=list.getBoundingClientRect().top;
    var next = rows.find(function(row) {
      var position=row.getBoundingClientRect().top-listTop+list.scrollTop;
      return position>current+4;
    });
    // Smooth one-message progression. Reset to the first row only after
    // reaching the bottom; no endless, unreadable continuous marquee.
    if (next) {
      var target=next.getBoundingClientRect().top-list.getBoundingClientRect().top+list.scrollTop;
      list.scrollTo({top:Math.min(target,list.scrollHeight-list.clientHeight),behavior:"smooth"});
    } else {
      list.scrollTo({top:0,behavior:"auto"});
    }
  }
  function restart() {
    tickerStop();
    if (!userPaused && !(reducedMotion && reducedMotion.matches)) ticker = window.setInterval(step,INTERVAL_MS);
    if (toggle) {
      var manualOnly = !!(reducedMotion && reducedMotion.matches);
      toggle.disabled = manualOnly || list.querySelectorAll("li a.cw-latest-topic").length <= 4;
      toggle.setAttribute("aria-pressed", manualOnly || userPaused ? "false" : "true");
      toggle.textContent = manualOnly ? "Desplazamiento manual" : userPaused ? "Reanudar" : "Pausar";
    }
  }
  function initialize() {
    panel = document.querySelector(".cw-portal-recent-panel");
    list = panel && panel.querySelector(".cw-latest-list");
    if (!list || list.dataset.cwAutoFeed === "yes") return;
    list.dataset.cwAutoFeed = "yes";
    var heading = panel.querySelector(".cw-latest-heading");
    if (heading) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "cw-latest-autoscroll-toggle";
      toggle.setAttribute("aria-label", "Pausar o reanudar el avance automático de temas");
      toggle.addEventListener("click",function(){
        userPaused = !userPaused;
        restart();
      });
      heading.appendChild(toggle);
    }
    list.setAttribute("aria-label","Nuevos temas del foro; lista desplazable");
    list.addEventListener("mouseenter",function(){pointerIn=true;});
    list.addEventListener("mouseleave",function(){pointerIn=false;});
    list.addEventListener("focusin",function(){pointerIn=true;});
    list.addEventListener("focusout",function(){
      window.setTimeout(function(){
        if (!list.contains(document.activeElement)) pointerIn=false;
      },10);
    });
    list.addEventListener("wheel",function(){touchUntil=Date.now()+12500;},{passive:true});
    list.addEventListener("touchstart",function(){touchUntil=Date.now()+12500;},{passive:true});
    list.addEventListener("pointerdown",function(){touchUntil=Date.now()+12500;},{passive:true});
    // The Forumactivo recent-topics service updates <li> children in-place.
    var observer = new MutationObserver(enhance);
    observer.observe(list,{childList:true});
    if (reducedMotion && reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change",restart);
    }
    enhance();
    restart();
  }
  ready(function() {
    initialize();
    // Module order is fixed in master, but gracefully recover on late layout.
    if (!list) document.addEventListener("cw:settlement-merged",initialize,{once:true});
  });
})();