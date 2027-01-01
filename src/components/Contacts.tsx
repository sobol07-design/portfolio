import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useLanguage } from "../i18n";
export function Contacts() {
  const en = useLanguage().language === "en";
  const links = [
    { href: "https://t.me/Serhii_Soboliev", label: "Telegram", Icon: Send },
    {
      href: "mailto:info@serhiisoboliev.com",
      label: "info@serhiisoboliev.com",
      Icon: Mail,
    },
    {
      href: "viber://chat?number=%2B380674162004",
      label: "Viber",
      Icon: MessageCircle,
    },
    { href: "tel:+380674162004", label: "+380 67 416 20 04", Icon: Phone },
  ];
  return (
    <footer id="contacts" className="contacts-section">
      <div className="contact-intro">
        <h2>
          {en ? "Have an idea" : "Є ідея"}
          <br />
          {en ? <>for a <span>website?</span></> : <>для <span>сайту?</span></>}
        </h2>
        <p>
          {en ? "Tell me what your business needs. Let's discuss your goals, budget, timeline, and the right approach for your project." : "Розкажіть, що потрібно вашому бізнесу. Обговоримо цілі, бюджет, терміни й відповідний формат реалізації."}
        </p>
      </div>
      <div className="contact-links">
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
          >
            <span>
              <Icon size={19} />
              {label}
            </span>
            <ArrowUpRight size={22} />
          </a>
        ))}
      </div>
      <div className="footer-signature">
        <span>{en ? "Serhii Soboliev" : "Сергій Соболєв"}</span>
        <span>{en ? "UX/UI design · Web development" : "UX/UI дизайн · Веброзробка"}</span>
        <a href="#top">{en ? "Back to top ↑" : "Нагору ↑"}</a>
      </div>
    </footer>
  );
}
