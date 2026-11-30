(function () {
  "use strict";

  function storedLanguage() {
    return localStorage.getItem("eua-ai-language") === "en" ? "en" : "hy";
  }

  function syncLanguageButtons(language) {
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
  }

  function bindLanguageToggle(getLanguage, setLanguage, onChange) {
    let language = getLanguage();
    syncLanguageButtons(language);
    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = button.dataset.language;
        if (next === language) return;
        language = next;
        setLanguage(language);
        localStorage.setItem("eua-ai-language", language);
        syncLanguageButtons(language);
        onChange(language);
      });
    });
  }

  window.euaLanguageToggle = { storedLanguage, syncLanguageButtons, bindLanguageToggle };
})();