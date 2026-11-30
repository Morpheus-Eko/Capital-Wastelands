/* CAPITAL WASTELANDS / ROBCO PROFILE EDITOR v0.21
 * Presentation adapter for Foroactivo ModernBB's own edit-profile page.
 * Adds decoration and scope classes; never clones, removes, saves, or
 * replaces the native inputs, selected values or submit controls.
 */
(function () {
  "use strict";
  if(window.__cwProfileEditor) return;
  function onEditRoute() {
    var path=location.pathname||"";
    if(/^\/preview-profile-editor\.html$/i.test(path)) return true;
    if(!/^\/profile(?:\.forum|\.php)?$/i.test(path))return false;
    var query=new URLSearchParams(location.search||"");
    var mode=(query.get("mode")||"").toLowerCase();
    var page=(query.get("page_profil")||"").toLowerCase();
    return mode==="editprofile" || mode==="edit_profile" ||
      (/^(?:preferences|signature|avatar|friendsfoes|notifications|watched|favourites|rpg|inventory)$/.test(page)&&mode!=="viewprofile");
  }
  if(!onEditRoute())return;
  window.__cwProfileEditor=true;
  function el(tag,cls,value) {
    var n=document.createElement(tag);
    if(cls)n.className=cls;
    if(value!==undefined)n.textContent=value;
    return n;
  }
  function identifyPanel(title) {
    var s=String(title||"").toLocaleLowerCase("es");
    if(/registro|registration|account|cuenta/.test(s))return "cw-editor-register";
    if(/personaliz|personalised|personalized|custom/.test(s))return "cw-editor-personal";
    if(/avatar|retrato|imagen de perfil/.test(s))return "cw-editor-avatar";
    if(/preferencias|preferences/.test(s))return "cw-editor-preferences";
    if(/inventario|inventory|rpg/.test(s))return "cw-editor-inventory";
    return "";
  }
  function decorate() {
    document.body.classList.add("cw-page-profile-edit");
    document.documentElement.classList.add("cw-page-profile-edit");
    var root=document.querySelector("#main-content, #page-body, #cp-main, .ucp-main");
    if(!root)root=document.body;
    root.classList.add("cw-profile-edit-surface");
    var main=document.querySelector("#cp-main, .cp-main, .ucp-main");
    if(main)main.classList.add("cw-editor-main");
    var tabs=document.querySelector("#tabs, .tabs, .profile-tabs, .ucp-tabs");
    if(tabs)tabs.classList.add("cw-editor-native-tabs");
    Array.prototype.forEach.call(root.querySelectorAll("h1, h2, h3, .h3"),function(heading){
      // Avoid decoration inside the global forum nav and any RPG modal.
      if(heading.closest("#cw-global-header, .cw-rpg-overlay, .cw-command-terminal"))return;
      var id=identifyPanel(heading.textContent);
      if(id) {
        heading.classList.add("cw-editor-section-title");
        var parent=heading.closest(".panel, .main, fieldset, section");
        if(parent && !parent.matches("form"))parent.classList.add(id);
      }
    });
    if(root.querySelector(".cw-profile-editor-hero"))return;
    var header=el("header","cw-profile-editor-hero");
    var insignia=el("div","cw-profile-editor-insignia");
    insignia.setAttribute("aria-hidden","true");
    var copy=el("div","cw-profile-editor-heading");
    copy.appendChild(el("span","cw-profile-editor-kicker","ROBCO INDUSTRIES · ARCHIVO PERSONAL"));
    copy.appendChild(el("h1","","TERMINAL DE IDENTIDAD"));
    copy.appendChild(el("p","","Configuración de cuenta, apariencia y registros del superviviente."));
    var status=el("div","cw-profile-editor-status");
    status.appendChild(el("span","","ENLACE CIVIL"));
    status.appendChild(el("strong","","ACCESO AUTORIZADO"));
    header.appendChild(insignia);
    header.appendChild(copy);
    header.appendChild(status);
    // Insert ahead of the original edit panel while leaving the whole
    // native DOM form and its submit/action/anti-CSRF tokens untouched.
    var first=Array.prototype.find.call(root.children,function(n){
      return n.matches && n.matches("#tabs,.tabs,.profile-tabs,.ucp-tabs,#cp-main,.cp-main,.panel,form,h1,h2, .page-title");
    });
    root.insertBefore(header,first||root.firstChild);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",decorate,{once:true});
  else decorate();
})();