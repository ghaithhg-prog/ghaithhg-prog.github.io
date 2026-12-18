(function () {
  "use strict";

  // Anti-clickjacking frame-busting guard for top-level portfolio & admin pages
  if (window.top !== window.self) {
    try {
      window.top.location.replace(window.location.href);
    } catch (e) {
      document.documentElement.style.display = "none";
    }
  }

  // Apply persisted theme before first paint to prevent theme flash
  try {
    if (localStorage.getItem("mgg-theme") === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      var meta = document.getElementById("meta-theme-color");
      if (meta) meta.setAttribute("content", "#f4f7fc");
    }
  } catch (e) {}
})();
