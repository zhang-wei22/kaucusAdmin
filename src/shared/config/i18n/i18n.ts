import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enAuth from "@/features/auth/login/locales/en.json";
import frAuth from "@/features/auth/login/locales/fr.json";

// Simple browser language detection fallback
const getBrowserLanguage = () => {
  if (typeof window !== "undefined" && navigator?.language) {
    return navigator.language.split("-")[0];
  }
  return "en";
};

i18n.use(initReactI18next).init({
  lng: getBrowserLanguage(),
  fallbackLng: "en",
  debug: false,

  interpolation: {
    escapeValue: false,
  },

  resources: {
    en: {
      auth: enAuth,
    },
    fr: {
      auth: frAuth,
    },
  },
});

export default i18n;
