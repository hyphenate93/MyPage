(function () {
  var root = document.documentElement;

  // Remember the chosen language so the next visit opens in it.
  document.querySelectorAll("[data-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try { localStorage.setItem("lang", link.getAttribute("data-lang")); } catch (e) {}
    });
  });

  // Light / dark theme. Follows the system until the visitor picks one.
  var themeButton = document.getElementById("theme-toggle");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Mobile menu.
  var navButton = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navButton && nav) {
    navButton.addEventListener("click", function () {
      var open = navButton.getAttribute("aria-expanded") === "true";
      navButton.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        navButton.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        navButton.focus();
      }
    });
  }

  var printButton = document.getElementById("print-cv");
  if (printButton) printButton.addEventListener("click", function () { window.print(); });
})();
