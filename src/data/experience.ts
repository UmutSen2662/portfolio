import type { Experience } from "./types";

export const EXPERIENCE: Experience[] = [
  {
    id: "orion-innovation",
    role: { en: "Backend Developer Intern", tr: "Backend Geliştirici Stajyeri" },
    startDate: { en: "Jul 2025", tr: "Tem 2025" },
    endDate: { en: "Aug 2025", tr: "Ağu 2025" },
    description: {
      en: "Implemented transactional audit logging and AOP-based performance improvements in a Java/Spring Boot enterprise platform. Worked in an 18-person team with CI/CD and Agile workflows.",
      tr: "Java/Spring Boot tabanlı büyük ölçekli bir kurumsal platformda transactional audit logging ve AOP tabanlı performans iyileştirmeleri uyguladım. 18 kişilik bir ekipte CI/CD ve Agile workflow'larla çalıştım.",
    },
    company: "Orion Innovation",
    technologies: ["Java Spring Boot", "PostgreSQL", "Hibernate/JPA", "Maven", "Swagger"],
  },
  {
    id: "3d-probox",
    role: { en: "Full-Stack Developer Intern", tr: "Full-Stack Geliştirici Stajyeri" },
    startDate: { en: "Jun 2024", tr: "Haz 2024" },
    endDate: { en: "Aug 2024", tr: "Ağu 2024" },
    description: {
      en: "Built custom Framer and Webflow plugins for no-code 3D model embedding. Added Supabase edge caching to cut query latency and server load, and wrote client-side fuzzy search for real-time model lookup.",
      tr: "3D modellerin no-code olarak embed edilmesi için özel Framer ve Webflow plugin'leri geliştirdim. Supabase edge caching ile query latency'yi ve sunucu yükünü azalttım; gerçek zamanlı model araması için client tarafında fuzzy search yazdım.",
    },
    company: "3D ProBox",
    technologies: ["React", "Svelte", "Supabase", "Framer API", "Webflow API"],
  },
];
