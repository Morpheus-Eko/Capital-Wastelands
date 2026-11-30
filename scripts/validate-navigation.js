#!/usr/bin/env node
/* Dependency-free validation of the GitHub-only navigation terminal.
 * This tests repository integrity, not live Foroactivo behavior.
 */
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const assert=require("node:assert/strict");

const ROOT=path.resolve(__dirname,"..");
const read=(p)=>fs.readFileSync(path.join(ROOT,p),"utf8");
function checkExists(p,label) {
  assert.ok(fs.existsSync(path.resolve(ROOT,p)),label + ": "+p);
}
function checkJS(file) {
  new vm.Script(read(file),{filename:file});
  process.stdout.write("✓ JavaScript válido: "+file+"\n");
}
function checkCSS(file) {
  const css=read(file);
  let brace=0,comment=false,quote="";
  for(let i=0;i<css.length;i++){
    const ch=css[i],next=css[i+1];
    if(comment){
      if(ch==="*"&&next==="/"){comment=false;i++;}
      continue;
    }
    if(quote){
      if(ch===quote && css[i-1]!=="\\")quote="";
      continue;
    }
    if(ch==="/"&&next==="*"){comment=true;i++;continue;}
    if(ch==='"'||ch==="'"){quote=ch;continue;}
    if(ch==="{")brace++;
    else if(ch==="}"){brace--;assert.ok(brace>=0,file+": llave de cierre inesperada "+i);}
  }
  assert.equal(brace,0,file+": llaves CSS desequilibradas");
  assert.equal(comment,false,file+": comentario CSS sin cerrar");
  assert.equal(quote,"",file+": cadena CSS sin cerrar");
  for(const m of css.matchAll(/url\(\s*(["']?)([^"'()]+)\1\s*\)/g)){
    const url=m[2].trim().split(/[?#]/)[0];
    if(!url.startsWith("../")&&!url.startsWith("./"))continue;
    checkExists(path.join(path.dirname(file),url),"Asset CSS ausente");
  }
  process.stdout.write("✓ CSS y assets válidos: "+file+"\n");
}
function checkPreview(file) {
  const html=read(file);
  for(const m of html.matchAll(/\b(?:href|src)\s*=\s*(["'])([^"']+)\1/gi)) {
    const url=m[2].split(/[?#]/)[0];
    if(!url.startsWith("./")&&!url.startsWith("../"))continue;
    checkExists(path.join(path.dirname(file),url),"Enlace de vista previa ausente");
  }
  assert.match(html,/js\/modules\/navigation-terminal\.js/,"Vista previa sin módulo");
  process.stdout.write("✓ Vista previa enlazada: "+file+"\n");
}
function main(){
  checkJS("js/master.js");
  checkJS("js/runtime-master.js");
  checkJS("js/modules/navigation-terminal.js");
  checkCSS("css/navigation-terminal.css");
  checkPreview("preview-terminal.html");
  const master=read("js/master.js");
  const runtime=read("js/runtime-master.js");
  assert.match(master,/runtime-master\\.js/,"Falta el lanzador de runtime en master.js");
  assert.match(master,/build-info\\.js/,"Falta el identificador de despliegue");
  assert.match(runtime,/VERSION = "\\d+\\.\\d+\\.\\d+"/,"Runtime sin versión semántica");
  assert.match(runtime,/css\\("css\\/navigation-terminal\\.css"\\)/,"Falta la carga CSS");
  assert.match(runtime,/js\\("js\\/modules\\/navigation-terminal\\.js"\\)/,"Falta la carga JS");
  const terminal=read("js/modules/navigation-terminal.js");
  assert.doesNotMatch(terminal,/\bfetch\s*\(|\bXMLHttpRequest\b/,
    "La terminal no debe hacer peticiones remotas");
  assert.match(terminal,/\bcw-terminal-favorites-v1\b/,"Falta almacenamiento de favoritos");
  assert.match(terminal,/\bcw-terminal-recent-v1\b/,"Falta almacenamiento de recents");
  assert.match(terminal,/aria-modal/,"Falta el diálogo accesible");
  process.stdout.write("✓ Integridad de la terminal v0.7 verificada.\n");
}
try{main();}catch(error){
  process.stderr.write("✗ "+String(error&&error.stack||error)+"\n");
  process.exitCode=1;
}
