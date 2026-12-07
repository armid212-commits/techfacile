/* TechFacile — petites améliorations d'interface (aucune dépendance) */
(function () {
  "use strict";

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Année courante dans le pied de page
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  // Marquer le lien actif de la navigation
  var current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll('.nav a[href]').forEach(function (link) {
    var target = link.getAttribute("href").split("/").pop() || "index.html";
    if (target === current) link.setAttribute("aria-current", "page");
  });
})();
