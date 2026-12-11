// Small helpers: mobile menu, page filter, image viewer. No network calls.
(function () {
  "use strict";

  // Mobile menu button
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    document.documentElement.classList.add("js");
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.closest(".sidebar").classList.toggle("open", !open);
      if (!open) { var a = nav.querySelector("a"); if (a) a.focus(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        toggle.closest(".sidebar").classList.remove("open");
        toggle.focus();
      }
    });
  }

  // Filter: hides list items and cards that don't match what you type.
  var input = document.getElementById("filter-input");
  var status = document.querySelector(".filter-status");
  var main = document.getElementById("content");
  if (input && main) {
    var items = Array.prototype.slice.call(main.querySelectorAll("li, .card, tr"));
    var blocks = Array.prototype.slice.call(main.querySelectorAll("section, details"));
    if (!items.length) { input.closest(".filter").hidden = true; }
    var run = function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (el) {
        if (el.matches("thead tr")) return;
        var hit = !q || el.textContent.toLowerCase().indexOf(q) !== -1;
        el.classList.toggle("is-hidden", !hit);
        if (hit && !el.querySelector("li, .card, tr")) shown++;
      });
      // Cards/sections whose heading matches show everything inside them.
      if (q) {
        main.querySelectorAll(".card, section").forEach(function (box) {
          var h = box.querySelector("h2, h3, figcaption");
          if (h && h.textContent.toLowerCase().indexOf(q) !== -1) {
            box.classList.remove("is-hidden");
            box.querySelectorAll(".is-hidden").forEach(function (x) { x.classList.remove("is-hidden"); });
          }
        });
      }
      blocks.forEach(function (b) {
        if (!q) { b.classList.remove("is-hidden"); return; }
        var any = b.querySelector("li:not(.is-hidden), .card:not(.is-hidden), tbody tr:not(.is-hidden)");
        b.classList.toggle("is-hidden", !any);
        if (any && b.tagName === "DETAILS") b.open = true;
      });
      if (status) status.textContent = q ? (shown ? shown + " matching" : "Nothing matches") : "";
    };
    input.addEventListener("input", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; run(); }
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      var typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  // Image viewer: guide images open full size in a dialog. Esc closes.
  var viewable = document.querySelectorAll("a.viewable");
  if (viewable.length && window.HTMLDialogElement) {
    var dlg = document.createElement("dialog");
    dlg.className = "viewer";
    dlg.innerHTML = '<form method="dialog"><button class="viewer-close">Close <kbd>Esc</kbd></button></form><img alt="">';
    document.body.appendChild(dlg);
    var img = dlg.querySelector("img");
    var last = null;
    viewable.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        last = a;
        var src = a.querySelector("img");
        img.src = a.href;
        img.alt = src ? src.alt : "";
        dlg.showModal();
      });
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target === img) dlg.close(); });
    dlg.addEventListener("close", function () { if (last) last.focus(); });
  }
})();
