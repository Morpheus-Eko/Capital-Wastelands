#!/usr/bin/env node
/* Capital Wastelands v0.23 — illustrated sector portal regression checks.
 * Source of sector titles, forum links, descriptions and activity: Foroactivo.
 * The only custom sector URL is a same-origin query parameter on the index.
 */
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const {URL,URLSearchParams}=require("node:url");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const source=read("js/modules/sector-portals.js");
const native=read("js/modules/subforum-interior.js");
const runtime=read("js/runtime-master.js");
new vm.Script(source,{filename:"js/modules/sector-portals.js"});
new vm.Script(native,{filename:"js/modules/subforum-interior.js"});
new vm.Script(runtime,{filename:"js/runtime-master.js"});
const mock={};
const origin="https://wastelands-purebas1.foroactivo.com";
vm.runInNewContext(source,{
  window:mock,
  document:{readyState:"loading",addEventListener(){}},
  location:{origin,href:origin+"/",pathname:"/",search:""},
  URL,URLSearchParams
});
const api=mock.CWSectorPortals;
assert.ok(api);
assert.equal(api.version,"0.23.3");
assert.equal(api.slug("El Yermo Capital"),"el-yermo-capital");
assert.equal(api.slug("Refugios y Supervivencia"),"refugios-y-supervivencia");
assert.equal(api.slug("  Río de la Plata  "),"rio-de-la-plata");
assert.equal(api.linkTo("el-yermo-capital"),"/?cw_sector=el-yermo-capital");
assert.equal(api.linkTo(""),"/");
assert.ok(source.includes("new URL(location.pathname,location.origin)"),"Los enlaces deben permanecer en Foroactivo");
assert.ok(source.includes('QUERY_KEY = "cw_sector"'));
assert.ok(source.includes("var requested=new URLSearchParams(location.search).get(QUERY_KEY)"));
assert.ok(source.includes("mountRoute(root,group,entries,requested)"));
assert.ok(source.includes("buildCover(cat,entry.rows,index,entry.key)"));
assert.ok(source.includes('make("a","cw-sector-cover")'),"Las portadas deben ser enlaces, no botones desplegables");
assert.ok(source.includes("cover.href=linkTo(key)"));
assert.ok(source.includes('make("span","cw-sector-cover-art")'),"Falta imagen por portada");
assert.ok(source.includes("previewsFor(rows)"),"Faltan los nombres reales de subforos");
assert.ok(source.includes('row.querySelector(".cw-subforum-links a")'),"No se reconocen subforos reales");
assert.ok(source.includes('row.querySelector(\'.cw-forum-last a[href*="/t"]\')'),"Falta vista previa de últimos temas");
assert.ok(source.includes('root.dataset.cwSectorActive=active.key'));
assert.ok(source.includes("buildRouteHeading(active.category,active.rows,active.key)"));
assert.ok(source.includes('titleFor(active.category)'));
assert.ok(source.includes('title=first&&first.textContent.trim() || "SECTOR "+number'),
  "Una categoría vacía no puede producir un título invisible");
assert.doesNotMatch(source,/aria-expanded|toggleBody|\.hidden\s*=\s*!/, "No se deben crear acordeones");
assert.doesNotMatch(source,/\bfetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(/, "Nunca extraer ni modificar datos externos");
const portalCSS=read("css/sector-portals.css");
const interiorCSS=read("css/subforum-interior.css");
for(const c of [
  ".cw-sector-cover-index",".cw-sector-cover-art",".cw-sector-cover-preview",
  ".cw-sector-cover-preview-entry",".cw-sector-cover-action",
  ".cw-sector-destination",".cw-sector-destination-back",
  ".cw-sector-selected",".cw-forum-card"
])assert.ok(portalCSS.includes(c),"Falta CSS de portadas/rutas: "+c);
// The INDEX must now be a single column. The separate sector interior
// may legitimately use two columns for its individual subforum cards.
const coverCSS=portalCSS.split("/* Dedicated URL:")[0];
assert.ok(coverCSS.includes("grid-template-columns:minmax(0,1fr)!important"),
  "Las portadas del índice deben ocupar una sola columna");
assert.ok(coverCSS.includes("min-height:310px!important"),
  "Conservar el alto aprobado de los rectángulos");
assert.ok(coverCSS.includes("font:900 clamp(40px,5.1vw,78px)"),
  "El título debe ser el protagonista en tipografía Fallout");
assert.ok(coverCSS.includes("opacity:.85!important"),
  "La imagen de fondo debe ser mucho más visible");
assert.ok(coverCSS.includes("margin:auto 0 0!important"),
  "Los indicadores de subforos deben estar en la zona inferior");
assert.ok(coverCSS.includes("width:auto!important") && coverCSS.includes("align-self:flex-end!important"),
  "El control Entrar al sector debe ser compacto, no a todo lo ancho");
assert.ok(coverCSS.includes(".cw-sector-cover-preview-entry small"),
  "Ocultar el texto secundario de última actividad dentro de los indicadores");
assert.ok(portalCSS.includes("cw-sector-cover-index .cw-sector-as-cover > :is(.cw-category-header,.cw-category-body)"),
  "No se oculta el contenido nativo únicamente en portada");
for(const c of [
  ".cw-subforum-archive",".cw-subforum-archive-intro",
  ".cw-subforum-poster",".cw-subforum-enter",
  ".cw-forum-stats",".cw-forum-last"
])assert.ok(interiorCSS.includes(c),"Falta CSS del foro interior: "+c);
assert.ok(native.includes(".cw-sector-subforums"));
assert.ok(native.includes(".cw-sector-selected"),
  "El dossier debe estar también en la página interior de categoría");
assert.ok(native.includes("cw-sector-destination"),
  "El interior solo debe remodelarse cuando se ha elegido un sector");
assert.ok(native.includes("cw-subforum-reverse"),
  "Las imágenes deben alternar para evitar fichas idénticas");
assert.ok(native.includes("cw-subforum-dossier-activity"),
  "La actividad real debe conservarse");
assert.ok(native.includes("cw-subforum-last-transmission"),
  "La última publicación debe tener una presentación propia");
assert.ok(native.includes("cw-subforum-status-image"),
  "El estado del foro debe preservarse como imagen");
assert.ok(native.includes("cw-subforum-background-photo"),
  "Debe poder utilizarse el arte original de la descripción");
assert.ok(native.includes('main.appendChild(link)'),
  "El botón nuevo debe ser solo un enlace adicional");
assert.doesNotMatch(native,/fetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(/,
  "El módulo de subforos no debe consultar ni escribir datos");
assert.ok(native.includes('link.href=title.getAttribute("href")'),"Los enlaces interiores deben usar la ruta original");
assert.ok(native.includes("if(!cards.length)return"),"No mostrar módulo si no hay subforos");
assert.ok(!runtime.includes('optionalJS("js/modules/sector-tabs.js")'),"Sigue cargándose el acordeón antiguo");
assert.ok(!runtime.includes('optionalCSS("css/sector-tabs.css")'),"Sigue cargándose el CSS del acordeón");
assert.ok(runtime.includes('IS_INDEX ? optionalJS("js/modules/sector-portals.js")'));
assert.ok(runtime.includes('IS_INDEX ? optionalCSS("css/sector-portals.css")'));
assert.ok(runtime.includes('(IS_INDEX || IS_FORUM) ? optionalJS("js/modules/subforum-interior.js")'),
  "El módulo debe actuar en interiores de sector y en /fNN");
assert.ok(runtime.includes('(IS_INDEX || IS_FORUM) ? optionalCSS("css/subforum-interior.css")'),
  "Los estilos deben cubrir ambos interiores");

assert.ok(interiorCSS.includes("grid-template-columns:minmax(0,1fr)!important"),
  "Los subforos deben disponerse en una columna de fichas");
for(const token of [
  "cw-subforum-reverse","cw-subforum-scene","cw-subforum-status-image",
  "cw-subforum-background-photo","cw-subforum-dossier-links",
  "cw-subforum-dossier-stats","cw-subforum-last-transmission",
  ".lastpost-avatar","@media(max-width:650px)"
])assert.ok(interiorCSS.includes(token),"Falta un elemento del diseño editorial: "+token);

const index=read("preview.html"),forum=read("preview-forum.html");
assert.ok(index.includes('id="cw-index-root"'));
assert.ok(index.includes("sector-portals.css")&&index.includes("sector-portals.js"));
assert.ok(!index.includes('js/modules/sector-tabs.js'));
assert.ok((index.match(/class="cw-category cw-frame"/g)||[]).length>=3,
  "La vista previa debe mostrar al menos tres portadas distintas");
assert.ok(forum.includes("subforum-interior.css")&&forum.includes("subforum-interior.js"));
assert.ok(index.includes("subforum-interior.css")&&index.includes("subforum-interior.js"));
assert.ok((forum.match(/<article class="cw-forum-card"/g)||[]).length>=3,
  "La demostración debe tener tres subforos para probar la alternancia");
assert.ok(forum.includes('class="cw-sector-subforums"'));
const template=read("templates/modernbb/index_box.tpl");
for(const t of [
  "catrow.tablehead.L_FORUM","catrow.forumrow.FORUM_NAME",
  "catrow.forumrow.U_VIEWFORUM","catrow.forumrow.SUBFORUMS",
  "catrow.forumrow.TOPICS","catrow.forumrow.POSTS",
  "catrow.forumrow.U_LATEST_TOPIC"
])assert.ok(template.includes(t),"Falta fuente nativa: "+t);
process.stdout.write("✓ v0.24: portadas preservadas y subforos editoriales tipo dossier, alternancia, información nativa y dos rutas.\n");