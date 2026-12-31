import projectOneImage from "./assets/project-1.jpg";
import projectTwoImage from "./assets/project-2.jpg";
import projectThreeImage from "./assets/project-3-nataliya-bila.webp";
import projectFourImage from "./assets/project-4-herasymyshyna.webp";
import projectFiveImage from "./assets/project-5-vinestate.jpg";
import projectSixImage from "./assets/project-6-oksana-cake.webp";

import projectSevenImage from "./assets/project-7-youvin.jpg";

export const projects = [
  {
    title: "Інтерактивний SPA-додаток «Кав'ярня»",
    shortTitle: "Кав’ярня",
    audience: "Для кав'ярень, ресторанів і локальних закладів",
    result: "Знайомить із меню та атмосферою закладу й веде від перегляду до замовлення.",
    tech: "Вебзастосунок • Інтерактивне меню • Адаптивний дизайн",
    description:
      "Розроблено адаптивну головну сторінку, меню та візуальну систему з плавними анімаціями.",
    link: "https://okrasa-portfolio.netlify.app",
    image: projectOneImage,
    imageClassName: "opacity-95 brightness-125 saturate-125 contrast-110",
  },
  {
    title: "Корпоративний медичний портал «RGCC»",
    shortTitle: "RGCC",
    audience: "Для медичної компанії з багатосторінковою структурою",
    result: "Допомагає пацієнтам швидко знайти потрібну інформацію та послуги.",
    tech: "Медичний портал • Багатосторінковий сайт • SEO",
    description:
      "Продумано структуру розділів, мобільну версію та зрозумілу подачу медичних послуг.",
    link: "https://rgcc-ukraine-onconomics.vercel.app",
    image: projectTwoImage,
    imageClassName: "opacity-80",
  },
  {
    title: "Агентство нерухомості Наталії Білої",
    shortTitle: "Наталія Біла",
    audience: "Для преміального агентства нерухомості у Вінниці",
    result:
      "Поєднує каталог нерухомості, експертний контент і запис на консультацію.",
    tech: "Сайт агентства • Каталог нерухомості • Фільтри",
    description:
      "Каталог продажу й оренди, сторінки послуг, відгуків і форми звернення об'єднано в одному сайті.",
    link: "https://nataliya-bila-portfolio.netlify.app",
    image: projectThreeImage,
    imageClassName: "opacity-90 saturate-110",
  },
  {
    title: "Сайт адвоката Тетяни Герасимишиної",
    shortTitle: "Адвокат",
    audience: "Для адвокатської практики у Вінниці",
    result:
      "Пояснює юридичні послуги й спрощує запис на консультацію.",
    tech: "Сайт адвоката • SEO • Онлайн-запис",
    description:
      "Послуги, вартість, відповіді на поширені запитання та експертні матеріали зібрано в одному сайті.",
    link: "https://www.advokat-herasymyshyna.com.ua",
    image: projectFourImage,
    imageClassName: "object-top opacity-95 saturate-110",
  },
  {
    title: "Каталог нерухомості «Власна Нерухомість»",
    shortTitle: "Нерухомість",
    audience: "Для агенції нерухомості у Вінниці",
    result:
      "Допомагає підібрати об'єкт за параметрами та зв'язатися з агенцією.",
    tech: "Каталог нерухомості • Пошук і фільтри • Локальне SEO",
    description:
      "Картки об'єктів, фільтри за параметрами та контакти агенції об'єднано в зручному каталозі.",
    link: "https://vinestate-catalog.vercel.app/",
    image: projectFiveImage,
    imageClassName: "opacity-90 saturate-110",
  },
  {
    title: "Сайт домашньої кондитерської Оксани Малихіної",
    shortTitle: "Кондитерська",
    audience: "Для кондитерської з тортами й десертами на замовлення у Вінниці",
    result:
      "Знайомить із десертами й допомагає надіслати замовлення онлайн.",
    tech: "Сайт кондитерської • Каталог десертів • Замовлення онлайн",
    description:
      "Каталог тортів, десертів, шоколаду й подарункових наборів доповнено відгуками та формою замовлення.",
    link: "https://vnoksana.com.ua/",
    image: projectSixImage,
    imageClassName: "opacity-95 saturate-110",
  },
  {
    title: "YOU VIN Real Estate — нерухомість у Вінниці",
    shortTitle: "YOU VIN",
    audience: "Для роботи з покупцями й продавцями нерухомості у Вінниці та передмісті",
    result: "Допомагає дізнатися про послуги та звернутися щодо купівлі або продажу нерухомості.",
    tech: "Сайт нерухомості • Послуги агента • Адаптивний дизайн",
    description: "Сайт YOU VIN Real Estate представляє послуги Юлії з пошуку нерухомості та супроводу від вибору об’єкта до угоди.",
    link: "https://youvin.vn.ua/",
    image: projectSevenImage,
    imageClassName: "object-center",
  },
];

const englishProjects: Array<Pick<(typeof projects)[number], "title" | "shortTitle" | "audience" | "result" | "tech" | "description">> = [
  { title: "Interactive café SPA", shortTitle: "Café", audience: "For cafés, restaurants, and local venues", result: "Introduces the menu and atmosphere and guides visitors toward placing an order.", tech: "Web app • Interactive menu • Responsive design", description: "A responsive menu, visual system, and clear navigation designed for a café." },
  { title: "RGCC medical portal", shortTitle: "RGCC", audience: "For a medical company with a multi-page structure", result: "Helps patients find information and services quickly.", tech: "Medical portal • Multi-page website • SEO", description: "A clear content structure, service pages, and accessible presentation of medical information." },
  { title: "Nataliya Bila Real Estate Agency", shortTitle: "Nataliya Bila", audience: "For a premium real estate agency in Vinnytsia", result: "Combines a property catalogue, expert content, and consultation booking.", tech: "Agency website • Property catalogue • Requests", description: "Property listings, service pages, reviews, and contact options brought together in one website." },
  { title: "Attorney Tetiana Herasymyshyna", shortTitle: "Attorney", audience: "For a legal practice in Vinnytsia", result: "Explains legal services and makes it easier to request a consultation.", tech: "Attorney website • SEO • Contact form", description: "Services, experience, reviews, and answers to common questions presented in a clear website." },
  { title: "Vlasna Nerukhomist property catalogue", shortTitle: "Real estate", audience: "For a real estate agency in Vinnytsia", result: "Helps visitors filter properties and contact the agency.", tech: "Property catalogue • Filters and requests • Local SEO", description: "Property listings, search filters, and agency contacts combined in a convenient catalogue." },
  { title: "Oksana Malykhina's home bakery", shortTitle: "Bakery", audience: "For a custom cake and dessert business in Vinnytsia", result: "Introduces the desserts and helps customers send an order online.", tech: "Bakery website • Product catalogue • Online orders", description: "A catalogue of cakes, desserts, cheesecakes, and gift boxes designed to inspire orders." },
  { title: "YOU VIN Real Estate — property in Vinnytsia", shortTitle: "YOU VIN", audience: "For property buyers and sellers in Vinnytsia and nearby areas", result: "Explains the services and helps visitors get in touch about buying or selling property.", tech: "Real estate website • Agent services • Responsive design", description: "The YOU VIN Real Estate website presents Yuliia's property search and transaction support services." },
];

export function getProjects(language: "uk" | "en") {
  return language === "en" ? projects.map((project, index) => ({ ...project, ...englishProjects[index] })) : projects;
}

export const techStack = [
  "React",
  "Vite",
  "Tailwind CSS",
  "Shadcn UI",
  "Framer Motion",
  "HTML5/CSS3",
  "JavaScript",
  "Weblium",
  "Local SEO",
  "Git",
];
