/* Capital Wastelands — enhancements / v0.1 */
(function () {
  "use strict";
  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function addLink(node, href, text) {
    var a = make("a", "", text);
    a.href = href;
    node.appendChild(a);
  }
  function enhance() {
    var masthead = document.querySelector("#cw-global-header");
    if (masthead && !masthead.querySelector(".cw-signal-strip")) {
      var bar = make("div", "cw-signal-strip");
      bar.setAttribute("role", "status");
      var lhs = make("span", "", "● ENLACE ESTABLECIDO // ARCHIVO DEL YERMO CAPITAL");
      var rhs = make("span", "");
      var b = make("b", "", "ROB-CO");
      rhs.appendChild(b);
      rhs.appendChild(document.createTextNode("  ·  TRANSMISIÓN LOCAL  ·  SIGLO XXIII"));
      bar.appendChild(lhs);
      bar.appendChild(rhs);
      masthead.appendChild(bar);
    }
    var board = document.querySelector(".cw-board-anchor");
    if (board && !document.querySelector(".cw-new-shortcuts")) {
      var shortcuts = make("nav", "cw-new-shortcuts");
      shortcuts.setAttribute("aria-label", "Accesos rápidos a los archivos");
      addLink(shortcuts, "#cw-portal-title", "01 / Tablón");
      addLink(shortcuts, "#cw-forum-index", "02 / Zonas");
      addLink(shortcuts, "#cw-activity", "03 / Actividad");
      addLink(shortcuts, "#cw-radar", "04 / Supervivientes");
      board.parentNode.insertBefore(shortcuts, board);
      board.id = board.id || "cw-forum-index";
    }
    var latest = document.querySelector(".cw-latest-dock");
    if (latest) latest.id = latest.id || "cw-activity";
    var radar = document.querySelector(".cw-radar");
    if (radar) radar.id = radar.id || "cw-radar";

    Array.prototype.forEach.call(document.querySelectorAll(".cw-category"), function (category, i) {
      if (category.dataset.cwSector) return;
      var sector = String(i + 1).padStart(2, "0");
      category.dataset.cwSector = sector;
      var header = category.querySelector(".cw-category-header");
      if (header) {
        var small = make("span", "cw-sector-number", "SECTOR / " + sector);
        small.style.cssText = "position:absolute;top:12px;left:17px;color:#dfc69a;font:700 9px monospace;letter-spacing:.12em";
        header.appendChild(small);
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-cw-post-flip]"), function (button) {
      if (button.dataset.cwEnhanced) return;
      button.dataset.cwEnhanced = "true";
      button.setAttribute("aria-label", "Alternar entre retrato y ficha del personaje");
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", function () {
        var profile = button.closest(".cw-post-profile");
        // Legacy handler toggles the class first; read on the next frame.
        requestAnimationFrame(function () {
          button.setAttribute("aria-expanded", profile && profile.classList.contains("is-flipped") ? "true" : "false");
        });
      });
    });
    // Replace the nonfunctional Tumblr placeholder with a neutral information
    // panel until the user connects a real Tumblr embed.
    var placeholder = document.querySelector(".cw-tumblr-slot");
    if (placeholder && /inserta aqui|inserta aquí/i.test(placeholder.textContent || "")) {
      placeholder.replaceChildren();
      var text = make("p", "", "Boletines, informes de supervivencia y emisiones externas: pendiente de configurar una fuente oficial.");
      text.style.cssText = "padding:15px;margin:0";
      placeholder.appendChild(text);
    }
    document.body.classList.add("cw-v2-ready");
  }
  onReady(function () {
    // The old runtime schedules DOM initialization separately.
    requestAnimationFrame(function () { requestAnimationFrame(enhance); });
  });
})();