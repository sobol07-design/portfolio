import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n";
export function Header({ onContactClick }: { onContactClick: () => void }) {
  const { language, setLanguage } = useLanguage();
  const en = language === "en";
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label={en ? "Main navigation" : "Основна навігація"}>
        <a className="wordmark" href="#top">
          <span className="brand-symbol">S.</span>{en ? "Serhii Soboliev" : "Сергій Соболєв"}
        </a>
        <div className="nav-links">
          <a href="#portfolio">{en ? "Work" : "Роботи"}</a>
          <a href="#technologies">{en ? "Technologies" : "Технології"}</a>
          <button onClick={onContactClick}>
            {en ? "Contact" : "Контакти"} <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="language-switch" role="group" aria-label={en ? "Language" : "Мова"}>
          <button type="button" lang="uk" aria-pressed={!en} onClick={() => setLanguage("uk")}>UA</button>
          <button type="button" lang="en" aria-pressed={en} onClick={() => setLanguage("en")}>EN</button>
        </div>
      </nav>
    </header>
  );
}
