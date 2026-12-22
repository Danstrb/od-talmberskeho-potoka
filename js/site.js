/* Od Talmberského potoka – drobné funkce webu:
   1) menu na mobilu, 2) zvětšení fotek z galerie, 3) odeslání kontaktního formuláře */
(function () {
  "use strict";

  /* ---------- 1) Menu na mobilu ---------- */
  var menu = document.querySelector(".menu");
  var menuBtn = document.querySelector(".menu-tlacitko");
  if (menu && menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("otevreno");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Galerie „sloupce“: fotky se řadí zleva doprava do nejkratšího sloupce ---------- */
  document.querySelectorAll(".gal-sloupce").forEach(function (g) {
    var links = Array.prototype.slice.call(g.querySelectorAll(":scope > a"));
    g._poradi = links; // původní pořadí pro prohlížení fotek
    var current = 0;
    function layout() {
      var n = parseInt(getComputedStyle(g).getPropertyValue("--sloupce"), 10) || 4;
      if (n === current) return;
      current = n;
      g.innerHTML = "";
      g.classList.add("gal-sloupce-js");
      var cols = [], heights = [];
      for (var i = 0; i < n; i++) {
        var c = document.createElement("div");
        cols.push(c); heights.push(0); g.appendChild(c);
      }
      links.forEach(function (a) {
        var img = a.querySelector("img");
        var ratio = img.getAttribute("height") / img.getAttribute("width");
        var k = heights.indexOf(Math.min.apply(null, heights));
        cols[k].appendChild(a);
        heights[k] += ratio;
      });
    }
    layout();
    window.addEventListener("resize", layout);
  });

  /* ---------- 2) Zvětšení fotek (lightbox) ---------- */
  var galleries = document.querySelectorAll(".gal, [data-zvetsit]");
  if (galleries.length) {
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Zvětšená fotka");
    lb.innerHTML =
      '<img alt="">' +
      '<button class="lb-zavrit" type="button" aria-label="Zavřít">&times;</button>' +
      '<button class="lb-pred" type="button" aria-label="Předchozí fotka">&#8249;</button>' +
      '<button class="lb-dalsi" type="button" aria-label="Další fotka">&#8250;</button>' +
      '<div class="lb-pocet"></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCount = lb.querySelector(".lb-pocet");
    var items = [], index = 0, lastFocus = null;

    function show(i) {
      index = (i + items.length) % items.length;
      var a = items[index];
      lbImg.src = a.getAttribute("href");
      lbImg.alt = (a.querySelector("img") || {}).alt || "";
      lbCount.textContent = items.length > 1 ? (index + 1) + " / " + items.length : "";
      lb.querySelector(".lb-pred").hidden = items.length < 2;
      lb.querySelector(".lb-dalsi").hidden = items.length < 2;
      // předem načíst sousední fotky
      [index + 1, index - 1].forEach(function (j) {
        var n = items[(j + items.length) % items.length];
        if (n) { var p = new Image(); p.src = n.getAttribute("href"); }
      });
    }
    function open(group, i) {
      items = group; lastFocus = document.activeElement;
      show(i);
      lb.classList.add("otevreno");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-zavrit").focus();
    }
    function close() {
      lb.classList.remove("otevreno");
      document.body.style.overflow = "";
      lbImg.removeAttribute("src");
      if (lastFocus) lastFocus.focus();
    }

    galleries.forEach(function (g) {
      var links = g._poradi || Array.prototype.slice.call(g.querySelectorAll("a[href$='.webp'],a[href$='.jpg']"));
      if (g.matches("a")) links = [g];
      links.forEach(function (a, i) {
        a.addEventListener("click", function (e) { e.preventDefault(); open(links, i); });
      });
    });

    lb.querySelector(".lb-zavrit").addEventListener("click", close);
    lb.querySelector(".lb-pred").addEventListener("click", function () { show(index - 1); });
    lb.querySelector(".lb-dalsi").addEventListener("click", function () { show(index + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("otevreno")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(index - 1);
      else if (e.key === "ArrowRight") show(index + 1);
    });
    // posun prstem na mobilu
    var startX = null;
    lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------- 3) Kontaktní formulář → Google Formulář ---------- */
  var form = document.querySelector(".formular");
  if (form) {
    var msg = form.querySelector(".formular-zprava");
    // pole Zpráva se zvětšuje podle délky textu
    Array.prototype.forEach.call(form.querySelectorAll("textarea"), function (t) {
      t.addEventListener("input", function () { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return; // ochrana proti robotům
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      msg.className = "formular-zprava";
      msg.textContent = "Odesílám…";
      var data = new URLSearchParams();
      Array.prototype.forEach.call(form.querySelectorAll("[data-entry]"), function (f) {
        data.append(f.getAttribute("data-entry"), f.value.trim());
      });
      fetch(form.getAttribute("action"), { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          form.reset();
          msg.className = "formular-zprava ok";
          msg.textContent = "Děkujeme, zpráva byla odeslána. Ozveme se vám co nejdříve.";
        })
        .catch(function () {
          msg.className = "formular-zprava chyba";
          msg.textContent = "Zprávu se nepodařilo odeslat. Napište nám prosím na xxxhop@seznam.cz.";
        })
        .then(function () { btn.disabled = false; });
    });
  }
})();
