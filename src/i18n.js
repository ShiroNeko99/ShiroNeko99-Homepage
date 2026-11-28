import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enRes from "./locales/en_EN.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enRes },
  },
  lng: "en",
  // Translations are bundled, so initialise synchronously (needed for the build-time prerender).
  initAsync: false,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
