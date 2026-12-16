/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION (js/config.js)
 * ============================================================================
 * Edit this file to update personal links, images, descriptions, dates,
 * certificates, projects, and external integrations (EmailJS & Google Form)
 * without touching the core application logic.
 *
 * NOTE: Leave URLs or image paths as empty strings ("") until you are ready
 * to add them. The website automatically renders clean placeholders and safe
 * disabled states for empty values.
 * ============================================================================
 */

const PORTFOLIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL IDENTITY & PROFILE
  // --------------------------------------------------------------------------
  profile: {
    name: {
      en: "Nada Elmasry",
      ar: "ندى المصري",
    },
    title: {
      en: "AI Engineer | Data Analyst",
      ar: "مهندسة ذكاء اصطناعي | محللة بيانات",
    },
    // Path to your profile photo, e.g. "assets/images/profile/nada.jpg"
    // Leave empty ("") to show the dedicated Hero profile placeholder.
    imagePath: "assets/images/profile/profile.jpg",
    // Path or URL to your CV, e.g. "assets/cv/Nada_Elmasry_CV.pdf"
    cvUrl: "",
  },

  // --------------------------------------------------------------------------
  // 2. CONTACT & SOCIAL LINKS
  // --------------------------------------------------------------------------
  contact: {
    email: "nadaelmasry.4869@gmail.com",
    // Display format and international E.164 digits (without +) for wa.me link
    whatsappDisplay: "01282944658",
    whatsappNumberIntl: "201282944658",
    linkedinUrl: "https://www.linkedin.com/in/nada-elmasry4869",
    // Add your GitHub profile URL when ready, e.g. "https://github.com/username"
    githubUrl: "https://github.com/NadaELmasry486",
  },

  // --------------------------------------------------------------------------
  // 3. OPTIONAL SECTIONS TOGGLE (Reserved for future updates)
  // --------------------------------------------------------------------------
  sections: {
    showAchievements: false,
    showTestimonials: false,
  },

  // --------------------------------------------------------------------------
  // 4. EXPERIENCE & TRAINING PROGRAMS
  //    Edit dates, descriptions, logo paths, and certificate URLs here.
  //    Leave description/date empty ("") to use the bilingual placeholder label.
  // --------------------------------------------------------------------------
  experience: [
    {
      id: "nti",
      role: {
        en: "ML Trainee",
        ar: "متدربة تعلم آلي (ML Trainee)",
      },
      organization: {
        en: "National Telecommunication Institute (NTI)",
        ar: "المعهد القومي للاتصالات (NTI)",
      },
      date: {
        en: "Present",
        ar: "حالياً",
      },
      description: {
        en: "Currently training in machine learning at the National Telecommunication Institute, building hands-on skills in training and evaluating ML models.",
        ar: "أتدرب حالياً على تعلم الآلة في المعهد القومي للاتصالات، وأكتسب خبرة عملية في تدريب نماذج تعلم الآلة وتقييمها.",
      },
      // Optional organization logo path, e.g. "assets/icons/nti.png"
      logoPath: "",
    },
    {
      id: "gdg",
      role: {
        en: "AI Member – Core Team",
        ar: "عضوة فريق الذكاء الاصطناعي – الفريق الأساسي",
      },
      organization: {
        en: "GDG on Campus Zagazig (GDG)",
        ar: "GDG on Campus الزقازيق (GDG)",
      },
      date: {
        en: "2025 – 2026",
        ar: "2025 – 2026",
      },
      description: {
        en: "Served as an AI Member on the Google Developer Groups on Campus Zagazig core team for the 2025–2026 academic year.",
        ar: "عضوة في فريق الذكاء الاصطناعي ضمن الفريق الأساسي لمجتمع Google Developer Groups on Campus بالزقازيق للعام الدراسي 2025–2026.",
      },
      logoPath: "",
    },
  ],

  training: [
    {
      id: "huawei-ai",
      organization: {
        en: "Huawei",
        ar: "هواوي (Huawei)",
      },
      program: {
        en: "HCIA-AI V4.0",
        ar: "HCIA-AI V4.0 – الذكاء الاصطناعي",
      },
      date: {
        en: "Oct 2026",
        ar: "أكتوبر 2026",
      },
      certificateUrl: "",
      // Local certificate image — opens in the on-page viewer
      certificateImage: "assets/images/certificates/huawei-hcia-ai.jpg",
      logoPath: "",
    },
    {
      id: "huawei-bigdata",
      organization: {
        en: "Huawei",
        ar: "هواوي (Huawei)",
      },
      program: {
        en: "HCIA-Big Data V3.5",
        ar: "HCIA-Big Data V3.5 – البيانات الضخمة",
      },
      date: {
        en: "Oct 2026",
        ar: "أكتوبر 2026",
      },
      certificateUrl: "",
      // Local certificate image — opens in the on-page viewer
      certificateImage: "assets/images/certificates/huawei-hcia-big-data.jpg",
      logoPath: "",
    },
    {
      id: "iti-da",
      organization: {
        en: "ITI",
        ar: "معهد تكنولوجيا المعلومات (ITI)",
      },
      program: {
        en: "Data Analytics & BI (Power BI & Tableau) – 144 hrs",
        ar: "تحليل البيانات وذكاء الأعمال (Power BI و Tableau) – 144 ساعة",
      },
      date: {
        en: "Jul – Aug 2026",
        ar: "يوليو – أغسطس 2026",
      },
      certificateUrl: "",
      // Local certificate image — opens in the on-page viewer
      certificateImage: "assets/images/certificates/iti-data-analytics-bi.jpg",
      logoPath: "",
    },
  ],

  // --------------------------------------------------------------------------
  // 5. FEATURED PROJECTS
  //    Add image paths (e.g. "assets/images/projects/my-project.png"),
  //    descriptions, live/project URLs, and GitHub repo URLs when ready.
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "malaaz",
      number: "01",
      title: {
        en: "Malaaz (ملاذ)",
        ar: "ملاذ (Malaaz)",
      },
      overview: {
        en: "A humanitarian aid web platform where people can request help safely — no account, name, or phone number needed — and follow their request with a tracking code.",
        ar: "منصة ويب للمساعدات الإنسانية تتيح طلب المساعدة بأمان — بدون حساب أو اسم أو رقم هاتف — ومتابعة الطلب بكود تتبع.",
      },
      description: {
        en: "Built by a 5-person team for the SHIRAA 2026 Arab AI Hackathon. Requests reach the nearest active aid center, and users can find hospitals, clinics, and water points, chat with the Malaaz AI assistant, and read an emergency guide. I worked on the AI part of the project.",
        ar: "نفذه فريق من 5 أفراد ضمن هاكاثون شِراع 2026 العربي للذكاء الاصطناعي. يصل الطلب لأقرب مركز مساعدة نشط، ويمكن للمستخدم إيجاد المستشفيات والعيادات ونقاط المياه، والتحدث مع مساعد ملاذ الذكي، وقراءة دليل الطوارئ. عملت على جزء الذكاء الاصطناعي في المشروع.",
      },
      technologies: [
        { en: "AI Assistant", ar: "مساعد ذكي" },
        { en: "Gemini API", ar: "Gemini API" },
        { en: "Request Classification", ar: "تصنيف الطلبات" },
        { en: "Web App", ar: "تطبيق ويب" },
      ],
      imagePath: "assets/images/projects/malaaz.jpg",
      // "top" keeps the top of a tall phone screenshot visible (logo + headline)
      imagePosition: "top",
      projectUrl: "https://malaaz.0xcode7.xyz",
      githubUrl: "",
    },
    {
      id: "enerwise",
      number: "02",
      title: {
        en: "ENERWISE",
        ar: "ENERWISE",
      },
      overview: {
        en: "An AI-powered energy management system that monitors energy consumption across multiple buildings using IoT-style data streaming and Machine Learning.",
        ar: "نظام إدارة طاقة مدعوم بالذكاء الاصطناعي يراقب استهلاك الطاقة عبر مبانٍ متعددة باستخدام بث البيانات بأسلوب إنترنت الأشياء (IoT) وتعلم الآلة.",
      },
      // Leave empty ("") to display the editable description placeholder
      description: {
        en: "",
        ar: "",
      },
      technologies: [
        { en: "Exploratory Data Analysis (EDA)", ar: "تحليل البيانات الاستكشافي (EDA)" },
        { en: "Machine Learning Models", ar: "نماذج تعلم الآلة" },
        { en: "Data Streaming", ar: "بث البيانات" },
      ],
      imagePath: "assets/images/projects/enerwise.jpg",
      // "top-left" keeps the ENERWISE logo, sidebar and KPI cards visible
      imagePosition: "top-left",
      projectUrl: "https://enerwise.fastapicloud.dev/",
      githubUrl: "",
    },
  ],

  // --------------------------------------------------------------------------
  // 6. CERTIFICATES (any number of cards — the image opens in a viewer;
  //    "url" is optional and adds a "Verify" link)
  //    Leave title, organization, date, imagePath, and url empty ("") until
  //    you are ready to populate them.
  // --------------------------------------------------------------------------
  certificates: [
    {
      id: 1,
      title: { en: "HCIA-AI V4.0", ar: "HCIA-AI V4.0" },
      organization: { en: "Huawei ICT Academy", ar: "أكاديمية هواوي ICT" },
      date: { en: "Oct 2026", ar: "أكتوبر 2026" },
      imagePath: "assets/images/certificates/huawei-hcia-ai.jpg",
      url: "",
    },
    {
      id: 2,
      title: { en: "HCIA-Big Data V3.5", ar: "HCIA-Big Data V3.5" },
      organization: { en: "Huawei ICT Academy", ar: "أكاديمية هواوي ICT" },
      date: { en: "Oct 2026", ar: "أكتوبر 2026" },
      imagePath: "assets/images/certificates/huawei-hcia-big-data.jpg",
      url: "",
    },
    {
      id: 3,
      title: { en: "Data Analytics & BI (Power BI & Tableau)", ar: "تحليل البيانات وذكاء الأعمال (Power BI و Tableau)" },
      organization: { en: "Information Technology Institute (ITI)", ar: "معهد تكنولوجيا المعلومات (ITI)" },
      date: { en: "Jul – Aug 2026", ar: "يوليو – أغسطس 2026" },
      imagePath: "assets/images/certificates/iti-data-analytics-bi.jpg",
      url: "",
    },
    {
      id: 4,
      title: { en: "Data Analytics Essentials", ar: "أساسيات تحليل البيانات (Data Analytics Essentials)" },
      organization: { en: "Cisco Networking Academy", ar: "أكاديمية سيسكو للشبكات" },
      date: { en: "Sep 2026", ar: "سبتمبر 2026" },
      imagePath: "assets/images/certificates/cisco-data-analytics-essentials.jpg",
      url: "",
    },
    {
      id: 5,
      title: { en: "HCIA-Cloud Computing V5.5", ar: "HCIA-Cloud Computing V5.5" },
      organization: { en: "Huawei ICT Academy", ar: "أكاديمية هواوي ICT" },
      date: { en: "Oct 2026", ar: "أكتوبر 2026" },
      imagePath: "assets/images/certificates/huawei-hcia-cloud-computing.jpg",
      url: "",
    },
    {
      id: 6,
      title: { en: "HCIA-Datacom V2.0", ar: "HCIA-Datacom V2.0" },
      organization: { en: "Huawei ICT Academy", ar: "أكاديمية هواوي ICT" },
      date: { en: "Oct 2026", ar: "أكتوبر 2026" },
      imagePath: "assets/images/certificates/huawei-hcia-datacom.jpg",
      url: "",
    },
    {
      id: 7,
      title: { en: "GDG on Campus – AI Member, Core Team", ar: "GDG on Campus – عضوة فريق الذكاء الاصطناعي" },
      organization: { en: "Google Developer Groups on Campus Zagazig", ar: "Google Developer Groups on Campus الزقازيق" },
      date: { en: "2025 – 2026", ar: "2025 – 2026" },
      imagePath: "assets/images/certificates/gdg-on-campus-core-team.jpg",
      url: "",
    },
    {
      id: 8,
      title: { en: "Algorithm Analysis & Design", ar: "تحليل وتصميم الخوارزميات" },
      organization: { en: "Udemy", ar: "Udemy" },
      date: { en: "Aug 2026", ar: "أغسطس 2026" },
      imagePath: "assets/images/certificates/udemy-algorithm-analysis-design.jpg",
      url: "https://ude.my/UC-e6202a1e-1bdb-4d44-a3b0-3b6cd0522aa4",
    },
    {
      id: 9,
      title: { en: "AI in Cybersecurity", ar: "الذكاء الاصطناعي في الأمن السيبراني" },
      organization: { en: "SHIRAA 2026 Arab AI Hackathon – EMC", ar: "هاكاثون شِراع 2026 – مركز ماستر التعليمي" },
      date: { en: "Nov 2026", ar: "نوفمبر 2026" },
      imagePath: "assets/images/certificates/shiraa-ai-in-cybersecurity.jpg",
      url: "",
    },
    {
      id: 10,
      title: { en: "Programming & Programming Languages", ar: "البرمجة ولغات البرمجة" },
      organization: { en: "SHIRAA 2026 Arab AI Hackathon – EMC", ar: "هاكاثون شِراع 2026 – مركز ماستر التعليمي" },
      date: { en: "Nov 2026", ar: "نوفمبر 2026" },
      imagePath: "assets/images/certificates/shiraa-programming-languages.jpg",
      url: "",
    },
    {
      id: 11,
      title: { en: "n8n Workshop – DEEP DIVE Program", ar: "ورشة n8n – برنامج DEEP DIVE" },
      organization: { en: "ZagEng Family", ar: "ZagEng Family" },
      date: { en: "2026", ar: "2026" },
      imagePath: "assets/images/certificates/deep-dive-n8n-workshop.jpg",
      url: "",
    },
    {
      id: 12,
      title: { en: "Fundamentals of Programming", ar: "أساسيات البرمجة" },
      organization: { en: "Kian Academy", ar: "أكاديمية كيان (Kian Academy)" },
      date: { en: "Oct 2025", ar: "أكتوبر 2025" },
      imagePath: "assets/images/certificates/kian-programming-fundamentals.jpg",
      url: "",
    },
  ],

  // --------------------------------------------------------------------------
  // 7. EXTERNAL INTEGRATIONS
  // --------------------------------------------------------------------------
  // EmailJS Configuration (https://www.emailjs.com/)
  // Use ONLY public client-side keys here. Never store private API secrets.
  // Your EmailJS template should deliver messages to: nadaelmasry.4869@gmail.com
  emailjs: {
    serviceId: "",
    templateId: "",
    publicKey: "",
    recipientEmail: "nadaelmasry.4869@gmail.com",
  },

  // --------------------------------------------------------------------------
  // "Your Feedback Matters" section
  // --------------------------------------------------------------------------
  // HOW IT WORKS
  //  • Nothing filled in → "Submit" opens the visitor's email app (old fallback).
  //  • googleFormUrl + googleFormEntryIds.rating filled in → feedback is sent
  //    straight to your Google Form in the background; the visitor never leaves
  //    the page. You read the answers in Google Forms → "Responses".
  //  • Only googleFormUrl filled in → "Submit" opens the form in a new tab.
  feedback: {
    // The FULL link of your form (not the short forms.gle link), e.g.
    // "https://docs.google.com/forms/d/e/1FAIpQL.../viewform"
    googleFormUrl: "",
    // Get these from Google Forms → ⋮ → "Get pre-filled link": fill any answer,
    // click "Get link", copy it, and find the "entry.XXXXXXXXX" next to each answer.
    googleFormEntryIds: {
      rating: "",   // e.g. "entry.123456789"  (question type: Linear scale 1–5)
      message: "",  // e.g. "entry.987654321"  (question type: Paragraph)
      name: "",     // e.g. "entry.555555555"  (question type: Short answer, optional)
    },

    // ---- Reviews shown on the website (visitors only see what you approve) ----
    // Option A — add reviews by hand. Example:
    //   { name: "Ahmed", rating: 5, message: "Great portfolio, clean projects!" },
    //   { name: { en: "Sara", ar: "سارة" }, rating: 4, message: { en: "...", ar: "..." } },
    testimonials: [],

    // Option B — show approved rows from the form's Google Sheet automatically.
    //  1) In the Sheet add a column titled "Approved" and type ✓ next to any
    //     review you want on the site (rows without ✓ stay hidden).
    //  2) File → Share → Publish to web → choose the responses sheet → CSV → Publish.
    //  3) Paste that link here (it ends with "output=csv").
    approvedReviewsSheetCsvUrl: "",
    // Column titles in the Sheet (= your question titles in the form)
    sheetColumns: {
      name: "Name",
      rating: "Rating",
      message: "Message",
      approved: "Approved",
    },
    // Maximum number of review cards shown on the site
    maxReviewsShown: 6,
  },
};
