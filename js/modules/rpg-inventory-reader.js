/* CAPITAL WASTELANDS / RPG INTERACTIVE PIP-BOY v0.20
 * Seven physical equipment slots around a character, backpack inventory,
 * medal reliquary, independent transport window, real SPECIAL/HP/DEF.
 * Reads fields already available in the user's native Foroactivo RPG sheet
 * or profile; never fabricates items or persists unsaved changes.
 */
(function () {
  "use strict";
  if (window.CWRPGInventory && window.CWRPGInventory.version === "0.20.0") return;

  var SLOT_INFO=[
    {id:"head",label:"CABEZA",glyph:"◉",aliases:["cabeza","casco","head","sombrero","proteccion cabeza"]},
    {id:"chest",label:"PECHO",glyph:"▥",aliases:["pecho","torso","chest","armadura","chaleco","body"]},
    {id:"arms",label:"BRAZOS",glyph:"⌁",aliases:["brazos","brazales","guantes","arms","arm"]},
    {id:"legs",label:"PIERNAS",glyph:"⌯",aliases:["piernas","botas","grebas","pantalones","legs","leg"]},
    {id:"weapon",label:"ARMA",glyph:"⚔",aliases:["arma","arma principal","arma equipada","weapon","mainhand","main hand"]},
    {id:"offhand",label:"OFF HAND",glyph:"◇",aliases:["offhand","off hand","mano secundaria","mano izquierda","escudo","segunda mano"]},
    {id:"backpack",label:"MOCHILA",glyph:"▣",aliases:["mochila","bolsa","backpack","inventario"]}
  ];
  var TAGS={
    head:"head",cabeza:"head",casco:"head",sombrero:"head",
    chest:"chest",pecho:"chest",torso:"chest",armadura:"chest",chaleco:"chest",body:"chest",
    arms:"arms",arm:"arms",brazo:"arms",brazos:"arms",brazales:"arms",guantes:"arms",
    legs:"legs",leg:"legs",pierna:"legs",piernas:"legs",grebas:"legs",botas:"legs",
    weapon:"weapon",arma:"weapon",mainhand:"weapon",principal:"weapon",
    offhand:"offhand",off:"offhand",escudo:"offhand",secundaria:"offhand",
    backpack:"backpack",mochila:"backpack",bolsa:"backpack",
    medal:"medal",medalla:"medal",logro:"medal",reliquia:"medal",
    transport:"transport",transporte:"transport",vehiculo:"transport",montura:"transport",animal:"transport",
    equipped:"equipped",equipado:"equipped",equipada:"equipped",activo:"equipped"
  };
  var BASE="https://morpheus-eko.github.io/Capital-Wastelands/assets/ui/";
  var state={modal:null,lastFocus:null,oldOverflow:"",panel:null};
  function norm(s) {
    s=String(s||"").toLowerCase();
    if(s.normalize)s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return s.replace(/[^a-z0-9]+/g," ").trim();
  }
  function slug(s){return norm(s).replace(/\s+/g,"");}
  function canonical(s){return TAGS[slug(s)]||"";}
  function imageUrl(s) {
    s=String(s||"").trim();if(!s)return "";
    try {
      var u=new URL(s,location.href || location.origin);
      return /^(https?:)$/.test(u.protocol)?u.href:"";
    }catch(e){return "";}
  }
  function extractTags(text) {
    var tags=new Set();
    text=String(text||"");
    // Existing objects may put tags in [brackets] inside name/description,
    // or as a sixth separated field. Multiple tags may share one bracket.
    text=text.replace(/\[([^\]]{1,90})\]/g,function(full,inside){
      var recognized=false;
      inside.split(/[,\s;|]+/).forEach(function(part){
        var tag=canonical(part.replace(/^(?:tag|slot|tipo)=/i,""));
        if(tag){tags.add(tag);recognized=true;}
      });
      return recognized?" ":full;
    });
    text=text.replace(/(?:^|\s)(?:#|@)([a-záéíóúñ]+)(?=\s|$)/gi,function(full,tag){
      var t=canonical(tag);if(t){tags.add(t);return " ";}return full;
    });
    text=text.replace(/(?:^|\s)(?:slot|tipo|tag)\s*[:=]\s*([a-záéíóúñ]+)/gi,function(full,tag){
      var t=canonical(tag);if(t){tags.add(t);return " ";}return full;
    });
    return {text:text.replace(/\s{2,}/g," ").trim(),tags:Array.from(tags)};
  }
  function parseRecords(value) {
    return String(value||"").replace(/\r/g,"").split(/\n/).reduce(function(records,line){
      if(!line.trim())return records;
      var pieces=line.split("|");
      var rawName=(pieces[0]||"").trim();
      if(!rawName)return records;
      var nameData=extractTags(rawName);
      var rest=pieces.slice(4),tailTags=[];
      // Optional sixth field may contain raw tags, such as
      // "Casco|1|—|...|Descripción|head,equipped".
      if(rest.length>1) {
        var last=rest[rest.length-1].trim();
        var candidates=last.replace(/^\[|\]$/g,"").split(/[,;\s]+/).filter(Boolean);
        if(candidates.length && candidates.every(function(t) {
          return !!canonical(t.replace(/^(?:slot|tag|tipo)=/i,"").replace(/^[#@]/,""));
        })) {
          tailTags=candidates.map(function(t) {
            return canonical(t.replace(/^(?:slot|tag|tipo)=/i,"").replace(/^[#@]/,""));
          });
          rest.pop();
        }
      }
      var descData=extractTags(rest.join("|"));
      var tags=Array.from(new Set(nameData.tags.concat(descData.tags,tailTags)));
      records.push({
        name:nameData.text || "Objeto sin identificar",
        quantity:(pieces[1]||"").trim()||"1",
        uses:(pieces[2]||"").trim()||"—",
        image:imageUrl(pieces[3]),
        description:descData.text,
        tags:tags,
        equipped:tags.indexOf("equipped")!==-1
      });
      return records;
    },[]);
  }
  function fieldText(el){
    if(!el)return "";
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))return String(el.value||"").trim();
    var form=el.querySelector("textarea, input:not([type=hidden]), select");
    if(form && !el.textContent.trim())return String(form.value||"").trim();
    var clone=el.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll("br"),function(n){
      n.parentNode.replaceChild(document.createTextNode("\n"),n);
    });
    Array.prototype.forEach.call(clone.querySelectorAll("p,li"),function(n){
      n.appendChild(document.createTextNode("\n"));
    });
    return String(clone.textContent||"").replace(/\u00a0/g," ").replace(/\r/g,"").trim();
  }
  function collectFields(root) {
    var map=new Map();
    function add(label,val) {
      var key=norm(label),value=String(val||"").trim();
      if(!key || !value || /^(nombre de usuario|password|contrasena|buscar)$/.test(key))return;
      if(!map.has(key))map.set(key,value);
    }
    Array.prototype.forEach.call(root.querySelectorAll("dl"),function(dl){
      // Do not accidentally consume our old visual-only SPECIAL cards.
      if(dl.closest(".cw-profile-extras, #cw-rpg-inventory-reader"))return;
      var d=dl.querySelector("dt"),e=dl.querySelector("dd");
      if(d&&e)add(fieldText(d),fieldText(e));
    });
    Array.prototype.forEach.call(root.querySelectorAll("tr"),function(tr){
      if(tr.closest("#cw-rpg-inventory-reader"))return;
      var label=tr.querySelector("th,td");
      var value=label&&label.nextElementSibling;
      if(value&&/^(TD|TH)$/.test(value.tagName))add(fieldText(label),fieldText(value));
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-cw-field-row], .rpg_field, .rpg-field, .field-row"),function(row){
      var label=row.querySelector("[data-cw-field-label],label,.field_name,.field-label");
      var val=row.querySelector("[data-cw-field-value],textarea,input:not([type=hidden]),select,.field_value,.field-value");
      if(label&&val)add(fieldText(label),fieldText(val));
    });
    return map;
  }
  function get(fields,names) {
    // Prefer exact field names. Never let "Vida máxima" shadow "Vida".
    for(var i=0;i<names.length;i++) {
      var k=norm(names[i]);
      if(fields.has(k))return fields.get(k);
    }
    var keys=Array.from(fields.keys());
    for(var j=0;j<names.length;j++) {
      var wanted=norm(names[j]);
      var match=keys.find(function(k){return k.startsWith(wanted+" ")||k.endsWith(" "+wanted);});
      if(match)return fields.get(match);
    }
    return "";
  }
  function element(type,cls,text) {
    var n=document.createElement(type);
    if(cls)n.className=cls;
    if(text!==undefined&&text!==null)n.textContent=String(text);
    return n;
  }
  function add(parent,child){parent.appendChild(child);return child;}
  function safeArtwork(parent,url,alt) {
    var img=element("img");img.alt=alt||"";img.decoding="async";img.loading="lazy";
    img.src=imageUrl(url)||BASE+"equipment-slot.svg";
    img.onerror=function(){this.onerror=null;this.src=BASE+"equipment-slot.svg";};
    parent.appendChild(img);return img;
  }
  function unique(records){
    var seen=new Map(),out=[];
    records.forEach(function(r){
      var key=norm(r.name)+"|"+r.quantity+"|"+r.image+"|"+r.description;
      var prior=seen.get(key);
      if(prior){
        // A duplicate is sometimes present in both the backpack and the
        // dedicated "Arma principal" field. Merge equipment tags rather
        // than discard the explicit equipped state.
        prior.tags=Array.from(new Set((prior.tags||[]).concat(r.tags||[])));
        prior.equipped=!!(prior.equipped||r.equipped);
      } else {seen.set(key,r);out.push(r);}
    });
    return out;
  }
  function readData(root) {
    var fields=collectFields(root);
    var backpack=parseRecords(get(fields,["mochila","inventario","inventario del personaje","objetos"]));
    var medals=parseRecords(get(fields,["medallero","medallas","logros","reconocimientos"])).map(function(r){
      r.tags=Array.from(new Set(r.tags.concat("medal")));return r;
    });
    var transport=parseRecords(get(fields,["medio de transporte","transporte","vehiculo","montura","animal de transporte"])).map(function(r){
      r.tags=Array.from(new Set(r.tags.concat("transport")));return r;
    });
    var bySlot={};
    SLOT_INFO.filter(function(x){return x.id!=="backpack";}).forEach(function(slot){
      var raw=get(fields,slot.aliases);
      bySlot[slot.id]=parseRecords(raw).map(function(r){
        r.tags=Array.from(new Set(r.tags.concat(slot.id,"equipped")));
        r.equipped=true;return r;
      });
    });
    var all=unique(backpack.concat(Object.keys(bySlot).reduce(function(a,k){return a.concat(bySlot[k]);},[])));
    // Allow tagged awards and transport in the main inventory record itself,
    // while keeping their distinct windows.
    medals=unique(medals.concat(all.filter(function(r){return r.tags.includes("medal");})));
    transport=unique(transport.concat(all.filter(function(r){return r.tags.includes("transport");})));
    var special=[
      ["F","Fuerza"],["P","Percepción"],["R","Resistencia"],["C","Carisma"],
      ["I","Inteligencia"],["A","Agilidad"],["S","Suerte"]
    ].map(function(pair){
      return {code:pair[0],label:pair[1],value:get(fields,[pair[1]])||"—"};
    });
    var hp=get(fields,["puntos de vida actuales","puntos de vida","vida actual","salud","hp","pv","vida"]);
    var hpMax=get(fields,["vida maxima","puntos de vida maximos","hp max","hp maximo","salud maxima"]);
    var def=get(fields,["puntos de defensa","defensa","def","armor class","resistencia al dano"]);
    var defMax=get(fields,["defensa maxima","puntos de defensa maximos","def max"]);
    var profile=root.querySelector(".cw-profile-cover-media img, #cw-profile-records img, #cw-profile-rpg img, .postprofile-avatar img, .avatar img, .profile-avatar img");
    var portrait=profile ? imageUrl(profile.getAttribute("src")):"";
    var nameEl=root.querySelector(".cw-profile-cover-copy h1, .page-title, .rpg-username, .profile-username");
    var name=nameEl&&nameEl.textContent.trim()||"Superviviente";
    return {fields:fields,all:all,backpack:backpack,medals:medals,transport:transport,
      bySlot:bySlot,special:special,hp:hp,hpMax:hpMax,def:def,defMax:defMax,
      portrait:portrait,name:name,
      transportStatus:get(fields,["estado transporte","estado del vehiculo","estado de montura"])};
  }
  function slotItems(data,id){
    if(id==="backpack")return data.all;
    return data.all.filter(function(r){return r.tags.includes(id);});
  }
  function currentSlot(data,id) {
    var direct=data.bySlot[id]||[];
    if(direct.length)return direct[0];
    var compatible=slotItems(data,id);
    return compatible.find(function(x){return x.equipped;})||null;
  }
  function numberBar(value,max) {
    var v=String(value||"").trim();
    var m=v.match(/(-?\d+(?:[.,]\d+)?)\s*(?:\/|de)\s*(\d+(?:[.,]\d+)?)/i);
    var vNum=m?Number(m[1].replace(",",".")):Number(v.replace(",","."));
    var maxNum=m?Number(m[2].replace(",",".")):Number(String(max||"").replace(",","."));
    var known=(v!=="" && Number.isFinite(vNum));
    var valid=known&&Number.isFinite(maxNum)&&maxNum>0;
    return {label:v||"Sin registro",percent:valid?Math.max(0,Math.min(100,100*vNum/maxNum)):null,
      now:known?vNum:null,max:valid?maxNum:null};
  }
  function meter(title,raw,max,kind){
    var info=numberBar(raw,max),area=element("div","cw-rpg-meter cw-rpg-meter-"+kind);
    var line=add(area,element("div","cw-rpg-meter-line"));
    add(line,element("strong","",title));add(line,element("span","",info.label));
    var track=add(area,element("div","cw-rpg-meter-track"));
    track.setAttribute("role","progressbar");track.setAttribute("aria-label",title);
    if(info.now!==null)track.setAttribute("aria-valuenow",String(info.now));
    if(info.max!==null)track.setAttribute("aria-valuemax",String(info.max));
    else track.setAttribute("aria-valuetext",info.label+"; máximo no registrado");
    var fill=add(track,element("span","cw-rpg-meter-fill"));
    fill.style.width=info.percent===null?"0%":info.percent+"%";
    if(info.percent===null)track.classList.add("is-unknown");
    return area;
  }
  function attachSlot(board,data,slot){
    var btn=element("button","cw-rpg-slot cw-rpg-slot-"+slot.id);
    btn.type="button";btn.setAttribute("data-cw-rpg-open",slot.id);
    var record=currentSlot(data,slot.id);
    var candidates=slotItems(data,slot.id);
    var image=add(btn,element("span","cw-rpg-slot-art"));
    if(record&&record.image)safeArtwork(image,record.image,"");
    else add(image,element("span","cw-rpg-slot-glyph",slot.glyph));
    var copy=add(btn,element("span","cw-rpg-slot-copy"));
    add(copy,element("strong","",slot.label));
    add(copy,element("small","",record?record.name:(candidates.length?candidates.length+" compatibles":"VACÍO")));
    btn.title="Examinar "+slot.label.toLowerCase()+(candidates.length?" ("+candidates.length+")":"");
    btn.addEventListener("click",function(){openInventory(slot.id,data,btn);});
    add(board,btn);
  }
  function createLeft(layout,data){
    var left=add(layout,element("aside","cw-rpg-character-panel"));
    var plaque=add(left,element("div","cw-rpg-section-plaque"));
    add(plaque,element("small","","Archivo del superviviente"));
    add(plaque,element("h3","",data.name));
    var portrait=add(left,element("div","cw-rpg-character-portrait"));
    safeArtwork(portrait,data.portrait||BASE+"personnel-badge.svg","Retrato del personaje");
    var specials=add(left,element("section","cw-rpg-specials"));
    add(specials,element("h3","","S.P.E.C.I.A.L."));
    var grid=add(specials,element("div","cw-rpg-specials-grid"));
    data.special.forEach(function(s){
      var cell=add(grid,element("div","cw-rpg-special-cell"));
      cell.title=s.label;cell.setAttribute("aria-label",s.label+": "+s.value);
      add(cell,element("strong","",s.code));add(cell,element("span","",s.value));
    });
    var medals=add(left,element("button","cw-rpg-relicary"));
    medals.type="button";
    var seal=add(medals,element("span","cw-rpg-relicary-art"));
    safeArtwork(seal,BASE+"rpg-relicary.svg","");
    var text=add(medals,element("span","cw-rpg-relicary-copy"));
    add(text,element("strong","","ABRIR RELICARIO"));
    add(text,element("small","",data.medals.length+" reconocimientos registrados"));
    medals.addEventListener("click",function(){openMedals(data,medals);});
  }
  function createCenter(layout,data) {
    var center=add(layout,element("section","cw-rpg-paperdoll"));
    var top=add(center,element("div","cw-rpg-paperdoll-head"));
    add(top,element("span","","ROBCO / STATUS"));
    add(top,element("strong","","EQUIPAMIENTO"));
    add(top,element("span","","MÓDULO 07"));
    var board=add(center,element("div","cw-rpg-paperdoll-stage"));
    var doll=add(board,element("div","cw-rpg-paperdoll-screen"));
    safeArtwork(doll,BASE+"rpg-survivor-doll.svg","Esquema central del superviviente");
    SLOT_INFO.forEach(function(slot){attachSlot(board,data,slot);});
    var foot=add(center,element("div","cw-rpg-paperdoll-foot"));
    add(foot,element("span","","Selecciona una ranura para inspeccionar los objetos compatibles"));
    add(foot,element("span","","Los objetos sin tag permanecen en Mochila"));
  }
  function createRight(layout,data){
    var right=add(layout,element("aside","cw-rpg-right-panel"));
    var vitals=add(right,element("section","cw-rpg-vitals"));
    add(vitals,element("h3","","ESTADO VITAL"));
    add(vitals,meter("PUNTOS DE VIDA",data.hp,data.hpMax,"hp"));
    add(vitals,meter("DEFENSA",data.def,data.defMax,"def"));
    var transport=add(right,element("button","cw-rpg-transport"));
    transport.type="button";
    var small=add(transport,element("span","cw-rpg-transport-kicker","ESTACIÓN DE TRANSPORTE"));
    add(transport,element("strong","","MEDIO DE TRANSPORTE"));
    var image=add(transport,element("span","cw-rpg-transport-art"));
    var current=data.transport[0];
    safeArtwork(image,current&&current.image||BASE+"compass-dial.svg","");
    add(transport,element("span","cw-rpg-transport-label",current?current.name:"Sin transporte asignado"));
    add(transport,element("span","cw-rpg-transport-action","INSPECCIONAR ↗"));
    transport.addEventListener("click",function(){openTransport(data,transport);});
    var notes=add(right,element("div","cw-rpg-console-notes"));
    add(notes,element("strong","","IDENTIFICADOR DE SISTEMA"));
    add(notes,element("span","","Información obtenida de la hoja RPG visible del foro."));
    add(notes,element("span","","La interfaz no altera las pertenencias almacenadas."));
  }
  function buildPanel(data) {
    var panel=element("section","cw-rpg-inventory-reader");
    panel.id="cw-rpg-inventory-reader";
    panel.setAttribute("aria-label","Inventario RPG del personaje");
    var head=add(panel,element("header","cw-rpg-inventory-head"));
    add(head,element("span","cw-rpg-inventory-kicker","PIP-BOY / ARCHIVO ROBCO"));
    add(head,element("h2","","INVENTARIO DEL PERSONAJE"));
    add(head,element("p","","Estado, equipamiento y suministros del superviviente"));
    var layout=add(panel,element("div","cw-rpg-main-layout"));
    createLeft(layout,data);createCenter(layout,data);createRight(layout,data);
    var foot=add(panel,element("footer","cw-rpg-inventory-footer"));
    add(foot,element("span","","HOJA RPG / MODO CONSULTA · CANTIDADES Y ESTADÍSTICAS REALES"));
    add(foot,element("span","","SISTEMA DE GESTIÓN: FOROACTIVO"));
    return panel;
  }
  function makeOverlay(kind,trigger) {
    closeModal();
    state.lastFocus=trigger||document.activeElement;
    var overlay=element("div","cw-rpg-overlay cw-rpg-overlay-"+kind);
    var dialog=add(overlay,element("section","cw-rpg-modal"));
    dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");
    var head=add(dialog,element("header","cw-rpg-modal-head"));
    var copy=add(head,element("div","cw-rpg-modal-titles"));
    add(copy,element("small","","ROBCO / TERMINAL DE CONSULTA"));
    var title=add(copy,element("h2","","REGISTROS DEL YERMO"));
    title.id="cw-rpg-modal-title";
    dialog.setAttribute("aria-labelledby",title.id);
    var close=add(head,element("button","cw-rpg-modal-close","×"));
    close.type="button";close.setAttribute("aria-label","Cerrar ventana");
    close.addEventListener("click",closeModal);
    overlay.addEventListener("click",function(e){if(e.target===overlay)closeModal();});
    overlay.addEventListener("keydown",function(e){
      if(e.key==="Escape"){e.preventDefault();closeModal();return;}
      if(e.key!=="Tab")return;
      var focusable=Array.prototype.filter.call(overlay.querySelectorAll("button,input,[href],[tabindex]"),function(el){
        return !el.disabled && !el.hidden && el.tabIndex!==-1;
      });
      if(!focusable.length)return;
      var first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    });
    document.body.appendChild(overlay);
    state.modal=overlay;
    state.oldOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    close.focus();
    return {root:overlay,dialog:dialog,title:title,close:close};
  }
  function closeModal() {
    if(!state.modal)return;
    state.modal.remove();
    state.modal=null;
    document.body.style.overflow=state.oldOverflow;
    if(state.lastFocus&&document.contains(state.lastFocus))state.lastFocus.focus();
    state.lastFocus=null;
  }
  function renderItem(rec) {
    var btn=element("button","cw-rpg-item-row");btn.type="button";
    var art=add(btn,element("span","cw-rpg-item-image"));
    safeArtwork(art,rec.image||BASE+"equipment-slot.svg","");
    var body=add(btn,element("span","cw-rpg-item-copy"));
    add(body,element("strong","",rec.name));
    add(body,element("small","",(rec.description||"Sin descripción").slice(0,120)));
    var meta=add(btn,element("span","cw-rpg-item-qty","x"+rec.quantity));
    return btn;
  }
  function showDetail(place,rec) {
    place.replaceChildren();
    var art=add(place,element("div","cw-rpg-item-detail-art"));
    safeArtwork(art,rec.image||BASE+"equipment-slot.svg","");
    add(place,element("h3","",rec.name));
    add(place,element("p","",rec.description||"Este objeto no tiene descripción registrada."));
    var stats=add(place,element("dl","cw-rpg-item-detail-stats"));
    [["Cantidad",rec.quantity],["Usos",rec.uses],["Tags",rec.tags.filter(function(t){return t!=="equipped";}).join(", ")||"Sin etiqueta"]].forEach(function(pair){
      add(stats,element("dt","",pair[0]));add(stats,element("dd","",pair[1]));
    });
    add(place,element("span","cw-rpg-inspection-status","INSPECCIÓN / SIN CAMBIOS EN EL INVENTARIO"));
  }
  function inventoryRecords(data,id) {
    if(id==="backpack")return data.all.filter(function(r){
      return !r.tags.includes("medal")&&!r.tags.includes("transport");
    });
    return slotItems(data,id);
  }
  function openInventory(id,data,trigger){
    var slot=SLOT_INFO.find(function(s){return s.id===id;});
    var records=inventoryRecords(data,id);
    var modal=makeOverlay("inventory",trigger);
    modal.title.textContent=id==="backpack"?"MOCHILA / INVENTARIO":"RANURA / "+slot.label;
    var tools=add(modal.dialog,element("div","cw-rpg-list-tools"));
    add(tools,element("span","",records.length+" objetos disponibles"));
    var input=add(tools,element("input","cw-rpg-item-search"));
    input.type="search";input.placeholder="Buscar objeto...";input.setAttribute("aria-label","Buscar objeto de inventario");
    var layout=add(modal.dialog,element("div","cw-rpg-modal-body"));
    var list=add(layout,element("div","cw-rpg-list"));list.setAttribute("aria-label","Objetos encontrados");
    var detail=add(layout,element("aside","cw-rpg-item-detail"));
    function update(){
      var term=norm(input.value);
      var found=records.filter(function(r){return !term||norm(r.name+" "+r.description+" "+r.tags.join(" ")).includes(term);});
      list.replaceChildren();detail.replaceChildren();
      if(!found.length){
        var note=add(list,element("p","cw-rpg-empty-note",records.length?"Sin coincidencias.":"No hay objetos compatibles registrados."));
        if(!records.length&&id!=="backpack")add(note,element("small","",
          "Para mostrar un objeto aquí, añade ["+id+"] al nombre o descripción dentro del campo Inventario/Mochila."));
        add(detail,element("p","cw-rpg-empty-note","Selecciona un objeto para inspeccionar sus datos."));
        return;
      }
      found.forEach(function(rec,index){
        var btn=renderItem(rec);
        if(index===0)btn.classList.add("is-selected");
        btn.addEventListener("click",function(){
          Array.prototype.forEach.call(list.querySelectorAll(".cw-rpg-item-row"),function(b){b.classList.remove("is-selected");});
          btn.classList.add("is-selected");showDetail(detail,rec);
        });
        add(list,btn);
      });
      showDetail(detail,found[0]);
    }
    input.addEventListener("input",update);update();
  }
  function openMedals(data,trigger) {
    var modal=makeOverlay("medals",trigger);
    modal.title.textContent="RELICARIO / MEDALLERO";
    var body=add(modal.dialog,element("div","cw-rpg-medals-modal"));
    var band=add(body,element("div","cw-rpg-relicary-hero"));
    safeArtwork(band,BASE+"rpg-relicary.svg","Relicario de reconocimientos");
    add(band,element("strong","",data.medals.length+" RECONOCIMIENTOS REGISTRADOS"));
    var grid=add(body,element("div","cw-rpg-medals-grid"));
    if(!data.medals.length)add(grid,element("p","cw-rpg-empty-note","Aún no se han registrado medallas para este personaje."));
    data.medals.forEach(function(rec){
      var medal=add(grid,element("article","cw-rpg-medal-card"));
      var art=add(medal,element("div","cw-rpg-medal-art"));
      safeArtwork(art,rec.image||BASE+"personnel-badge.svg","");
      add(medal,element("h3","",rec.name));
      add(medal,element("p","",rec.description||"Sin descripción registrada"));
    });
  }
  function openTransport(data,trigger) {
    var modal=makeOverlay("transport",trigger);
    modal.title.textContent="TRANSPORTE / HANGAR";
    var area=add(modal.dialog,element("div","cw-rpg-transport-modal"));
    if(!data.transport.length) {
      var empty=add(area,element("div","cw-rpg-transport-empty"));
      safeArtwork(empty,BASE+"compass-dial.svg","");
      add(empty,element("p","","No hay ningún vehículo ni montura registrados."));
      return;
    }
    data.transport.forEach(function(rec){
      var tile=add(area,element("article","cw-rpg-vehicle-record"));
      var art=add(tile,element("div","cw-rpg-vehicle-art"));
      safeArtwork(art,rec.image||BASE+"compass-dial.svg",rec.name);
      var text=add(tile,element("div","cw-rpg-vehicle-info"));
      add(text,element("span","cw-rpg-transport-kicker","MEDIO REGISTRADO"));
      add(text,element("h3","",rec.name));
      add(text,element("p","",rec.description||"Sin información adicional registrada."));
      add(text,element("span","","Estado: "+(data.transportStatus||"No indicado")));
    });
  }
  function isRPGPage() {
    if(window.CW_RPG_PREVIEW===true && /preview-(?:rpg|profile)\.html$/i.test(location.pathname))return true;
    if(document.getElementById("cw-profile-rpg")&&document.getElementById("cw-profile-root"))return true;
    return /^\/u\d+rpg(?:sheet)?(?:[-\/]|$)/i.test(location.pathname)||
      /^\/rpg_sheet(?:_edit)?(?:\.php|\.forum)?$/i.test(location.pathname)||
      (/^\/profile(?:\.forum)?$/i.test(location.pathname)&&/(?:^|&)page_profil=rpg(?:&|$)/i.test(location.search.slice(1)));
  }
  function start() {
    if(!isRPGPage()||document.getElementById("cw-rpg-inventory-reader"))return;
    var profile=document.getElementById("cw-profile-root");
    var source=profile||document.querySelector("#main-content,#page-body,#main")||document.body;
    var data=readData(source);
    var panel=buildPanel(data);
    if(profile) {
      var anchor=profile.querySelector("#cw-profile-rpg");
      if(anchor)profile.insertBefore(panel,anchor);
      else profile.appendChild(panel);
      profile.classList.add("cw-rpg-layout-ready");
      Array.prototype.forEach.call(profile.querySelectorAll(".cw-profile-tabs a"),function(a){
        if(a.getAttribute("href")==="#cw-profile-equipment")a.href="#cw-rpg-inventory-reader";
        if(a.getAttribute("href")==="#cw-profile-special")a.href="#cw-rpg-inventory-reader";
      });
    }else {
      var pos=source.querySelector(".panel,form,.rpg-sheet,.rpgsheet");
      if(pos && pos.parentNode===source)source.insertBefore(panel,pos);
      else source.insertBefore(panel,source.firstChild);
    }
    state.panel=panel;
  }
  window.CWRPGInventory=Object.freeze({
    version:"0.20.0",parseRecords:parseRecords,normalize:norm,canonicalTag:canonical,
    filterForSlot:function(records,slot){return records.filter(function(r){return (r.tags||[]).includes(slot);});},
    parseMeter:numberBar
  });
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();