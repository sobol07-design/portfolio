import { techStack } from "../data";
import { useLanguage } from "../i18n";
export function TechStack() {
  const en = useLanguage().language === "en";
  return (
    <section id="technologies" className="tech-section">
      <h2>{en ? "Design and technology for the web" : "Дизайн і технології для вебу"}</h2>
      <div className="tech-list">
        {techStack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </section>
  );
}
