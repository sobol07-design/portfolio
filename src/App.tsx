import { Contacts } from "./components/Contacts";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { TechStack } from "./components/TechStack";
import { RevealSection } from "./components/RevealSection";
import { LanguageProvider, useLanguage } from "./i18n";
function scrollToContacts() {
  document.getElementById("contacts")?.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function Page() {
  const { language } = useLanguage();
  return (
    <>
      <a className="skip-link" href="#portfolio">
        {language === "en" ? "Skip to portfolio" : "Перейти до робіт"}
      </a>
      <div className="ambient-light" aria-hidden="true">
        <div className="blue-light" />
        <div className="graphite-light" />
      </div>
      <Header onContactClick={scrollToContacts} />
      <main id="top" className="site-content">
        <div className="hero-stage">
          <Hero onContactClick={scrollToContacts} />
        </div>
        <div className="content-stage">
          <RevealSection>
            <Portfolio />
          </RevealSection>
          <RevealSection>
            <TechStack />
          </RevealSection>
          <RevealSection>
            <Contacts />
          </RevealSection>
        </div>
      </main>
    </>
  );
}
function App() { return <LanguageProvider><Page /></LanguageProvider>; }
export default App;

