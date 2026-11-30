#!/usr/bin/env node
/* Capital Wastelands v0.20 — offline RPG inventory interaction validation.
 * No real-user information, login, API calls or browser network required.
 */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const {URL}=require("node:url");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const source=read("js/modules/rpg-inventory-reader.js");
new vm.Script(source,{filename:"js/modules/rpg-inventory-reader.js"});
new vm.Script(read("js/runtime-master.js"),{filename:"js/runtime-master.js"});
const mock={};
const document={readyState:"loading",addEventListener(){}};
const location={
  pathname:"/u1rpgsheet",
  href:"https://wastelands-purebas1.foroactivo.com/u1rpgsheet",
  origin:"https://wastelands-purebas1.foroactivo.com",
  search:""
};
vm.runInNewContext(source,{window:mock,document,location,URL},{filename:"js/modules/rpg-inventory-reader.js"});
const api=mock.CWRPGInventory;
assert.ok(api,"No se exportó la API de consulta");
assert.equal(api.version,"0.20.0");
const rec=api.parseRecords("Botiquín|2|1|https://example.org/kit.png|Primeros auxilios")[0];
assert.equal(rec.name,"Botiquín");
assert.equal(rec.quantity,"2");
assert.equal(rec.uses,"1");
assert.equal(rec.image,"https://example.org/kit.png");
assert.equal(rec.description,"Primeros auxilios");
assert.equal(api.normalize("Percepción"),"percepcion");
assert.equal(api.parseRecords(" \n\n").length,0);
assert.equal(api.parseRecords("Agua|3|2||Reserva\nChatarra|9|—||Taller").length,2);
assert.equal(api.parseRecords("Arma|1|1||Daño | eléctrico")[0].description,"Daño | eléctrico");
assert.equal(api.parseRecords("Fallo|1|1|javascript:alert(1)|Ninguno")[0].image,"");
assert.equal(api.canonicalTag("brazo"),"arms");
assert.equal(api.canonicalTag("pierna"),"legs");
assert.equal(api.canonicalTag("arma"),"weapon");
assert.equal(api.canonicalTag("offhand"),"offhand");

const items=api.parseRecords([
  "Casco [head]|1|—||Protección de cabeza",
  "Peto|1|—||Blindaje [chest]",
  "Brazales|1|—||[arms] Ligero",
  "Grebas|1|—||Ligero [legs]",
  "Rifle|1|5||[weapon] Arma principal",
  "Escudo|1|—||Escudo improvisado|offhand,equipped",
  "Botiquín|2|1||Curación",
  "Medalla [medal]|1|—||Reconocimiento",
  "Vehículo [transport]|1|—||Montura",
].join("\n"));
for(const [tag,name] of [
  ["head","Casco"],["chest","Peto"],["arms","Brazales"],["legs","Grebas"],
  ["weapon","Rifle"],["offhand","Escudo"],["medal","Medalla"],["transport","Vehículo"]
]){
  const found=api.filterForSlot(items,tag);
  assert.equal(found.length,1,"Filtro inesperado: "+tag);
  assert.ok(found[0].name.includes(name),"Objeto erróneo para "+tag);
}
const equipped=api.filterForSlot(items,"offhand")[0];
assert.equal(equipped.equipped,true);
assert.equal(equipped.description,"Escudo improvisado");
assert.equal(api.filterForSlot(items,"head").some(r=>r.name==="Botiquín"),false);
const meter=api.parseMeter("86/120","");
assert.equal(meter.now,86);
assert.equal(meter.max,120);
assert.ok(meter.percent>71 && meter.percent<72);
assert.equal(api.parseMeter("44","").percent,null,"No inventar el valor máximo de HP/DEF");
assert.equal(api.parseMeter("","").now,null,"No inventar valores sin datos");

const styles=read("css/rpg-inventory-reader.css");
for(const token of [
  ".cw-rpg-main-layout",".cw-rpg-paperdoll-stage",".cw-rpg-slot-head",
  ".cw-rpg-slot-backpack",".cw-rpg-character-panel",".cw-rpg-specials-grid",
  ".cw-rpg-vitals",".cw-rpg-meter-hp",".cw-rpg-meter-def",
  ".cw-rpg-overlay",".cw-rpg-modal-body",".cw-rpg-medals-grid",
  ".cw-rpg-vehicle-record"
]){
  assert.ok(styles.includes(token),"Falta estilo funcional: "+token);
}
for(const asset of ["assets/ui/rpg-survivor-doll.svg","assets/ui/rpg-relicary.svg"]){
  assert.ok(fs.existsSync(path.join(root,asset)),"Asset ausente: "+asset);
}
const runtime=read("js/runtime-master.js");
assert.ok(runtime.includes("(IS_RPG || IS_PROFILE) ? optionalCSS(\"css/rpg-inventory-reader.css\")"));
assert.ok(runtime.includes("(IS_RPG || IS_PROFILE) ? optionalJS(\"js/modules/rpg-inventory-reader.js\")"));
for(const file of ["preview-rpg.html","preview-profile.html"]){
  const html=read(file);
  assert.ok(html.includes('js/modules/rpg-inventory-reader.js'),file+" no carga la interfaz");
  assert.ok(html.includes('css/rpg-inventory-reader.css'),file+" no carga los estilos");
}
assert.ok(read("preview-rpg.html").includes("CW_RPG_PREVIEW = true"));
assert.doesNotMatch(source,/\bfetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(/,
  "La interfaz no debe escribir ni llamar a endpoints de Foroactivo");
assert.ok(source.includes("closeModal")&&source.includes("openInventory")&&source.includes("openMedals")&&source.includes("openTransport"));
process.stdout.write("✓ RPG v0.20: etiquetas, 7 slots, barras sin datos ficticios, ventanas y previsualizaciones verificados.\n");
