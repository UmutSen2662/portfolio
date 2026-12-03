import type { Hero } from "./types";

export const HERO: Hero = {
  links: {
    github: "https://github.com/UmutSen2662",
    linkedin: "https://linkedin.com/in/umutsen-dev",
    resume: { en: "/resume-en.pdf", tr: "/resume-tr.pdf" },
    email: "mailto:umutsen2662@gmail.com",
  },
  resumeDownloadName: {
    en: "Umut Şen Resume.pdf",
    tr: "Umut Şen CV.pdf",
  },
  greeting: { en: "Hi, I'm Umut", tr: "Merhaba, ben Umut" },
  title: { en: ["Full-Stack", "Engineer"], tr: ["Full-Stack", "Mühendis"] },
  description: {
    en: "I build web apps with React, Node.js, and TypeScript.",
    tr: "React, Node.js ve TypeScript ile web uygulamaları geliştiriyorum.",
  },
  location: { en: "Denizli, Türkiye", tr: "Denizli, Türkiye" },
  viewProjects: { en: "View Projects", tr: "Projeleri Gör" },
};
