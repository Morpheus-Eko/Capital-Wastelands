/* Capital Wastelands / Topic dossiers v0.4
 * Works alongside the existing legacy-runtime profile flip code.
 * Never intercepts native moderation, voting, quote or submission actions.
 */
(function () {
  "use strict";
  var ROOT = document.getElementById("cw-viewtopic-root");
  if (!ROOT || ROOT.dataset.cwTopicEnhanced === "true") return;
  ROOT.dataset.cwTopicEnhanced = "true";

  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (typeof text === "string") n.textContent = text;
    return n;
  }
  function parsePostId(post) {
    var m = String(post.id || "").match(/^p(\d+)/);
    return m ? m[1] : "";
  }
  function validLink(a) {
    if (!a) return false;
    var href = (a.getAttribute("href") || "").trim();
    return href !== "" && href !== "#" && href.charAt(0) !== "{" &&
      !/^(?:javascript:|data:)/i.test(href);
  }
  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext)
      return navigator.clipboard.writeText(value);
    return Promise.reject(new Error("Clipboard API unavailable"));
  }
  function prepareProfile(profile) {
    if (!profile) return;
    var front = profile.querySelector(".cw-post-face-front");
    var back = profile.querySelector(".cw-post-face-back");
    if (!front || !back) return;
    var stats = back.querySelector(".cw-post-special");
    if (stats && !back.querySelector(".cw-pipboy-label")) {
      var heading = node("div", "cw-pipboy-label", "S.P.E.C.I.A.L. / Estado actual");
      stats.parentNode.insertBefore(heading, stats);
    }
    // Legacy flip initializes before this enhancement. Keep one source of truth.
    var switches = profile.querySelectorAll("[data-cw-post-flip]");
    function sync() {
      var flipped = profile.classList.contains("is-flipped");
      front.setAttribute("aria-hidden", flipped ? "true" : "false");
      back.setAttribute("aria-hidden", flipped ? "false" : "true");
      Array.prototype.forEach.call(switches, function (button) {
        button.setAttribute("aria-expanded", flipped ? "true" : "false");
        button.setAttribute("aria-label", flipped ? "Volver al retrato" : "Abrir estadísticas Pip-Boy");
      });
    }
    Array.prototype.forEach.call(switches, function (button) {
      button.addEventListener("click", function () {
        window.requestAnimationFrame(sync);
      });
    });
    sync();
  }
  function prepareActions(post, postId) {
    var list = post.querySelector(".cw-post-actions");
    if (!list) return;
    Array.prototype.forEach.call(list.querySelectorAll("li"), function (li) {
      var a = li.querySelector("a");
      if (a && !validLink(a)) {
        li.hidden = true;
        li.style.display = "none";
      }
      var multi = li.querySelector(".cw-native-multiquote");
      if (multi) {
        var inlineAction = (multi.getAttribute("onclick") || "").trim();
        if (!inlineAction || inlineAction.charAt(0) === "{") {
          li.hidden = true;
          li.style.display = "none";
        } else {
          multi.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              multi.click();
            }
          });
        }
      }
      // Report buttons are native markup that may be absent for some users.
      if (li.classList.contains("cw-native-report") && !li.querySelector("a[href],button")) {
        li.hidden = true;
        li.style.display = "none";
      }
      var clickable = li.querySelector("a[href], button, [role='button']");
      if (clickable && !clickable.getAttribute("aria-label")) {
        clickable.setAttribute("aria-label", clickable.getAttribute("title") || "Acción de publicación");
      }
    });
    if (!postId) return;
    var li = node("li", "cw-copy-post-link");
    var btn = node("button", "cw-copy-permalink", "LINK");
    btn.type = "button";
    btn.title = "Copiar enlace permanente del mensaje";
    btn.setAttribute("aria-label", btn.title);
    btn.addEventListener("click", function () {
      var url = location.origin + location.pathname + location.search + "#p" + postId;
      copyText(url).then(function () {
        btn.textContent = "OK";
        btn.title = "Enlace copiado";
        window.setTimeout(function () {
          btn.textContent = "LINK";
          btn.title = "Copiar enlace permanente del mensaje";
        }, 1600);
      }).catch(function () {
        // Copy is optional; a native link remains available.
        var a = node("a", "", "Abrir enlace");
        a.href = url;
        a.title = "Enlace permanente del mensaje";
        li.replaceChildren(a);
      });
    });
    li.appendChild(btn);
    list.appendChild(li);
  }
  function renderPost(post, i, total) {
    var postId = parsePostId(post);
    var head = post.querySelector(".cw-post-head");
    var subject = head && head.querySelector(".cw-post-subject");
    if (!head || !subject) return;
    if (!head.querySelector(".cw-post-ref")) {
      var ref = node("span", "cw-post-ref", "Registro " + String(i+1).padStart(3, "0") + " / " + String(total).padStart(3,"0"));
      head.insertBefore(ref, subject);
    }
    prepareActions(post, postId);
    prepareProfile(post.querySelector("[data-cw-post-profile]"));
  }
  function init() {
    var posts = Array.prototype.filter.call(ROOT.querySelectorAll(".cw-post"), function (p) {
      return /^p\d+/.test(p.id);
    });
    posts.forEach(function (p,i) { renderPost(p,i,posts.length); });
    var quick = ROOT.querySelector(".cw-quick-reply");
    var banner = ROOT.querySelector(".cw-topic-banner");
    if (banner && !banner.querySelector(".cw-quickreply-shortcut") && quick) {
      if (!quick.id) quick.id = "cw-quick-reply-terminal";
      var btn = node("a", "cw-quickreply-shortcut", "Responder en terminal");
      btn.href = "#" + quick.id;
      var actions = banner.querySelector(".cw-topic-actions");
      if (actions) actions.appendChild(btn);
    }
    if (!ROOT.querySelector(".cw-topic-utility")) {
      var nav = node("nav","cw-topic-utility");
      nav.setAttribute("aria-label","Navegación del expediente");
      var status = node("strong","", posts.length + " comunicaciones en esta página");
      nav.appendChild(status);
      var top = node("a","","Volver a cabecera");
      top.href = "#cw-viewtopic-root";
      nav.appendChild(top);
      if (quick) {
        var reply = node("a","","Ir a responder");
        reply.href = "#" + quick.id;
        nav.appendChild(reply);
      }
      var list = ROOT.querySelector(".cw-post-list");
      if (list) list.parentNode.insertBefore(nav,list);
    }
    document.dispatchEvent(new CustomEvent("cw:viewtopic-ready", {detail: {posts:posts.length}}));
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();