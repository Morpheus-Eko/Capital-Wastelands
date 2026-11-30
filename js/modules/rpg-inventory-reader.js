/*
 * CAPITAL WASTELANDS / RPG INVENTORY READ-ONLY ADAPTER v0.18
 * The data source is always Foroactivo's CURRENT native RPG sheet.
 * This module never saves, edits, posts, synchronizes, or fabricates items.
 * Native forms and Game Master controls remain visible and functional.
 */
(function () {
  "use strict";
  if (window.CWRPGInventory) return;

  function normalize(s) {
    s=String(s||"").toLowerCase();
    if(s.normalize)s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return s.replace(/[^\w]+/g," ").trim();
  }
  function safeImage(value) {
    if(!value)return "";
    try {
      var u=new URL(String(value).trim(),location.href || location.origin);
      return /^https?:$/.test(u.protocol) ? u.href : "";
    } catch(e) {return "";}
  }
  function parseRecords(value) {
    return String(value||"").replace(/\r/g,"").split(/\n/).reduce(function(out,line){
      if(!line.trim())return out;
      var parts=line.split("|");
      // Preserve the original 5-field convention, including descriptions
      // with an additional "|" separator.
      var name=(parts[0]||"").trim();
      if(!name)return out;
      out.push({
        name:name,
        quantity:(parts[1]||"").trim()||"1",
        uses:(parts[2]||"").trim()||"—",
        image:safeImage((parts[3]||"").trim()),
        description:parts.length>4 ? parts.slice(4).join("|").trim() : ""
      });
      return out;
    },[]);
  }
  // Export only read-only helpers for testing/future GitHub modules.
  window.CWRPGInventory=Object.freeze({
    version:"0.18.0",parseRecords:parseRecords,normalize:normalize
  });

  function textOf(el) {
    if(!el)return "";
    var controls=el.querySelectorAll("textarea, input:not([type=hidden]), select");
    if(controls.length && !el.textContent.trim()) {
      var ctr=controls[0];
      return String(ctr.value||"").trim();
    }
    var clone=el.cloneNode(true);
    Array.prototype.forEach.call(clone.querySelectorAll("br"),function(br){
      br.parentNode.replaceChild(document.createTextNode("\n"),br);
    });
    Array.prototype.forEach.call(clone.querySelectorAll("p,li,div"),function(node){
      if(node.parentNode && node.parentNode!==clone)node.appendChild(document.createTextNode("\n"));
    });
    return String(clone.textContent||"").replace(/\u00a0/g," ").replace(/\r/g,"").trim();
  }
  function collectFields(root) {
    var fields=new Map();
    function add(label,value) {
      var key=normalize(label);
      value=String(value||"").trim();
      if(!key || !value || /^(nombre de usuario|contraseña|password|buscar|conectarse)$/.test(key))return;
      if(!fields.has(key))fields.set(key,value);
    }
    Array.prototype.forEach.call(root.querySelectorAll("dl"),function(dl){
      var dt=dl.querySelector("dt"),dd=dl.querySelector("dd");
      if(dt&&dd)add(textOf(dt),textOf(dd));
    });
    Array.prototype.forEach.call(root.querySelectorAll("tr"),function(row){
      var label=row.querySelector("th,td");
      if(!label)return;
      var value=label.nextElementSibling;
      if(value&&/^(td|th)$/i.test(value.tagName))add(textOf(label),textOf(value));
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-cw-field-row]"),function(row){
      var label=row.querySelector("[data-cw-field-label]");
      var value=row.querySelector("[data-cw-field-value]");
      if(label&&value)add(textOf(label),textOf(value));
    });
    // The native edit sheet can expose controls in field wrappers. Only read
    // values already in the DOM. No submit events or write calls are made.
    Array.prototype.forEach.call(root.querySelectorAll(".rpg_field, .rpg-field, .field-row"),function(row){
      var label=row.querySelector("label,.field_name,.field-label");
      var value=row.querySelector("textarea,input:not([type=hidden]),select,.field_value,.field-value");
      if(label&&value)add(textOf(label), value.matches("input,textarea,select") ? value.value : textOf(value));
    });
    return fields;
  }
  function lookup(fields,names) {
    var keys=Array.from(fields.keys());
    for(var i=0;i<names.length;i++){
      var key=normalize(names[i]);
      if(fields.has(key))return fields.get(key);
      var match=keys.find(function(s){return s===key || s.startsWith(key+" ") || s.endsWith(" "+key);});
      if(match)return fields.get(match);
    }
    return "";
  }
  function element(tag,cls,text) {
    var el=document.createElement(tag);
    if(cls)el.className=cls;
    if(typeof text==="string")el.textContent=text;
    return el;
  }
  function card(rec) {
    var item=element("article","cw-rpg-inventory-item");
    var imgBox=element("div","cw-rpg-inventory-item-art");
    if(rec.image) {
      var img=element("img");img.src=rec.image;img.loading="lazy";img.alt="";
      img.onerror=function(){img.remove();};
      imgBox.appendChild(img);
    } else imgBox.appendChild(element("span","cw-rpg-inventory-fallback","▣"));
    item.appendChild(imgBox);
    var content=element("div","cw-rpg-inventory-item-data");
    content.appendChild(element("strong","",rec.name));
    if(rec.description)content.appendChild(element("p","",rec.description));
    var chips=element("div","cw-rpg-inventory-tags");
    chips.appendChild(element("span","","Cant. "+rec.quantity));
    if(rec.uses!=="—")chips.appendChild(element("span","","Usos "+rec.uses));
    content.appendChild(chips);item.appendChild(content);
    return item;
  }
  function section(title,subtitle) {
    var details=element("details","cw-rpg-inventory-section");
    details.open=true;
    var summary=element("summary");
    summary.appendChild(element("strong","",title));
    if(subtitle)summary.appendChild(element("small","",subtitle));
    details.appendChild(summary);
    return details;
  }
  function fillGrid(records,holder) {
    var grid=element("div","cw-rpg-inventory-grid");
    records.forEach(function(rec){grid.appendChild(card(rec));});
    holder.appendChild(grid);
  }
  function isSheet() {
    return (window.CW_RPG_PREVIEW === true && /\/preview-rpg\.html$/i.test(location.pathname)) ||
      /^\/u\d+rpg(?:sheet)?(?:[-\/]|$)/i.test(location.pathname) ||
      /rpg_sheet/i.test(location.pathname) ||
      (/^\/profile(?:\.forum)?$/i.test(location.pathname) &&
       /(?:^|&)page_profil=rpg(?:&|$)/i.test(location.search.slice(1)));
  }
  function start() {
    if(!isSheet() || document.getElementById("cw-rpg-inventory-reader"))return;
    var root=document.querySelector("#main-content, #page-body, #main")||document.body;
    var fields=collectFields(root);
    var backpack=parseRecords(lookup(fields,["mochila","inventario"]));
    var medals=parseRecords(lookup(fields,["logros","reconocimientos","medallas"]));
    var slots=[
      {name:"Arma",value:lookup(fields,["arma principal","arma equipada","arma"])},
      {name:"Armadura",value:lookup(fields,["armadura","proteccion"])},
      {name:"Accesorio",value:lookup(fields,["accesorio","accesorios"])},
      {name:"Consumible",value:lookup(fields,["consumible","consumibles"])}
    ].filter(function(s){return !!s.value;});
    var specials=["fuerza","percepcion","resistencia","carisma","inteligencia","agilidad","suerte"].map(function(s){
      return {name:s,value:lookup(fields,[s])};
    }).filter(function(s){return !!s.value;});
    if(!backpack.length && !medals.length && !slots.length && !specials.length)return;

    var panel=element("section","cw-rpg-inventory-reader");
    panel.id="cw-rpg-inventory-reader";
    panel.setAttribute("aria-label","Consulta del inventario RPG existente");
    var header=element("header","cw-rpg-inventory-head");
    header.appendChild(element("span","cw-rpg-inventory-kicker","RobCo / Consulta de la ficha RPG"));
    header.appendChild(element("h2","","Suministros del superviviente"));
    header.appendChild(element("p","","Datos visibles de la hoja original de Foroactivo. Los campos y permisos de edición permanecen intactos."));
    panel.appendChild(header);
    if(specials.length) {
      var stats=section("S.P.E.C.I.A.L.","Atributos registrados");
      var row=element("div","cw-rpg-special-strip");
      specials.forEach(function(f){
        var stat=element("div","cw-rpg-special-stat");
        stat.appendChild(element("span","",f.name));
        stat.appendChild(element("strong","",f.value));
        row.appendChild(stat);
      });stats.appendChild(row);panel.appendChild(stats);
    }
    if(slots.length) {
      var equipped=section("Equipo","Ranuras registradas en la ficha");
      var slotRow=element("div","cw-rpg-equipped-grid");
      slots.forEach(function(slot){
        var records=parseRecords(slot.value);
        if(!records.length)return;
        var box=element("div","cw-rpg-equipped-slot");
        box.appendChild(element("span","cw-rpg-equipment-label",slot.name));
        box.appendChild(card(records[0]));
        slotRow.appendChild(box);
      });
      equipped.appendChild(slotRow);
      if(slotRow.children.length)panel.appendChild(equipped);
    }
    if(backpack.length) {
      var bag=section("Mochila",backpack.length+" registros recuperados");
      fillGrid(backpack,bag);panel.appendChild(bag);
    }
    if(medals.length) {
      var achievements=section("Logros y medallas",medals.length+" reconocimientos");
      achievements.open=false;
      fillGrid(medals,achievements);panel.appendChild(achievements);
    }
    var note=element("div","cw-rpg-inventory-footer");
    note.appendChild(element("span","","Visualización de solo lectura • No altera cantidades, usos, objetos ni permisos."));
    panel.appendChild(note);
    var place=root.querySelector(".panel, form, .rpg-sheet, .rpgsheet");
    if(place&&place.parentNode===root)root.insertBefore(panel,place);
    else root.insertBefore(panel,root.firstChild);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  else start();
})();