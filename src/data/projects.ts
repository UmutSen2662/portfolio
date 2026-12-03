import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "unsprung",
    title: "Unsprung",
    description: {
      en: "In-development endless driving game with deterministic terrain, a custom raycast vehicle, and a Bun telemetry backend.",
      tr: "Deterministik arazi, özel raycast araç fiziği ve Bun telemetri sunucusuyla geliştirme aşamasındaki sonsuz sürüş oyunu.",
    },
    detailedDescription: {
      en: "A browser driving game built around one idea: the world is a pure function. A seeded surface field generates the road and terrain, and the car, audio, HUD, and telemetry all sample the same data instead of raycasting meshes. The React and Three.js client streams terrain to a 10 km fog edge, drives a custom raycast EV with controller support, and paints a live racing line; the pure TypeScript simulation handles vehicle, score, autopilot, and minimap math. A Bun server collects pseudonymous playtest telemetry with no IP storage. In development: leaderboards, weekly challenges, personal stats, and a read-only stats site. Scores are client-reported, so anti-cheat is still an open problem.",
      tr: "Tek bir fikir etrafında kurulmuş bir tarayıcı sürüş oyunu: dünya bir pure function. Seed ile üretilen yüzey verisi yolu ve araziyi oluşturur; araç, ses, HUD ve telemetri mesh'leri raycast etmek yerine aynı veriyi örnekler. React ve Three.js client'ı araziyi 10 km fog edge'e kadar yükler, controller destekli özel bir raycast elektrikli aracı sürer ve canlı bir racing line çizer; pure TypeScript simülasyonu araç, skor, autopilot ve minimap matematiğini yönetir. Bir Bun sunucusu, IP saklamadan anonim playtest telemetrisi toplar. Geliştirme aşamasında: leaderboard'lar, weekly challenge'lar, kişisel stats ve read-only bir stats sitesi. Skorlar client tarafından bildirildiği için anti-cheat hâlâ çözülmemiş bir sorun.",
    },
    technologies: ["Three.js", "WebGL", "Bun", "React", "TypeScript", "Web Audio"],
    images: ["/images/unsprung-1.webp", "/images/unsprung-2.webp", "/images/unsprung-3.webp"],
    links: [
      {
        labelKey: "projects.viewLive",
        url: "https://unsprung.umutsen.dev",
        icon: "external",
      },
    ],
  },
  {
    id: "bookdrop",
    title: "Bookdrop",
    description: {
      en: "Windows desktop app that turns a folder of ebooks into a tidy EPUB library with metadata, covers, and a reading log.",
      tr: "Bir e-kitap klasörünü metadata, kapaklar ve okuma günlüğüyle düzenli bir EPUB kütüphanesine dönüştüren Windows masaüstü uygulaması.",
    },
    detailedDescription: {
      en: "Built with Tauri 2, Rust, React 19, and SQLite, Bookdrop converts EPUB, PDF, MOBI, AZW3, RTF, DOCX, HTML, or TXT files to EPUB with calibre, looks up metadata and covers across several sources, and files everything into one flat library folder. A review queue catches uncertain metadata and missing covers; reading status, notes, and pins live in SQLite, while the library stays portable as plain EPUB files. It also serves an OPDS catalog over Wi-Fi for KOReader, ships an in-app updater, and has no account or telemetry. Windows 10/11 only; calibre is required.",
      tr: "Tauri 2, Rust, React 19 ve SQLite ile geliştirilen Bookdrop, EPUB, PDF, MOBI, AZW3, RTF, DOCX, HTML veya TXT dosyalarını calibre ile EPUB'a dönüştürür, birkaç kaynaktan metadata ve kapak arar ve her şeyi tek bir düz kütüphane klasörüne yerleştirir. İnceleme kuyruğu belirsiz metadata'yı ve eksik kapakları yakalar; okuma durumu, notlar ve sabitlemeler SQLite'ta tutulur, kütüphane ise düz EPUB dosyaları olarak taşınabilir kalır. Ayrıca KOReader için Wi-Fi üzerinden bir OPDS kataloğu sunar, uygulama içi güncelleyici içerir ve hesap veya telemetri kullanmaz. Yalnızca Windows 10/11; calibre gerekir.",
    },
    technologies: ["Tauri", "Rust", "SQLite", "React", "TypeScript", "Tailwind"],
    images: [
      "/images/bookdrop-1.webp",
      "/images/bookdrop-2.webp",
      "/images/bookdrop-3.webp",
      "/images/bookdrop-4.webp",
    ],
    links: [
      {
        title: {
          en: "Download",
          tr: "İndir",
        },
        url: "https://github.com/UmutSen2662/bookdrop/releases/latest",
        icon: "external",
      },
      {
        labelKey: "projects.sourceCode",
        url: "https://github.com/UmutSen2662/bookdrop",
        icon: "github",
      },
    ],
  },
  {
    id: "bare-metal-paas",
    title: "Bare Metal PaaS",
    description: {
      en: "Single-node platform that deploys Git repos as isolated Linux users behind systemd and Caddy.",
      tr: "Git repo'larını izole Linux kullanıcıları olarak systemd ve Caddy arkasında çalıştıran single-node bir platform.",
    },
    detailedDescription: {
      en: "Turns a plain Linux server into a small application platform: it clones a repository, installs the runtime with mise, builds and runs the app as its own Linux user, writes a systemd unit, and routes the domain to it through Caddy's admin API. Deploys are serialized per app with a PID lock plus an in-process guard, and deleting an app tears down its user, service, files, and route. The systemd unit, Caddyfile, and .tool-versions files are generated by pure functions, so the test suite runs without root, systemd, or network access. Single-node by design: no job queue, rollback, migrations, or zero-downtime deploys.",
      tr: "Düz bir Linux sunucusunu küçük bir uygulama platformuna dönüştürür: repo'yu klonlar, runtime'ı mise ile kurar, uygulamayı kendi Linux kullanıcısı olarak build edip çalıştırır, bir systemd unit yazar ve domain'i Caddy'nin admin API'si üzerinden yönlendirir. Deploy'lar, uygulama başına PID lock ve in-process guard ile sıraya alınır; bir uygulama silindiğinde kullanıcısı, servisi, dosyaları ve route'u da kaldırılır. systemd unit, Caddyfile ve .tool-versions dosyaları pure function'larla üretildiği için test suite root, systemd veya ağ erişimi olmadan çalışır. Single-node olacak şekilde tasarlandı: job queue, rollback, migration veya zero-downtime deploy yok.",
    },
    technologies: [
      "FastAPI",
      "Systemd",
      "Caddy",
      "Python",
      "React",
      "SQLModel",
      "TypeScript",
      "Tailwind",
      "CI/CD",
    ],
    images: [
      "/images/bare-metal-paas-1.webp",
      "/images/bare-metal-paas-2.webp",
      "/images/bare-metal-paas-3.webp",
    ],
    links: [
      {
        labelKey: "projects.sourceCode",
        url: "https://github.com/UmutSen2662/bare-metal-paas",
        icon: "github",
      },
    ],
  },
  {
    id: "chat-app",
    title: "ChatApp",
    description: {
      en: "PWA chat app with WebRTC audio, real-time presence, and in-browser image compression.",
      tr: "WebRTC ses, real-time presence ve tarayıcı içi görsel sıkıştırma sunan PWA sohbet uygulaması.",
    },
    detailedDescription: {
      en: "PWA chat app with WebRTC audio and real-time presence. Queues ICE candidates asynchronously to resolve connection races, uses Supabase Realtime for signaling, and keeps room state consistent with a custom sync engine built on PostgreSQL Change Data Capture (CDC). Compresses images to WebP in the browser.",
      tr: "WebRTC sesi ve real-time presence sunan bir PWA sohbet uygulaması. Connection race condition'larını çözmek için ICE candidate'larını asenkron kuyruğa alır, signaling için Supabase Realtime kullanır ve PostgreSQL Change Data Capture (CDC) tabanlı özel bir sync engine ile room state'i tutarlı tutar. Görselleri tarayıcıda WebP'ye sıkıştırır.",
    },
    technologies: ["WebRTC", "Supabase", "PostgreSQL", "PWA", "React", "TypeScript", "Tailwind"],
    images: ["/images/chat-app-1.webp", "/images/chat-app-2.webp"],
    links: [
      {
        labelKey: "projects.viewLive",
        url: "https://chatapp.umutsen.dev",
        icon: "external",
      },
      {
        labelKey: "projects.sourceCode",
        url: "https://github.com/UmutSen2662/chat-app",
        icon: "github",
      },
    ],
  },
  {
    id: "mono",
    title: "Mono",
    description: {
      en: "Real-time multiplayer card game with server-filtered state, deterministic rules, and AI opponents.",
      tr: "Sunucu tarafında filtrelenen state, deterministik kurallar ve AI rakiplerle gerçek zamanlı multiplayer kart oyunu.",
    },
    detailedDescription: {
      en: "Real-time Socket.io game server that sends each player a filtered snapshot of the room, so opponents' hands and the draw pile never leave the server. The engine enforces the full card set, penalty stacking, turn reversals, bot turns, and reconnect handling; routes and sessions are hardened with validation, rate limits, and server-side room access. A Node test suite covers the rules plus an end-to-end socket check that verifies the per-player privacy boundary.",
      tr: "Gerçek zamanlı bir Socket.io oyun sunucusu, her oyuncuya odanın filtrelenmiş bir snapshot'ını gönderir; böylece rakiplerin elleri ve deste sunucudan hiç ayrılmaz. Oyun motoru tam kart setini, ceza katlamayı, sıra tersine çevirmeyi, bot hamlelerini ve yeniden bağlanmayı yönetir; rotalar ve oturumlar doğrulama, hız sınırları ve sunucu tarafı oda erişimiyle sağlamlaştırıldı. Bir Node test paketi, kuralların yanı sıra oyuncu başına gizlilik sınırını doğrulayan uçtan uca bir socket testini de kapsar.",
    },
    technologies: ["Node.js", "Socket.io", "Express.js", "EJS", "JavaScript", "CSS"],
    images: [
      "/images/mono-1.webp",
      "/images/mono-2.webp",
      "/images/mono-3.webp",
      "/images/mono-4.webp",
    ],
    links: [
      {
        labelKey: "projects.viewLive",
        url: "https://mono.umutsen.dev",
        icon: "external",
      },
      {
        labelKey: "projects.sourceCode",
        url: "https://github.com/UmutSen2662/mono",
        icon: "github",
      },
    ],
  },
  {
    id: "scheduler",
    title: "Scheduler",
    description: {
      en: "Offline-first PWA for building a weekly course schedule and tracking exam dates, with optional cloud sync.",
      tr: "Haftalık ders programı oluşturmaya ve sınav tarihlerini takip etmeye yarayan, opsiyonel cloud sync'li offline-first PWA.",
    },
    detailedDescription: {
      en: "Local-first by design: the schedule, course tags, and settings live in localStorage, so the grid opens instantly and keeps working without a connection. Signing in through Supabase Auth is optional and syncs those same fields across devices, while shared exam data is a read-only table protected by row-level security. A Python importer loads CET exam exports with the service role, and the app ships as an installable PWA with an app-shell cache and a Docker/nginx deployment. Built for METU NCC students; now feature-complete and no longer actively developed.",
      tr: "Baştan offline-first tasarlandı: program, ders etiketleri ve ayarlar localStorage'da tutulur; böylece program tablosu anında açılır ve bağlantı olmadan da çalışır. Supabase Auth ile giriş yapmak opsiyoneldir ve aynı alanları cihazlar arasında sync eder; ortak sınav verisi ise RLS ile korunan salt okunur bir tablodur. Bir Python script'i CET sınav export'larını service role ile yükler ve uygulama, app-shell cache'i olan ve Docker/nginx ile deploy edilen installable bir PWA olarak sunulur. METU NCC öğrencileri için geliştirildi; artık feature-complete ve aktif olarak geliştirilmiyor.",
    },
    technologies: ["Svelte", "Supabase", "PWA", "PostgreSQL", "Python", "Docker", "Vite"],
    images: ["/images/scheduler-1.webp", "/images/scheduler-2.webp", "/images/scheduler-3.webp"],
    links: [
      {
        labelKey: "projects.viewLive",
        url: "https://scheduler.umutsen.dev",
        icon: "external",
      },
      {
        labelKey: "projects.sourceCode",
        url: "https://github.com/UmutSen2662/scheduler",
        icon: "github",
      },
    ],
  },
];
