// Idioma inicial: inglês
const translations = {
  en: { destinations: "Destinations", experience: "Experience", fleet: "Fleet", safety: "Safety", faq: "FAQ", reviews: "Reviews", contact: "Contact" },
  pt: { destinations: "Destinos", experience: "Experiência", fleet: "Frota", safety: "Segurança", faq: "FAQ", reviews: "Avaliações", contact: "Contato" },
  es: { destinations: "Destinos", experience: "Experiencia", fleet: "Flota", safety: "Seguridad", faq: "FAQ", reviews: "Opiniones", contact: "Contacto" },
  fr: { destinations: "Destinations", experience: "Expérience", fleet: "Flotte", safety: "Sécurité", faq: "FAQ", reviews: "Avis", contact: "Contact" }
};

function setLanguage(lang) {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  document.getElementById("currentLang").textContent = lang.toUpperCase();
  document.querySelectorAll("[data-lang]").forEach((el) => {
    el.classList.toggle("active", el.dataset.lang === lang);
  });
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
