// The site header for the standalone case pages: light and dark, the phone
// menu, and the way home. Same storage keys as components/ThemeToggle.tsx and
// components/Header.tsx, so a choice made here carries across the site.
(function () {
  var root = document.documentElement;
  var theme = document.getElementById("sb-theme");
  function label() {
    theme.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  label();
  theme.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { sessionStorage.setItem("themeOverride", root.dataset.theme); } catch (e) {}
    label();
  });

  var sheet = document.getElementById("sb-sheet");
  document.getElementById("sb-menu").addEventListener("click", function () { sheet.showModal(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
  matchMedia("(min-width:768px)").addEventListener("change", function (e) { if (e.matches) sheet.close(); });

  // Someone who arrived on a page made for them goes back to it, not to home.
  try {
    var saved = sessionStorage.getItem("entryHome");
    if (saved && /^\/[a-z0-9-]+$/.test(saved)) document.querySelector(".sb-home").href = saved;
  } catch (e) {}
})();
