import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en/en.translation";
import es from "./locales/es/es.translation";
import fr from "./locales/fr/fr.translation";

export type Languages = "en" | "es" | "fr";

const resources = {
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr },
};

const savedLanguage =
  localStorage.getItem("language") || navigator.language.split("-")[0] || "en";

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

const changeLanguage = (lng: Languages) => {
  i18n.changeLanguage(lng);
  localStorage.setItem("language", lng);
};

export { i18n, changeLanguage };
