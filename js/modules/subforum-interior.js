/* CAPITAL WASTELANDS / SUBFORUM INTERIOR v0.23
 * Decorate actual Foroactivo /fNN category/child-forum index.
 * Native topics, pagination, forms and forum links remain unchanged.
 */
(function () {
  "use strict";
  if(window.__cwSubforumInteriorV023)return;
  window.__cwSubforumInteriorV023=true;
  function make(tag,cls,txt){
    var n=document.createElement(tag);if(cls)n.className=cls;
    if(typeof txt==="string")n.textContent=txt;
    return n;
  }
  function init(){
    var root=document.getElementById("cw-viewforum-root");
    if(!root)return;
    var section=root.querySelector(".cw-sector-subforums");
    if(!section)return;
    var cards=Array.prototype.slice.call(section.querySelectorAll(".cw-forum-card"));
    if(!cards.length)return;
    root.classList.add("cw-subforum-interior-ready");
    section.classList.add("cw-subforum-archive");
    if(!section.querySelector(".cw-subforum-archive-intro")){
      var intro=make("header","cw-subforum-archive-intro");
      var copy=make("div","cw-subforum-archive-title");
      copy.appendChild(make("span","cw-kicker","ROB-CO / DIVISIONES TERRITORIALES"));
      copy.appendChild(make("h2","","SUBFOROS DEL SECTOR"));
      copy.appendChild(make("p","","Explora los espacios disponibles de este territorio."));
      intro.appendChild(copy);
      var number=make("span","cw-subforum-archive-number",
        cards.length+" "+(cards.length===1?"localidad":"localidades"));
      intro.appendChild(number);
      section.insertBefore(intro,section.firstChild);
    }
    cards.forEach(function(card){
      if(card.classList.contains("cw-subforum-poster"))return;
      var title=card.querySelector(".cw-forum-main .forumtitle");
      var main=card.querySelector(".cw-forum-main");
      if(!title||!main)return;
      card.classList.add("cw-subforum-poster");
      var link=make("a","cw-subforum-enter");
      link.href=title.href;
      link.setAttribute("aria-label","Entrar a "+title.textContent.trim());
      link.appendChild(make("span","", "ABRIR SUBFORO"));
      link.appendChild(make("span","cw-subforum-enter-arrow","↗"));
      main.appendChild(link);
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();