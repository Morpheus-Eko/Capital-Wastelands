/* CAPITAL WASTELANDS / SUBFORUM DOSSIERS v0.24
 * Original Fallout/RobCo adaptation of Ana Codes' Stardust editorial
 * hierarchy and Emme's illustrated forum directory composition.
 *
 * Runs on two native-data surfaces:
 *   1) ?cw_sector=<category> view in the original Foroactivo index;
 *   2) /fNN native pages that actually include child-subforum records.
 * No replacement of titles, descriptions, links, statistics, moderation,
 * topic lists, pagination, form tokens, user fields or permissions.
 */
(function () {
  "use strict";
  if(window.__cwSubforumInteriorV024)return;
  window.__cwSubforumInteriorV024=true;

  function make(tag,cls,text){
    var n=document.createElement(tag);
    if(cls)n.className=cls;
    if(typeof text==="string")n.textContent=text;
    return n;
  }
  function nativeImage(card){
    // The forum folder symbol must remain, even if no scenic image exists.
    // If the author supplied a larger image in the forum description, we
    // can use a decorative clone in the image window without relocating it.
    var fromDesc=card.querySelector(".cw-forum-desc img");
    var media=card.querySelector(".cw-forum-media");
    if(!media)return;
    media.classList.add("cw-subforum-scene");
    var statusImage=media.querySelector("img");
    if(statusImage) {
      statusImage.classList.add("cw-subforum-status-image");
      var check=function(){
        if(statusImage.naturalWidth && statusImage.naturalWidth < 105){
          media.classList.add("cw-subforum-icon-art");
        }else if(statusImage.naturalWidth >= 105){
          media.classList.add("cw-subforum-wide-art");
        }
      };
      if(statusImage.complete)check();
      else statusImage.addEventListener("load",check,{once:true});
    }
    if(fromDesc&&fromDesc.getAttribute("src")) {
      var clone=fromDesc.cloneNode(false);
      clone.className="cw-subforum-background-photo";
      clone.alt="";
      clone.setAttribute("aria-hidden","true");
      clone.loading="lazy";
      media.insertBefore(clone,media.firstChild);
      media.classList.add("cw-subforum-has-scene");
    }
  }
  function decorate(card,index){
    if(card.classList.contains("cw-subforum-poster"))return false;
    var title=card.querySelector(".cw-forum-main .forumtitle");
    var main=card.querySelector(".cw-forum-main");
    if(!title||!main||!title.getAttribute("href"))return false;
    card.classList.add("cw-subforum-poster");
    if(index%2===1)card.classList.add("cw-subforum-reverse");
    card.style.setProperty("--cw-subforum-order",String(index+1).padStart(2,"0"));
    var media=card.querySelector(".cw-forum-media");
    if(media)nativeImage(card);
    var count=make("span","cw-subforum-dossier-id",String(index+1).padStart(2,"0"));
    count.setAttribute("aria-hidden","true");
    card.insertBefore(count,card.firstChild);

    var eyebrow=main.querySelector(".cw-kicker");
    if(eyebrow)eyebrow.classList.add("cw-subforum-dossier-kicker");
    var description=main.querySelector(".cw-forum-desc");
    if(description)description.classList.add("cw-subforum-dossier-desc");
    var links=main.querySelector(".cw-forum-links");
    if(links)links.classList.add("cw-subforum-dossier-links");

    var footer=card.querySelector(".cw-forum-footer");
    if(footer){
      footer.classList.add("cw-subforum-dossier-activity");
      var latest=footer.querySelector(".cw-forum-last");
      if(latest){
        latest.classList.add("cw-subforum-last-transmission");
        var label=make("span","cw-subforum-transmission-label","ÚLTIMA TRANSMISIÓN");
        latest.insertBefore(label,latest.firstChild);
      }
      var stats=footer.querySelector(".cw-forum-stats");
      if(stats)stats.classList.add("cw-subforum-dossier-stats");
    }
    var link=make("a","cw-subforum-enter");
    link.href=title.getAttribute("href");
    link.setAttribute("aria-label","Acceder al subforo "+title.textContent.trim());
    link.appendChild(make("span","", "EXPLORAR SUBFORO"));
    link.appendChild(make("span","cw-subforum-enter-arrow","↗"));
    main.appendChild(link);
    return true;
  }
  function addHeading(section,cards){
    if(section.querySelector(".cw-subforum-archive-intro"))return;
    var header=make("header","cw-subforum-archive-intro");
    var copy=make("div","cw-subforum-archive-title");
    copy.appendChild(make("span","cw-kicker","ROBCO INDUSTRIES / RED DE LOCALIDADES"));
    copy.appendChild(make("h2","","ARCHIVOS DE LA REGIÓN"));
    copy.appendChild(make("p","","Subforos y comunicaciones del territorio."));
    header.appendChild(copy);
    header.appendChild(make("span","cw-subforum-archive-number",
      cards.length+(cards.length===1?" destino":" destinos")));
    section.insertBefore(header,section.firstChild);
  }
  function init(){
    var root=document.getElementById("cw-viewforum-root");
    var section=null;
    var isNative=!!root;
    if(isNative){
      section=root.querySelector(".cw-sector-subforums");
    }else{
      root=document.getElementById("cw-index-root");
      if(!root||!root.classList.contains("cw-sector-destination"))return;
      section=root.querySelector(".cw-sector-selected");
    }
    if(!section)return;
    var cards=Array.prototype.filter.call(
      section.querySelectorAll(".cw-category-body > .cw-forum-card"),
      function(card){return !!card.querySelector(".cw-forum-main .forumtitle");}
    );
    if(!cards.length)return;
    root.classList.add("cw-subforum-interior-ready");
    section.classList.add("cw-subforum-archive");
    if(isNative)addHeading(section,cards);
    cards.forEach(decorate);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();