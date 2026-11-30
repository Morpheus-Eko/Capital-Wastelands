#!/usr/bin/env node
/* Offline validation for the read-only RPG inventory integration.
 * No real users, network calls or Foroactivo data are accessed.
 */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const {URL}=require("node:url");
const root=path.resolve(__dirname,"..");
const load=p=>fs.readFileSync(path.join(root,p),"utf8");

const modulePath="js/modules/rpg-inventory-reader.js";
const source=load(modulePath);
new vm.Script(source,{filename:modulePath});
new vm.Script(load("js/runtime-master.js"),{filename:"js/runtime-master.js"});
const browser={};
const document={readyState:"loading",addEventListener(){}};
const location={pathname:"/u1rpgsheet",origin:"https://wastelands-purebas1.foroactivo.com",search:""};
vm.runInNewContext(source,{window:browser,document,location,URL},{filename:modulePath});
const api=browser.CWRPGInventory;
assert.ok(api,"El lector no exportó sus utilidades");
const sample=api.parseRecords("Botiquín|2|1|https://example.org/kit.png|Primeros auxilios")[0];
assert.equal(sample.name,"Botiquín");
assert.equal(sample.quantity,"2");
assert.equal(sample.uses,"1");
assert.equal(sample.description,"Primeros auxilios");
assert.equal(sample.image,"https://example.org/kit.png");
assert.equal(api.parseRecords("Agua|3|2||Reserva\nChatarra|9|—||Taller").length,2);
assert.equal(api.parseRecords("Arma|1|1||Daño | eléctrico")[0].description,"Daño | eléctrico");
assert.equal(api.parseRecords("Objeto|1|1|javascript:alert(1)|Prueba")[0].image,"");
assert.equal(api.parseRecords(" \n\n").length,0);
assert.equal(api.normalize("Percepción"),"percepcion");

const css=load("css/rpg-inventory-reader.css");
assert.match(css,/cw-rpg-inventory-reader/,"Faltan los estilos del lector");
assert.match(css,/cw-rpg-inventory-grid/,"Falta la rejilla de objetos");
const runtime=load("js/runtime-master.js");
assert.match(runtime,/IS_RPG/,"El maestro no detecta la hoja RPG nativa");
assert.ok(runtime.includes("js/modules/rpg-inventory-reader.js"),"El maestro no carga el lector RPG");
assert.ok(runtime.includes("css/rpg-inventory-reader.css"),"El maestro no carga su CSS");
const html=load("preview-rpg.html");
assert.ok(html.includes("CW_RPG_PREVIEW = true"),"Vista previa no habilitada");
assert.ok(html.includes("data-cw-slot") || html.includes("<dt>Mochila</dt>"),"Vista previa sin datos RPG");
assert.doesNotMatch(source,/fetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(/,
  "El módulo lector no debe realizar escrituras ni peticiones de red");
process.stdout.write("✓ Inventario RPG: formato original, seguridad, cargador y vista previa verificados.\n");