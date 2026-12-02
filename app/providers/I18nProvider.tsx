"use client";

import { ReactNode, useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";

export default function I18nProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedLanguage = window.localStorage.getItem("i18nextLng");
      const browserLanguage = window.navigator.language.split("-")[0];
      const language = ["en", "it", "de", "fr"].includes(
        storedLanguage ?? browserLanguage,
      )
        ? (storedLanguage ?? browserLanguage)
        : "it";

      void i18n.changeLanguage(language);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
