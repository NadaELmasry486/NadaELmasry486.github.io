/**
 * ============================================================================
 * THEME MANAGER (js/theme.js)
 * ============================================================================
 * Handles Dark / Light mode switching, localStorage persistence, meta theme-color
 * synchronization, and accessible ARIA label updates.
 * ============================================================================
 */

(function () {
  const THEME_STORAGE_KEY = "nada_portfolio_theme";
  const THEME_COLORS = {
    dark: "#713B4B",
    light: "#F7EEE5",
  };

  function getSavedTheme() {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "dark" || stored === "light") {
        return stored;
      }
    } catch (e) {
      /* Ignore storage access errors */
    }
    return "dark";
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      /* Ignore storage access errors */
    }
  }

  function updateThemeToggleLabel(theme) {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn || typeof PORTFOLIO_TRANSLATIONS === "undefined") return;

    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const strings = PORTFOLIO_TRANSLATIONS[lang].a11y;
    const label = theme === "dark" ? strings.switchToLight : strings.switchToDark;
    toggleBtn.setAttribute("aria-label", label);
    toggleBtn.setAttribute("title", label);
  }

  function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", validTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", THEME_COLORS[validTheme]);
    }

    updateThemeToggleLabel(validTheme);
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme: validTheme } }));
  }

  function initTheme() {
    const currentTheme = getSavedTheme();
    applyTheme(currentTheme);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const activeTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const nextTheme = activeTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        saveTheme(nextTheme);
      });
    }
  }

  window.PortfolioTheme = {
    init: initTheme,
    apply: applyTheme,
    updateLabel: updateThemeToggleLabel,
  };
})();
