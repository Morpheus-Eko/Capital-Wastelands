#!/usr/bin/env node
/* Capital Wastelands v0.22 — offline sector-tabs checks. */
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const script=read("js/modules/sector-tabs.js");
const style=read("css/sector-tabs.css");
new vm.Script(script,{filename:"js/modules/sector-tabs.js"});
new vm.Script(read("js/runtime-master.js"),{filename:"js/runtime-master.js"});
const context={window:{},document:{readyState:"loading",addEventListener(){}}};
vm.runInNewContext(script,context);
assert.equal(context.window.__cwSectorTabsV022,true);
for(const marker of [
  "cw-sector-tab-toggle","cw-sector-tab-preview","cw-sector-preview-link",
  "cw-forum-detail-tray","cw-forum-reveal","cw-forum-expanded",
  "aria-expanded","body.hidden = true","links.classList.add(\"cw-forum-inline-links\")","tray.appendChild(footer)",
  "original.getAttribute(\"href\")","rows.slice(0, 3)"
])assert.ok(script.includes(marker),"Falta función: "+marker);
assert.doesNotMatch(script,/fetch\s*\(|XMLHttpRequest|\.submit\s*\(|\.post\s*\(/,
  "El módulo no debe consultar ni escribir datos externos");
for(const marker of [
  ".cw-sector-tab-toggle",".cw-sector-preview-link",".cw-sector-tab-preview",
  ".cw-forum-tab",".cw-forum-reveal",".cw-forum-detail-tray",
  ".cw-subforum-links",".cw-forum-inline-links","[hidden]","@media(max-width:510px)"
])assert.ok(style.includes(marker),"Falta estilo: "+marker);
const runtime=read("js/runtime-master.js");
assert.ok(runtime.includes('IS_INDEX ? optionalCSS("css/sector-tabs.css")'),
  "No carga el CSS solo en el índice");
assert.ok(runtime.includes('IS_INDEX ? optionalJS("js/modules/sector-tabs.js")'),
  "No carga el JS solo en el índice");
const preview=read("preview.html");
assert.ok(preview.includes('id="cw-index-root"'),"Falta el índice de prueba");
assert.ok(preview.includes('css/sector-tabs.css'));
assert.ok(preview.includes('js/modules/sector-tabs.js'));
const template=read("templates/modernbb/index_box.tpl");
for(const marker of [
  'class="cw-category-header','class="cw-category-body',
  'class="cw-forum-card"','class="cw-forum-links"',
  'class="cw-forum-footer"','catrow.forumrow.U_VIEWFORUM'
])assert.ok(template.includes(marker),"Selector no respaldado en el template: "+marker);
process.stdout.write("✓ Sector tabs: acordeón, vistas previas reales, navegación y datos nativos preservados.\n");