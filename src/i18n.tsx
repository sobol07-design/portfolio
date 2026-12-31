import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Language = "uk" | "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: "uk", setLanguage: () => {} });

function initialLanguage(): Language {
  const query = new URLSearchParams(window.location.search).get("lang");
  if (query === "en" || query === "uk") return query;
  try { return localStorage.getItem("portfolio-language") === "en" ? "en" : "uk"; } catch { return "uk"; }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Serhii Soboliev | UX/UI Design & Web Development" : "Сергій Соболєв | UX/UI дизайн та веброзробка";
    const description = language === "en" ? "Serhii Soboliev designs and builds responsive websites and digital products for businesses." : "Сергій Соболєв створює швидкі бізнес-сайти, SPA та лендинги з UX/UI-дизайном, адаптивною версткою і фокусом на конверсію.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    try { localStorage.setItem("portfolio-language", language); } catch { /* Storage may be disabled. */ }
  }, [language]);
  useEffect(() => {
    const onPopState = () => setLanguage(initialLanguage());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const changeLanguage = (next: Language) => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState(window.history.state, "", url);
    setLanguage(next);
  };
  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
