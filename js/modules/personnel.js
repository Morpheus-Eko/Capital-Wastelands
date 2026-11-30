/* Capital Wastelands / Personnel v0.5
 * Native memberlist sorting / profile editor remain untouched.
 * Local filtering applies only to members present on the current page.
 */
(function () {
  "use strict";
  function ready(fn) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function normalize(value) {
    var s = String(value || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return s.replace(/\s+/g," ").trim();
  }
  function memberDirectory() {
    var root = document.getElementById("cw-memberlist-root");
    if (!root || root.dataset.cwPersonnelReady) return;
    root.dataset.cwPersonnelReady = "true";
    var cards = Array.prototype.slice.call(root.querySelectorAll("[data-cw-personnel-card]"));
    var input = root.querySelector("#cw-member-page-filter");
    var clear = root.querySelector("[data-cw-member-filter-clear]");
    var tally = root.querySelector("[data-cw-members-count]");
    var status = root.querySelector("[data-cw-member-filter-status]");
    var empty = root.querySelector("[data-cw-member-filter-empty]");
    cards.forEach(function (card) {
      var name = card.querySelector(".cw-member-name");
      var group = card.querySelector(".cw-member-faction");
      var interests = card.querySelector(".cw-member-info");
      card.dataset.cwSearch = normalize(
        (name ? name.textContent : "") + " " +
        (group ? group.textContent : "") + " " +
        (interests ? interests.textContent : "")
      );
      var links = card.querySelectorAll(".cw-member-actions a");
      Array.prototype.forEach.call(links, function (link) {
        var href = (link.getAttribute("href") || "").trim();
        if (!href || href.charAt(0) === "{") link.hidden = true;
      });
      ["cw-member-native-pm","cw-member-native-www"].forEach(function(cls) {
        var holder=card.querySelector("."+cls);
        if(holder && !holder.querySelector("a[href]")) holder.hidden=true;
      });
    });
    function update() {
      var term = normalize(input ? input.value : "");
      var visible = 0;
      cards.forEach(function (card) {
        var match = !term || card.dataset.cwSearch.indexOf(term) >= 0;
        card.classList.toggle("cw-member-filtered", !match);
        if(match) {card.removeAttribute("aria-hidden");visible++;}
        else card.setAttribute("aria-hidden","true");
      });
      if (tally) tally.textContent = cards.length + " fichas disponibles en esta página";
      if (status) status.textContent = term ?
        "Coincidencias: " + visible + " de " + cards.length + " fichas de esta página" :
        cards.length + " fichas visibles";
      if (empty) empty.hidden = !term || visible > 0;
      if (clear) clear.disabled = !term;
    }
    if (input) {
      input.addEventListener("input",update);
      input.addEventListener("search",update);
    }
    if (clear && input) clear.addEventListener("click",function () {
      input.value = ""; update(); input.focus();
    });
    update();
  }
  function profileDossier() {
    var root=document.getElementById("cw-profile-root");
    if(!root || root.dataset.cwPersonnelReady) return;
    root.dataset.cwPersonnelReady="true";
    var modal=root.querySelector("[data-cw-inventory-modal]");
    var close=modal && modal.querySelector("[data-cw-inventory-close]");
    var lastTrigger=null;
    var openers=root.querySelectorAll("[data-cw-open-inventory]");
    function isOpen() {
      return !!modal && modal.getAttribute("aria-hidden")==="false" &&
        modal.style.display!=="none";
    }
    // Legacy inventory.js sets modal state; focus only after that native
    // handler has updated it, without binding a duplicate opener.
    Array.prototype.forEach.call(openers,function(opener) {
      opener.addEventListener("click",function () {
        lastTrigger=opener;
        window.requestAnimationFrame(function () {
          if(isOpen() && close) close.focus();
        });
      });
    });
    if(modal) {
      modal.addEventListener("keydown",function(event){
        if(event.key!=="Tab" || !isOpen()) return;
        var controls=Array.prototype.filter.call(
          modal.querySelectorAll("button,[href],input,select,textarea,[tabindex]"),
          function(el){return !el.disabled && el.getAttribute("tabindex")!=="-1";}
        );
        if(!controls.length) return;
        var first=controls[0],last=controls[controls.length-1];
        if(event.shiftKey && document.activeElement===first) {
          event.preventDefault();last.focus();
        }else if(!event.shiftKey && document.activeElement===last) {
          event.preventDefault();first.focus();
        }
      });
      function restoreFocus() {
        window.requestAnimationFrame(function(){
          if(!isOpen() && lastTrigger && document.contains(lastTrigger)) {
            lastTrigger.focus();lastTrigger=null;
          }
        });
      }
      if(close) close.addEventListener("click",restoreFocus);
      modal.addEventListener("click",function(event){
        if(event.target===modal) restoreFocus();
      });
      document.addEventListener("keydown",function(event){
        if(event.key==="Escape" && lastTrigger) restoreFocus();
      });
    }
    var emptyFields=root.querySelectorAll(".cw-profile-special-grid [data-cw-special]");
    Array.prototype.forEach.call(emptyFields,function(cell){
      var strong=cell.querySelector("strong");
      if(strong && !strong.textContent.trim()) strong.textContent="—";
    });
  }
  ready(function(){
    memberDirectory();
    profileDossier();
  });
})();