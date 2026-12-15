// All page text that is not inside a case study lives here, in both languages.
// English is the default (served at /), Chinese is served at /zh/.

export type Lang = "en" | "zh";
export const langs: Lang[] = ["en", "zh"];

export const htmlLang: Record<Lang, string> = { en: "en", zh: "zh-Hant-TW" };

/** Build a path for a language: path("zh", "/design-for-all") -> "/zh/design-for-all" */
export function path(lang: Lang, p = "/"): string {
  const clean = p.startsWith("/") ? p : `/${p}`;
  return lang === "en" ? clean : `/zh${clean === "/" ? "/" : clean}`;
}

/** The same page in the other language */
export function switchPath(currentPath: string, to: Lang): string {
  const base = currentPath.replace(/^\/zh(?=\/|$)/, "") || "/";
  return path(to, base);
}

export const ui = {
  en: {
    siteTitle: "Yushan — UX Designer",
    description: "UX Designer with 3 years at ASUS, specializing in B2C e-commerce and accessibility.",
    skip: "Skip to main content",
    nav: { about: "About", works: "Works", services: "Personal skills" },
    footerWorks: "Selected Works",
    resume: "Download Resume",
    privacyLink: "Privacy",
    resumeBtn: "Download CV/Resume",
    contact: {
      label: "Get in touch",
      hint: "(opens your email app)",
      subject: "Hello from [Name] at [Company]",
      body: "Hi Yu Shan,\n\nI'm [name] from [company]. I'd like to talk with you about [role / project].\n\n[A few details: team, timeline, location or remote]\n\nBest,\n[Name]",
    },
    pdfNewTab: "(PDF, opens in a new tab)",
    newTab: "(opens in a new tab)",
    location: "Taipei, Taiwan",
    switchLabel: "中文",
    darkMode: "Dark mode",
    switchAria: "切換為中文版",
    next: "Next",
    carouselAria: "Project images, scroll horizontally",
    prev: "Previous image",
    nextImg: "Next image",
    imageOf: (i: number, n: number) => `Project image ${i} of ${n}`,

    hero: {
      welcome: "UX & IA Designer",
      intro: "UX Designer with 3 years at ASUS, specializing in B2C e-commerce and accessibility. Currently open to UX roles.",
      aboutLink: "About me",
      scroll: "Scroll to see more ↓",
      imgAlt: "My skill set as a chain of linked rings: UX/UI design, front-end development, accessibility best practices, a user-centered approach, data analysis, and business objectives.",
    },
    about: {
      label: "About Me",
      name: "YU SHAN HSU",
      bio: `I'm a <strong>UX designer</strong> with a focus on <strong>B2C digital products</strong>. My work includes <strong>brand-side website design</strong>, <strong>design system planning</strong>, and leading <strong>cross-functional teams</strong> to optimize user experience. I use a <strong>data-driven approach</strong> to develop strategies for multi-language sites. With a strong foundation in <strong>front-end development</strong>, I ensure a smooth connection between design vision and technical implementation, creating digital experiences that are both user-centric and on-brand.`,
      timeline: [
        { title: "User Experience Designer", org: "ASUS｜ Taipei, Taiwan", date: "Apr 2022 – May 2025" },
        { title: "E-commerce Website Project", org: "Hexschool Front-End Bootcamp｜ Remote + On-site", date: "Mar 2021 – Nov 2021" },
        { title: "Social Media Intern", org: "New Crazy Colours ｜ Monza, Italy", date: "Jul 2020 – Oct 2020" },
        { title: "Future Design Research club", org: "Domus Academy X-Lab｜ Milan, Italy", date: "Feb 2020 – Apr 2020" },
      ],
    },
    works: {
      label: "Design target",
      statement: "I specialize in creating user-centered solutions by combining UX/UI design, front-end development, and accessibility. I'm adept at translating data insights and business objectives into successful design outcomes.",
    },
    services: {
      label: "What I bring",
      statement: "From strategy to execution, I create tailored design solutions that transform ideas into impactful digital experiences. My focus is on building designs that not only look beautiful but also deliver measurable results.",
      items: [
        { title: "Service design", text: "Designing end-to-end experiences that align business goals with user needs. I craft seamless service journeys that elevate brands and create meaningful connections with audiences." },
        { title: "Google Analytics (GA4)", text: "Turning data into actionable insight. I leverage GA4 to track user behavior, measure performance, and uncover opportunities—helping businesses optimize design strategies and achieve measurable growth." },
        { title: "Front End knowledge", text: "Bridging design and development with a solid understanding of front-end technologies. I ensure that every digital solution is not only visually compelling but also realistic and efficient to implement" },
        { title: "Web Accessibility", text: "Building inclusive digital experiences where everyone can participate. By integrating accessibility standards into design, I help brands extend their reach and strengthen their online presence" },
      ],
    },
  },

  zh: {
    siteTitle: "徐瑀珊 Yushan — UX Designer",
    description: "在 ASUS 擔任 3 年 UX Designer，專注 B2C 電商與無障礙設計。",
    skip: "跳到主要內容",
    nav: { about: "關於我", works: "作品", services: "專業能力" },
    footerWorks: "精選作品",
    resume: "下載履歷",
    privacyLink: "隱私權說明",
    resumeBtn: "下載履歷",
    contact: {
      label: "寄信給我",
      hint: "（會開啟你的郵件程式）",
      subject: "【聯繫】公司名稱 - 姓名",
      body: "瑀珊你好，\n\n我是【公司名稱】的【姓名】，想跟你聊聊【職缺／專案】。\n\n【簡單說明：團隊、時程、地點或是否遠端】\n\n【姓名】敬上",
    },
    pdfNewTab: "（PDF，會開新分頁）",
    newTab: "（會開新分頁）",
    location: "台灣 台北",
    switchLabel: "EN",
    darkMode: "深色模式",
    switchAria: "Switch to English",
    next: "下一個作品",
    carouselAria: "專案圖片，可左右捲動",
    prev: "上一張",
    nextImg: "下一張",
    imageOf: (i: number, n: number) => `專案圖片 ${i} / ${n}`,

    hero: {
      welcome: "UX／IA 設計師",
      intro: "在 ASUS 擔任 3 年 UX Designer，專注 B2C 電商與無障礙設計。正在找 UX 相關的工作機會。",
      aboutLink: "關於我",
      scroll: "往下看更多 ↓",
      imgAlt: "我的能力組合，以相扣的圓環呈現：UX/UI 設計、前端開發、無障礙最佳實踐、以使用者為中心、數據分析、商業目標。",
    },
    about: {
      label: "關於我",
      name: "徐瑀珊",
      bio: `我是專注 <strong>B2C 數位產品</strong>的 <strong>UX designer</strong>，做過<strong>品牌官網設計</strong>、<strong>design system 規劃</strong>，也帶過<strong>跨部門團隊</strong>一起優化使用者體驗。我用<strong>數據</strong>來訂定多語系網站的策略；因為有<strong>前端開發</strong>的底子，設計和實作之間能銜接得比較順，做出來的東西兼顧使用者需求和品牌調性。`,
      timeline: [
        { title: "使用者體驗設計師", org: "ASUS｜台灣 台北", date: "2022.04 – 2025.05" },
        { title: "電商網站專案", org: "六角學院前端工程訓練營｜遠端 + 實體", date: "2021.03 – 2021.11" },
        { title: "社群行銷實習生", org: "New Crazy Colours｜義大利 蒙札", date: "2020.07 – 2020.10" },
        { title: "Future Design Research club", org: "Domus Academy X-Lab｜義大利 米蘭", date: "2020.02 – 2020.04" },
      ],
    },
    works: {
      label: "設計方向",
      statement: "我結合 UX/UI 設計、前端開發和無障礙設計，做以使用者為中心的解決方案，也擅長把數據洞察和商業目標轉成實際的設計成果。",
    },
    services: {
      label: "我能帶來什麼",
      statement: "從策略到執行，我依需求打造設計方案，把想法變成有影響力的數位體驗。我在意的不只是好看，還要能看到成效。",
      items: [
        { title: "服務設計", text: "設計端到端的體驗，讓商業目標和使用者需求對齊。我規劃順暢的服務流程，提升品牌，也拉近品牌和使用者的距離。" },
        { title: "Google Analytics (GA4)", text: "把數據變成能行動的洞察。我用 GA4 追蹤使用者行為、衡量成效、找出改善機會，幫團隊調整設計策略，做出看得到的成長。" },
        { title: "前端知識", text: "我了解前端技術，能在設計和開發之間溝通。我做的設計不只好看，也實際做得出來、開發起來有效率。" },
        { title: "網頁無障礙", text: "打造每個人都能使用的數位體驗。把無障礙標準放進設計裡，幫品牌觸及更多使用者，也讓品牌形象更完整。" },
      ],
    },
  },
} as const;
