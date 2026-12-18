(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("portfolio-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  root.dataset.theme = saved || preferred;

  function syncButtons() {
    document.querySelectorAll(".theme-toggle").forEach(button => {
      const dark = root.dataset.theme === "dark";
      button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      button.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.93 3.51l2.12 2.12-1.41 1.42L3.51 4.93l1.42-1.42Zm12.02 12.02 2.12 2.12-1.42 1.42-2.12-2.12 1.42-1.42ZM17.95 3.51l1.42 1.42-2.12 2.12-1.42-1.42 2.12-2.12ZM6.34 15.53l1.42 1.42-2.12 2.12-1.42-1.42 2.12-2.12Z"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36A7 7 0 0 1 12 3Z"/></svg>';
    });
  }

  syncButtons();
  document.addEventListener("click", event => {
    const button = event.target.closest(".theme-toggle");
    if (!button) return;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", root.dataset.theme);
    syncButtons();
  });
})();
