(() => {
  const languageToggle = document.querySelector(".language-toggle");
  const languageParts = languageToggle ? [...languageToggle.querySelectorAll("span")] : [];

  const setLanguage = (language) => {
    const next = language === "en" ? "en" : "zh";
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-zh][data-en]").forEach((element) => {
      const value = element.dataset[next];
      if (value.includes("\n")) element.innerHTML = value.split("\n").map((line) => line.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")).join("<br />");
      else element.textContent = value;
    });
    document.querySelectorAll("[data-zh-placeholder]").forEach((element) => { element.placeholder = element.dataset[`${next}Placeholder`]; });
    document.querySelectorAll("[data-zh-label]").forEach((element) => { element.setAttribute("aria-label", element.dataset[`${next}Label`]); });
    if (languageParts.length === 3) {
      languageParts[0].classList.toggle("language-active", next === "zh");
      languageParts[2].classList.toggle("language-active", next === "en");
      languageToggle.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换到中文");
    }
    try { localStorage.setItem("portfolio-language", next); } catch (_) { /* Private browsing can restrict storage. */ }
  };

  if (languageToggle) languageToggle.addEventListener("click", () => setLanguage(document.documentElement.lang.startsWith("zh") ? "en" : "zh"));
  let savedLanguage = "zh";
  try { savedLanguage = localStorage.getItem("portfolio-language") || "zh"; } catch (_) { /* Use the default when storage is unavailable. */ }
  setLanguage(savedLanguage);
})();
