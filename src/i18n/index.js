import { useEffect, useState } from "react";
import en from "./en";
import ar from "./ar";
import * as profileEn from "../data/profile";
import * as profileAr from "../data/profile.ar";
import { caseStudies as casesEn } from "../data/caseStudies";
import { caseStudies as casesAr } from "../data/caseStudies.ar";

// The two languages of the site. Arabic reads right to left, so choosing
// it also turns the page around (dir="rtl" on <html>).
const STRINGS = { en, ar };
const DATA = {
  en: { ...profileEn, caseStudies: casesEn },
  ar: { ...profileAr, caseStudies: casesAr },
};
const KEY = "lang";
const EVENT = "langchange";

export function getLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

// Sets the language on <html>, remembers it for the next visit, and tells
// every component that uses the hooks below.
export function setLang(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage not available (private window): the choice lasts for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useLang() {
  const [lang, set] = useState(getLang);
  useEffect(() => {
    const update = () => set(getLang());
    window.addEventListener(EVENT, update);
    return () => window.removeEventListener(EVENT, update);
  }, []);
  return lang;
}

// The interface text in the current language: const t = useT(); t.nav.about
export function useT() {
  return STRINGS[useLang()];
}

// The content in the current language: stats, services, work, career, caseStudies.
export function useData() {
  return DATA[useLang()];
}
