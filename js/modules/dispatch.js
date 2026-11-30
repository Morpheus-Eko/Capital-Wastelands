/* Capital Wastelands / dispatch + composer / v0.6
 * No native submit, private-message permissions, attachments or SCEditor
 * handlers are replaced. Inbox filter covers only the CURRENT page.
 */
(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function create(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }
  function normalize(value) {
    var s = String(value || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    return s.replace(/\s+/g, " ").trim();
  }
  function safeNativeLink(url) {
    var value = String(url || "").trim();
    return value && value !== "#" && value.charAt(0) !== "{" &&
      !/^(?:javascript:|data:)/i.test(value);
  }

  function initInbox() {
    var root = document.querySelector("#cw-pm-root[data-cw-dispatch='inbox']");
    if (!root || root.dataset.cwDispatchReady) return;
    root.dataset.cwDispatchReady = "true";
    var rows = Array.prototype.slice.call(root.querySelectorAll("[data-cw-dispatch-row]"));
    var filter = root.querySelector("#cw-dispatch-filter-input");
    var clear = root.querySelector("[data-cw-dispatch-clear]");
    var counter = root.querySelector("[data-cw-message-count]");
    var status = root.querySelector("[data-cw-dispatch-status]");
    var empty = root.querySelector("[data-cw-dispatch-empty]");
    var bulk = root.querySelector(".cw-dispatch-form");

    rows.forEach(function (row) {
      var a = row.querySelector("a.topictitle");
      var details = row.querySelector(".cw-dispatch-details");
      row.dataset.cwSearchable = normalize(
        (a ? a.textContent : "") + " " + (details ? details.textContent : "")
      );
    });

    function update() {
      var term = normalize(filter ? filter.value : "");
      var count = 0;
      rows.forEach(function (row) {
        var matches = !term || row.dataset.cwSearchable.indexOf(term) !== -1;
        row.classList.toggle("cw-is-filtered", !matches);
        if (!matches) row.setAttribute("aria-hidden", "true");
        else { row.removeAttribute("aria-hidden"); count += 1; }
      });
      if (counter) counter.textContent = rows.length + " mensajes en esta página";
      if (status) {
        var selected = bulk ? bulk.querySelectorAll(".cw-dispatch-row input[type=checkbox]:checked").length : 0;
        status.textContent = (term ? count + " de " + rows.length + " mensajes visibles" :
          rows.length + " mensajes disponibles") + (selected ? " · " + selected + " marcados" : "");
      }
      if (empty) empty.hidden = !term || count > 0 || !rows.length;
      if (clear) clear.disabled = !term;
    }
    if (filter) {
      filter.addEventListener("input", update);
      filter.addEventListener("search", update);
    }
    if (clear && filter) clear.addEventListener("click",function () {
      filter.value = ""; update(); filter.focus();
    });
    // This is informational. Native select/unselect and bulk POST actions stay intact.
    if (bulk) bulk.addEventListener("change",function (event) {
      if (event.target.matches('input[type="checkbox"]')) update();
    });
    update();
  }

  function initReader() {
    var root = document.querySelector("#cw-pm-root[data-cw-dispatch='read']");
    if (!root || root.dataset.cwDispatchReady) return;
    root.dataset.cwDispatchReady = "true";
    var body = root.querySelector(".cw-dispatch-letter-content");
    if (!body) return;
    Array.prototype.forEach.call(body.querySelectorAll("img,iframe,video,table"), function (element) {
      element.style.maxWidth = "100%";
      if (element.tagName === "TABLE") {
        var holder = create("div", "cw-dispatch-overflow");
        holder.style.cssText = "max-width:100%;overflow-x:auto";
        if (element.parentNode) { element.parentNode.insertBefore(holder,element);holder.appendChild(element); }
      }
    });
  }

  function locatePostingForm() {
    var f = document.querySelector('form[name="post"][action], form#post');
    if (!f) return null;
    var action = (f.getAttribute("action") || "").toLowerCase();
    // Only legitimate native posting forms. Never decorate registration or
    // profile-edit forms that happen to also be named "post".
    var loc = location.pathname.toLowerCase();
    if (!/^\/post(?:\/|$)/.test(loc) &&
        !(/^\/privmsg(?:\/|$)/.test(loc) && /(?:^|[?&])mode=(?:post|reply|edit)(?:&|$)/i.test(location.search)))
      return null;
    return f;
  }
  function appendNavLink(nav, node, label, id) {
    if (!node) return;
    if (!node.id) node.id = id;
    var a = create("a", "", label);
    a.href = "#" + node.id;
    nav.appendChild(a);
  }
  function initComposer() {
    var form = locatePostingForm();
    if (!form || document.body.dataset.cwComposerEnhanced) return;
    document.body.dataset.cwComposerEnhanced = "true";
    document.body.classList.add("cw-composer-v2");
    var isPrivate = /^\/privmsg/.test(location.pathname.toLowerCase());
    var header = create("div", "cw-composer-page");
    var hero = create("header", "cw-composer-hero cw-dispatch-hero cw-frame");
    var intro = create("div", "cw-composer-hero-copy");
    var kicker = create("span", "cw-kicker",
      isPrivate ? "Mensaje privado / Archivo de correspondencia" : "Registro narrativo / Nueva transmisión");
    var heading = create("h1", "", isPrivate ? "Redactar transmisión" : "Terminal de escritura");
    var summary = create("p", "", isPrivate ?
      "Escribe tu mensaje y utiliza los controles nativos de Foroactivo para enviarlo." :
      "Redacta, revisa y publica el expediente con las herramientas de edición del foro.");
    intro.appendChild(kicker); intro.appendChild(heading); intro.appendChild(summary);
    var nav = create("nav", "cw-composer-nav");
    nav.setAttribute("aria-label","Accesos a herramientas de redacción");

    var inputSubject = form.querySelector('input[name="subject"], input[name="topic_subject"]');
    var editor = form.querySelector("#postingbox") ||
      form.querySelector("#textarea_content") ||
      form.querySelector(".sceditor-container");
    var attachments = form.querySelector('#attachbox, #attachments, [id*="attach"]');
    var poll = form.querySelector('#pollbox, #poll_box, [id*="pollbox"]');
    var submit = form.querySelector(".submit-buttons");

    appendNavLink(nav, inputSubject,"Asunto","cw-composer-subject");
    appendNavLink(nav, editor,"Contenido","cw-composer-editor");
    appendNavLink(nav, attachments,"Adjuntos","cw-composer-attachments");
    appendNavLink(nav, poll,"Encuesta","cw-composer-poll");
    appendNavLink(nav, submit,"Publicar","cw-composer-submit");

    if (nav.children.length) intro.appendChild(nav);
    hero.appendChild(intro);
    header.appendChild(hero);
    var hint = create("div", "cw-composer-hint", 
      "El mensaje se envía mediante Foroactivo. No hay guardado automático adicional ni envío externo.");
    header.appendChild(hint);
    // No moving or cloning the native form: SCEditor and the attachment
    // controls retain their original identity and event handlers.
    form.parentNode.insertBefore(header, form);
  }

  ready(function () {
    initInbox();
    initReader();
    initComposer();
  });
})();