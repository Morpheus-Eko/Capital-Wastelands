#!/usr/bin/env node
/* Capital Wastelands v0.21 — native profile editor visual integration.
 * Checks route selection, asset linkage and non-mutating form adaptation.
 */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const load=(file)=>fs.readFileSync(path.join(root,file),"utf8");
const source=load("js/modules/profile-editor.js");
new vm.Script(source,{filename:"js/modules/profile-editor.js"});
function route(pathname,search){
  const win={};
  const doc={readyState:"loading",addEventListener(){}};
  vm.runInNewContext(source,{
    window:win,document:doc,URLSearchParams,
    location:{pathname,search}
  },{filename:"js/modules/profile-editor.js"});
  return !!win.__cwProfileEditor;
}
assert.equal(route("/profile","?mode=editprofile"),true);
assert.equal(route("/profile","?mode=editprofile&page_profil=avatar"),true);
assert.equal(route("/profile","?mode=editprofile&page_profil=preferences"),true);
assert.equal(route("/profile","?mode=editprofile&page_profil=inventory"),true);
assert.equal(route("/profile.forum","?mode=editprofile&page_profil=avatar"),true);
assert.equal(route("/profile","?page_profil=signature"),true);
assert.equal(route("/profile","?mode=viewprofile"),false);
assert.equal(route("/u123-sobreviviente",""),false);
assert.equal(route("/memberlist",""),false);
assert.equal(route("/preview-profile-editor.html",""),true);

const css=load("css/profile-editor.css");
for(const token of [
  "cw-page-profile-edit","cw-profile-editor-hero","cw-profile-editor-insignia",
  "cw-editor-native-tabs","#tabs","fieldset dl",".panel dl",
  'input[type="radio"]','input[type="checkbox"]','input[type="password"]',
  "submit-buttons","max-width:610px","terminal-grid.svg"
]) assert.ok(css.includes(token),"Perfil sin estilo: "+token);

const runtime=load("js/runtime-master.js");
assert.match(runtime,/IS_PROFILE_EDIT/,"No se detecta el editor");
assert.ok(runtime.includes('IS_PROFILE_EDIT ? optionalCSS("css/profile-editor.css")'),
  "No se carga el CSS de edición");
assert.ok(runtime.includes('IS_PROFILE_EDIT ? optionalJS("js/modules/profile-editor.js")'),
  "No se carga el adaptador de edición");
const preview=load("preview-profile-editor.html");
assert.ok(preview.includes('id="tabs"'));
assert.ok(preview.includes('id="cp-main"'));
assert.ok(preview.includes('id="register"'));
assert.ok(preview.includes('Información de Registro'));
assert.ok(preview.includes('Perfil personalizado'));
assert.ok(preview.includes('js/modules/profile-editor.js'));
assert.ok(preview.includes('css/profile-editor.css'));
assert.match(preview,/<button[^>]*type="button"[^>]*disabled[^>]*>/,'La vista previa debe tener Guardar deshabilitado');
assert.ok(!preview.includes("<form"),"La demostración no debe enviar formularios reales");
assert.doesNotMatch(source,/fetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(|requestSubmit\s*\(/,
  "El adaptador no debe enviar ni editar datos de la cuenta");
assert.ok(!source.includes("innerHTML="),"No reemplazar contenido nativo");
process.stdout.write("✓ Editor RobCo: rutas, diseño, campos nativos y ausencia de escrituras verificados.\n");