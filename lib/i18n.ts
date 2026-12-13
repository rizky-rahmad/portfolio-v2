export type Locale = "en" | "id"

export const DEFAULT_LOCALE: Locale = "en"
export const LOCALE_STORAGE_KEY = "rizky-portfolio-lang"

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "id"
}

export interface PortfolioCopy {
  meta: {
    homeTitle: string
    demosTitle: string
    nerveSystemsTitle: string
    channelflowTitle: string
    peopleosTitle: string
    unicornCmsTitle: string
  }
  nav: {
    about: string
    education: string
    experience: string
    certifications: string
    projects: string
    demos: string
    contact: string
    cta: string
    askAi: string
    openMenu: string
    closeMenu: string
    switchLanguage: string
  }
  hero: {
    greeting: string
    roles: string
    subtitle: string
    askAi: string
    viewWork: string
    resume: string
  }
  about: {
    heading: string
    subheading: string
    cardTitle: string
    bio: string
    bioLabels: {
      location: string
      phone: string
      email: string
      experience: string
    }
    experienceValue: string
    interestsTitle: string
    expertiseTitle: string
    methodologiesTitle: string
    skillCategories: {
      productDelivery: string
      aiApplications: string
      webMobile: string
      backendData: string
      deploymentTesting: string
      design: string
    }
    skillItems: {
      productDelivery: string[]
      aiApplications: string[]
      webMobile: string[]
      backendData: string[]
      deploymentTesting: string[]
      design: string[]
    }
  }
  education: {
    heading: string
    subheading: string
    educationTitle: string
    currentlyEnrolled: string
    hackathonsTitle: string
    languagesTitle: string
    languages: {
      english: string
      englishLevel: string
      indonesian: string
      indonesianLevel: string
    }
    items: Array<{
      id: string
      degree: string
      institution: string
      location: string
      period: string
      description: string
      highlights: string[]
      current: boolean
    }>
    hackathons: Array<{
      id: string
      title: string
      description: string
      skills: string[]
    }>
  }
  experience: {
    heading: string
    subheading: string
    showFewer: string
    showAllProjects: (count: number) => string
    items: Array<{
      id: string
      title: string
      company: string
      location: string
      period: string
      type: string
      responsibilities: string[]
      projects?: Array<{
        name: string
        demoUrl?: string
        points: string[]
      }>
      skills: string[]
    }>
  }
  certifications: {
    heading: string
    subheading: string
    latestAchievement: string
    showCredential: string
    viewFullCertificate: (title: string) => string
    closeModal: string
    certificateFullView: string
    trainingHeading: string
    dicodingPeriod: string
    featured: {
      title: string
      issuer: string
      date: string
      description: string
      skills: string[]
    }
    others: Array<{
      id: string
      title: string
      issuer: string
      date: string
      image: string
    }>
  }
  projects: {
    heading: string
    subheading: string
    moreProjectsHeading: string
    defaultLabel: string
    showLess: string
    readFullOverview: string
    interactiveDemo: string
    liveDemo: string
    sourceCode: string
    screenshotAlt: (title: string) => string
    tryDemoAria: (title: string) => string
    openSiteAria: (title: string) => string
    viewSourceAria: (title: string) => string
    items: Array<{
      id: string
      title: string
      description: string
      image: string
      liveUrl?: string
      githubUrl?: string
      demoUrl?: string
      stack: string[]
      featured: boolean
      label?: string
    }>
  }
  contact: {
    heading: string
    subheading: string
    infoTitle: string
    infoIntro: string
    locationLabel: string
    directTitle: string
    directBody: string
    formTitle: string
    submittedTitle: string
    submittedBody: string
    fields: {
      name: string
      namePlaceholder: string
      email: string
      emailPlaceholder: string
      subject: string
      subjectPlaceholder: string
      message: string
      messagePlaceholder: string
    }
    submitting: string
    submitCta: string
    waTemplate: {
      header: string
      name: string
      email: string
      subject: string
      message: string
    }
  }
  footer: {
    tagline: string
    quickLinksTitle: string
    contactTitle: string
    builtPrefix: (year: number) => string
    builtSuffix: string
    backToTop: string
  }
  chatbot: {
    title: string
    subtitle: string
    greeting: string
    starterPrompts: string[]
    thinking: string
    placeholder: string
    sendAria: string
    clearAria: string
    closeAria: string
    openAria: string
    fabLabel: string
    fallbackError: string
    networkError: string
  }
  demos: {
    backToPortfolio: string
    pageHeading: string
    pageSubheading: string
    prototypesHeading: string
    liveSitesHeading: string
    openDemo: string
    visitLiveSite: string
    allDemos: string
    localMock: string
    footerPortfolio: string
    footerDemos: string
    footerTop: string
    backToTopAria: string
    sectionsAria: (title: string) => string
    nerveSystems: {
      indexDescription: string
      shellDescription: string
      tries: string[]
      tabs: {
        map: string
        credits: string
      }
    }
    channelflow: {
      description: string
      tries: string[]
      tabs: {
        inbox: string
        booking: string
        mobile: string
        voice: string
      }
    }
    peopleos: {
      indexDescription: string
      shellDescription: string
      tries: string[]
    }
    unicornCms: {
      indexDescription: string
      shellDescription: string
      tries: string[]
    }
    liveSites: {
      applymate: string
      barakahQurban: string
      sikemas: string
    }
  }
}

export const COPY: Record<Locale, PortfolioCopy> = {
  en: {
    meta: {
      homeTitle: "Rahmad Rizki | Full Stack, Software & Forward Deployed Engineer",
      demosTitle: "Interactive Demos | Rahmad Rizki",
      nerveSystemsTitle: "The Nerve Systems Demo | Rahmad Rizki",
      channelflowTitle: "Channelflow Demo | Rahmad Rizki",
      peopleosTitle: "PeopleOS Demo | Rahmad Rizki",
      unicornCmsTitle: "Unicorn CMS Demo | Rahmad Rizki",
    },
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      certifications: "Certifications",
      projects: "Projects",
      demos: "Demos",
      contact: "Contact",
      cta: "Let’s Talk",
      askAi: "Ask My AI",
      openMenu: "Toggle menu",
      closeMenu: "Close menu",
      switchLanguage: "Switch language",
    },
    hero: {
      greeting: "Hi, I’m ",
      roles: "Full Stack, Software & Forward Deployed Engineer",
      subtitle: "Web, mobile, and AI apps built for day-to-day business operations",
      askAi: "Ask My AI",
      viewWork: "View Work",
      resume: "Resume",
    },
    about: {
      heading: "About Me",
      subheading: "Shipping web, mobile, and AI software for real operations.",
      cardTitle: "Background",
      bio: "I build web, mobile, AI, and internal monitoring systems for business operations. Day to day, I work directly with staff and managers to map flows, ship with Claude Code, test with real users, and handle releases across omnichannel messaging, booking, HR, multi-brand CMS, and service observability. Open to full-time and international remote roles, including Forward Deployed Engineer.",
      bioLabels: {
        location: "Location",
        phone: "Phone",
        email: "Email",
        experience: "Experience",
      },
      experienceValue: "3+ Years",
      interestsTitle: "Interests & Next Up",
      expertiseTitle: "Technical Stack",
      methodologiesTitle: "Workflows & Methods",
      skillCategories: {
        productDelivery: "Product Delivery",
        aiApplications: "AI Applications",
        webMobile: "Web & Mobile",
        backendData: "Back-End & Data",
        deploymentTesting: "Deployment & Testing",
        design: "Design",
      },
      skillItems: {
        productDelivery: [
          "Product flows & scoping",
          "AI-assisted delivery (Claude Code)",
          "User testing",
          "Release ownership",
        ],
        aiApplications: [
          "RAG & semantic search",
          "Tool calling & guardrails",
          "Human handoff",
          "Voice agents (LiveKit)",
          "Mastra",
          "Gemini",
          "OpenRouter",
          "OpenAI Whisper",
        ],
        webMobile: [
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Vite",
          "React Native (Expo)",
          "OTA updates",
        ],
        backendData: [
          "Go",
          "Gin",
          "SQLite",
          "Node.js",
          "Hono",
          "Express",
          "PostgreSQL",
          "Drizzle ORM",
          "Redis & BullMQ",
          "RBAC & OAuth 2.0",
        ],
        deploymentTesting: [
          "Docker",
          "Coolify",
          "Cloudflare",
          "GitHub Actions",
          "Vitest",
          "Playwright E2E",
        ],
        design: ["UI/UX systems", "Figma"],
      },
    },
    education: {
      heading: "Education",
      subheading: "Computer science foundations paired with hands-on shipping and AI hackathons.",
      educationTitle: "Academic History",
      currentlyEnrolled: "Currently Enrolled",
      hackathonsTitle: "Hackathons",
      languagesTitle: "Languages",
      languages: {
        english: "English",
        englishLevel: "Proficient",
        indonesian: "Bahasa Indonesia",
        indonesianLevel: "Native",
      },
      items: [
        {
          id: "binus",
          degree: "Bachelor of Computer Science",
          institution: "Bina Nusantara (BINUS) Online",
          location: "Jakarta, Indonesia",
          period: "Nov 2025 to Present",
          description: "D3-to-S1 top-up program, expected graduation Nov 2027.",
          highlights: ["Top-up Program", "Expected Nov 2027"],
          current: true,
        },
        {
          id: "udemy",
          degree: "Full-Stack Web Developer Bootcamp",
          institution: "Udemy | Dr. Angela Yu",
          location: "Online",
          period: "Bootcamp",
          description: "JavaScript (ES6), Node.js, Express, REST APIs, Git, and PostgreSQL.",
          highlights: [],
          current: false,
        },
        {
          id: "usk",
          degree: "Diploma III in Informatics Management",
          institution: "Syiah Kuala University",
          location: "Banda Aceh, Indonesia",
          period: "2016 to 2021",
          description: "Focused on Data Structures, Algorithms, and Relational Database Systems (RDBMS).",
          highlights: ["GPA: 3.18/4.00", "Data Structures", "Algorithms", "RDBMS"],
          current: false,
        },
      ],
      hackathons: [
        {
          id: "ai-hackathons",
          title: "AI Innovation Hackathons",
          description:
            "Build working AI prototypes under hackathon deadlines, combining NLP features with Dockerized microservices to automate repetitive tasks.",
          skills: ["NLP Integration", "MVP Development", "Dockerized Microservices", "Rapid Prototyping"],
        },
      ],
    },
    experience: {
      heading: "Work Experience",
      subheading: "Production systems I’ve built and maintained across web, mobile, AI, and infrastructure.",
      showFewer: "Show fewer highlights",
      showAllProjects: (count) => `Show all ${count} projects`,
      items: [
        {
          id: "pt-unicorn",
          title: "Full Stack Developer",
          company: "PT Unicorn",
          location: "Ubud, Bali, Indonesia",
          period: "Jun 2026 to Present",
          type: "Full-time",
          responsibilities: [],
          projects: [
            {
              name: "The Nerve Systems",
              demoUrl: "/demos/nerve-systems",
              points: [
                "Built a lightweight monitoring portal (single Go binary, SQLite, React) replacing heavy observability stacks.",
                "Shipped an interactive service map for servers, apps, domains, AI agents, and POS outlets with live status.",
                "Added AI/vendor credit tracking and grouped WhatsApp alerts via Fonnte with 4-hour active repeats.",
              ],
            },
            {
              name: "Channelflow",
              demoUrl: "/demos/channelflow",
              points: [
                "Extended omnichannel inbox (WhatsApp, IG, email, TikTok) handling ~17,700 messages and 3,500 bookings/mo.",
                "Built RAG AI replies (~400 drafts/day) with staff handoff, voice-note transcription, and queue retries.",
                "Extended Expo Android booking app (day/list/month views, OTA updates) and built a LiveKit voice booking pilot.",
              ],
            },
            {
              name: "PeopleOS",
              demoUrl: "/demos/peopleos",
              points: [
                "Shipped web and Expo mobile HR features for 154 employees: GPS clock-in, leave, and two-step approvals.",
                "Built AI interview authoring controls and integration fixes for reviewing interviewer scripts.",
              ],
            },
            {
              name: "Unicorn CMS",
              demoUrl: "/demos/unicorn-cms",
              points: [
                "Built a drag-and-drop multi-brand page builder from scratch with 20+ components and per-device layouts.",
                "Added site imports, custom-domain publishing, SEO controls, and Playwright E2E verification.",
              ],
            },
          ],
          skills: [
            "Go",
            "SQLite",
            "Next.js",
            "Hono",
            "Mastra",
            "PostgreSQL",
            "React Native (Expo)",
            "LiveKit",
            "Playwright",
          ],
        },
        {
          id: "bpsdm-aceh",
          title: "Full Stack Developer",
          company: "BPSDM Aceh",
          location: "Aceh, Indonesia",
          period: "Sep 2025 to Nov 2025",
          type: "Contract",
          responsibilities: [
            "Built SIKEMAS (sikemasbpsdm.web.id), a complaint management platform with ticket tracking, role-based access, audit logs, and analytics.",
            "Built an online attendance system with role-based access, one check-in per employee per day, and daily and monthly reports.",
          ],
          skills: ["React", "Node.js", "Express", "PostgreSQL"],
        },
        {
          id: "kejari-aceh-besar",
          title: "Website Developer & IT Support",
          company: "Aceh Besar Prosecutor’s Office",
          location: "Aceh Besar, Indonesia",
          period: "2022 to 2024",
          type: "Full-time",
          responsibilities: [
            "Maintained the public WordPress website and produced digital assets including banners, videos, and infographics.",
            "Handled technical support and troubleshooting for 40+ staff members.",
          ],
          skills: ["WordPress", "Technical Support", "Digital Assets"],
        },
        {
          id: "dsai-usk",
          title: "Office Administrator & IT Support",
          company: "DS&AI Syiah Kuala University",
          location: "Banda Aceh, Indonesia",
          period: "2021",
          type: "Contract",
          responsibilities: [
            "Resolved staff and student IT issues within 24 hours and assisted with digital content.",
          ],
          skills: ["IT Support", "Digital Content"],
        },
        {
          id: "agc-scopus",
          title: "Website Developer",
          company: "AGC-Scopus 2019 (The 2nd Aceh Global Conference)",
          location: "Banda Aceh, Indonesia",
          period: "2019",
          type: "Project",
          responsibilities: [
            "Designed and managed the conference website for 100+ attendees, pushing live schedule updates during the event.",
          ],
          skills: ["Web Design", "Content Management"],
        },
      ],
    },
    certifications: {
      heading: "Licenses & Certifications",
      subheading: "Verified credentials in cloud AI, API deployment, and full-stack development.",
      latestAchievement: "Latest credential",
      showCredential: "Verify Credential",
      viewFullCertificate: (title) => `View full certificate: ${title}`,
      closeModal: "Close modal",
      certificateFullView: "Certificate full view",
      trainingHeading: "Training & Webinars",
      dicodingPeriod: "Dicoding Indonesia, Jun 2026 to Jun 2029",
      featured: {
        title: "Microsoft Certified: Azure AI Fundamentals AI-900",
        issuer: "Microsoft",
        date: "Mar 2026",
        description:
          "Covers core machine learning and AI concepts alongside Microsoft Azure AI services, including computer vision and cognitive workloads.",
        skills: ["Artificial Intelligence", "Machine Learning", "Azure Cognitive Services", "Computer Vision"],
      },
      others: [
        {
          id: "hacktiv8",
          title: "AI Productivity and AI API Integration for Developers",
          issuer: "Hacktiv8",
          date: "2026",
          image: "/images/certificates/gen-ai-hacktiv8.jpg",
        },
        {
          id: "gdg",
          title: "From Code to Cloud: Building and Deploying REST APIs with Google Cloud",
          issuer: "Google Developer Group",
          date: "2026",
          image: "/images/certificates/Sertifikat_Tech_Talk_2.jpg",
        },
        {
          id: "udemy",
          title: "Fullstack Web Development Bootcamp",
          issuer: "Udemy",
          date: "2025",
          image: "/images/certificates/sertifikat_udemy.jpg",
        },
      ],
    },
    projects: {
      heading: "Selected Projects",
      subheading: "Shipped products and prototypes you can inspect live or try right in your browser.",
      moreProjectsHeading: "More Projects",
      defaultLabel: "Personal project",
      showLess: "Show less",
      readFullOverview: "Read full overview",
      interactiveDemo: "Interactive Demo",
      liveDemo: "Live Site",
      sourceCode: "Source Code",
      screenshotAlt: (title) => `Screenshot of ${title}`,
      tryDemoAria: (title) => `Try the ${title} interactive demo`,
      openSiteAria: (title) => `Open the ${title} website`,
      viewSourceAria: (title) => `View the ${title} source on GitHub`,
      items: [
        {
          id: "nerve-systems",
          title: "The Nerve Systems: Infrastructure & Service Map",
          description:
            "Single-binary Go and SQLite monitoring portal replacing heavy observability stacks. Tracks servers, apps, domains, AI agents, and POS outlets on an interactive service map, alongside AI vendor credit balances and grouped WhatsApp alerts.",
          image: "/images/projects/nerve-systems.webp",
          demoUrl: "/demos/nerve-systems",
          stack: ["Go", "SQLite", "React", "TypeScript", "Playwright"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "channelflow",
          title: "Channelflow: Omnichannel AI Agent",
          description:
            "Omnichannel inbox (WhatsApp, IG, email, TikTok) handling ~17,700 messages and 3,500 bookings/month. Includes RAG AI replies (~400 drafts/day) with staff handoff, Expo Android booking app, and a LiveKit voice booking agent pilot.",
          image: "/images/projects/channelflow.webp",
          demoUrl: "/demos/channelflow",
          stack: ["Next.js", "Hono", "Mastra", "BullMQ", "PostgreSQL", "Drizzle", "Expo", "LiveKit"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "peopleos",
          title: "PeopleOS: HR Operations Platform",
          description:
            "Web and Expo mobile HR platform used by 154 employees for hiring, scheduling, GPS clock-in, and two-step leave approvals, plus AI interview script authoring controls.",
          image: "/images/projects/peopleos.webp",
          demoUrl: "/demos/peopleos",
          stack: ["React", "Express", "PostgreSQL", "Drizzle", "React Native (Expo)"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "unicorn-cms",
          title: "Unicorn CMS: Multi-brand Website Builder",
          description:
            "Drag-and-drop page builder with 20+ components, per-device layouts, version history, site imports, custom-domain publishing, and Playwright end-to-end tests.",
          image: "/images/projects/unicorn-cms.webp",
          demoUrl: "/demos/unicorn-cms",
          stack: ["Next.js", "Hono", "PostgreSQL", "Drizzle", "Tiptap", "Playwright"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "portfolio-ai",
          title: "Portfolio with AI Assistant",
          description:
            "Bilingual AI assistant grounded in my resume with semantic indexing (reply latency cut from ~49s to ~2s). Optimized rendering to lift mobile PageSpeed from 90 to 98 (LCP 508 ms).",
          image: "/images/projects/portfolio-ai.webp",
          liveUrl: "https://rizky-portfolio.pages.dev",
          githubUrl: "https://github.com/rizky-rahmad/portfolio-v2",
          stack: ["Next.js", "Gemini", "Cloudflare", "GitHub Actions"],
          featured: true,
        },
        {
          id: "applymate",
          title: "ApplyMate AI",
          description:
            "Compares a resume against a job description to surface skill gaps, match scores, and a tailored cover letter draft.",
          image: "/images/projects/applymate.webp",
          liveUrl: "https://apply-mate-ai-nine.vercel.app",
          githubUrl: "https://github.com/rizky-rahmad/ApplyMateAi",
          stack: ["Next.js", "TypeScript", "Gemini", "Tailwind CSS"],
          featured: false,
        },
        {
          id: "barakah-qurban",
          title: "Barakah Qurban",
          description:
            "Responsive product landing page for a Qurban cattle provider, built with scroll-triggered animations and clean catalog sections for mobile shoppers.",
          image: "/images/projects/barakah-qurban.jpg",
          liveUrl: "https://barakah-qurban.vercel.app",
          githubUrl: "https://github.com/rizky-rahmad/barakah-qurban",
          stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Radix UI"],
          featured: false,
        },
        {
          id: "sikemas",
          title: "SIKEMAS: Complaint Management System",
          description:
            "Built SIKEMAS (sikemasbpsdm.web.id) for BPSDM Aceh with ticket tracking, role-based access, audit logs, and reporting analytics.",
          image: "/images/projects/sikemas.webp",
          liveUrl: "https://sikemasbpsdm.web.id",
          stack: [
            "React (Vite)",
            "Bootstrap 5",
            "Node.js",
            "Express",
            "PostgreSQL",
            "JWT",
            "Google OAuth 2.0",
          ],
          featured: false,
        },
        {
          id: "attendance",
          title: "Online Attendance Platform",
          description:
            "Built an employee attendance system for BPSDM Aceh with role-based access, one check-in per employee per day, and daily/monthly reports.",
          image: "/images/projects/attendance.webp",
          stack: ["React (Vite)", "Bootstrap 5", "Node.js", "Express", "PostgreSQL", "JWT"],
          featured: false,
        },
      ],
    },
    contact: {
      heading: "Let’s Work Together",
      subheading: "Hiring for a full-stack or forward-deployed role, or need help shipping a product? Reach out directly.",
      infoTitle: "Direct Contact",
      infoIntro:
        "I’m open to full-time roles and international remote teams. Email or WhatsApp are the fastest ways to reach me.",
      locationLabel: "Location",
      directTitle: "Interviews & Role Inquiries",
      directBody: "Send a note by email or WhatsApp. I respond directly to interview invites and technical discussions.",
      formTitle: "Send a Message",
      submittedTitle: "Opening WhatsApp",
      submittedBody: "Your message is pre-filled. Tap send in WhatsApp to finish.",
      fields: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "name@company.com",
        subject: "Subject",
        subjectPlaceholder: "Role or project inquiry",
        message: "Message",
        messagePlaceholder: "Share details about the role, team, or project…",
      },
      submitting: "Opening WhatsApp…",
      submitCta: "Send via WhatsApp",
      waTemplate: {
        header: "*New Message from Portfolio*",
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message",
      },
    },
    footer: {
      tagline: "Full Stack, Software & Forward Deployed Engineer building web, mobile, and AI apps for business operations.",
      quickLinksTitle: "Quick Links",
      contactTitle: "Contact",
      builtPrefix: (year) => `© 2024–${year} Rahmad Rizki. Built with`,
      builtSuffix: "using Next.js & Tailwind CSS.",
      backToTop: "Back to Top",
    },
    chatbot: {
      title: "Ask Rizky AI",
      subtitle: "Answers grounded in Rahmad’s real experience.",
      greeting:
        "Hi, I’m Rahmad Rizki’s AI assistant. Ask me anything about his projects, tech stack, or work experience.",
      starterPrompts: [
        "What AI systems has Rahmad built?",
        "Summarize his impact at PT Unicorn",
        "Is he open to remote roles?",
      ],
      thinking: "Thinking…",
      placeholder: "Ask about Rahmad’s work…",
      sendAria: "Send message",
      clearAria: "Clear chat history",
      closeAria: "Close chat",
      openAria: "Open chat",
      fabLabel: "Ask Me",
      fallbackError: "Sorry, something went wrong on my end. Please try again in a moment.",
      networkError: "Could not reach the AI service right now. Please try again shortly.",
    },
    demos: {
      backToPortfolio: "Back to portfolio",
      pageHeading: "Interactive demos",
      pageSubheading: "Try playable browser prototypes with fictional data. No account needed.",
      prototypesHeading: "Playable prototypes",
      liveSitesHeading: "Live sites",
      openDemo: "Open demo",
      visitLiveSite: "Visit live site",
      allDemos: "All demos",
      localMock: "Local mock",
      footerPortfolio: "Portfolio",
      footerDemos: "Demos",
      footerTop: "Top",
      backToTopAria: "Back to top",
      sectionsAria: (title) => `${title} sections`,
      nerveSystems: {
        indexDescription: "Interactive service topology map, floating problems panel, and AI vendor credit tracker.",
        shellDescription: "Single-binary monitoring portal mock with interactive service map, problems panel, and vendor credits.",
        tries: ["Service map", "Problems panel", "Vendor credits"],
        tabs: {
          map: "Service Map",
          credits: "Credits",
        },
      },
      channelflow: {
        description: "Omnichannel AI inbox, booking wizard, staff board, and live voice agent.",
        tries: ["AI inbox", "Booking", "Mobile board", "Voice"],
        tabs: {
          inbox: "AI Inbox",
          booking: "Booking",
          mobile: "Mobile board",
          voice: "Voice",
        },
      },
      peopleos: {
        indexDescription: "HR dashboard, two-step leave approvals, GPS clock-in, and hiring board.",
        shellDescription: "HR overview, two-step leave approvals, shift clock-in, and hiring pipeline.",
        tries: ["Leave approval", "Clock-in", "Hiring"],
      },
      unicornCms: {
        indexDescription: "Visual page builder with device layouts, drag reorder, and version history.",
        shellDescription: "Visual page builder with drag reorder, inline editing, and device layouts.",
        tries: ["Add blocks", "Device preview", "Undo/Redo"],
      },
      liveSites: {
        applymate: "Compares a resume against a job posting and drafts a tailored cover letter.",
        barakahQurban: "Responsive landing page for a Qurban cattle provider.",
        sikemas: "Complaint management platform with ticket tracking, RBAC, and analytics.",
      },
    },
  },
  id: {
    meta: {
      homeTitle: "Rahmad Rizki | Full Stack, Software & Forward Deployed Engineer",
      demosTitle: "Demo Interaktif | Rahmad Rizki",
      nerveSystemsTitle: "Demo The Nerve Systems | Rahmad Rizki",
      channelflowTitle: "Demo Channelflow | Rahmad Rizki",
      peopleosTitle: "Demo PeopleOS | Rahmad Rizki",
      unicornCmsTitle: "Demo Unicorn CMS | Rahmad Rizki",
    },
    nav: {
      about: "Tentang",
      education: "Pendidikan",
      experience: "Pengalaman",
      certifications: "Sertifikasi",
      projects: "Proyek",
      demos: "Demo",
      contact: "Kontak",
      cta: "Hubungi Saya",
      askAi: "Tanya AI Saya",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      switchLanguage: "Ganti bahasa",
    },
    hero: {
      greeting: "Halo, saya ",
      roles: "Full Stack, Software & Forward Deployed Engineer",
      subtitle: "Membangun aplikasi web, mobile, dan AI untuk operasional bisnis sehari-hari",
      askAi: "Tanya AI Saya",
      viewWork: "Lihat Proyek",
      resume: "CV / Resume",
    },
    about: {
      heading: "Tentang Saya",
      subheading: "Membangun produk web, mobile, dan AI yang dipakai langsung di operasional bisnis.",
      cardTitle: "Profil Singkat",
      bio: "Saya membangun aplikasi web, mobile, AI, dan sistem monitoring internal untuk operasional bisnis. Sehari-hari saya berdiskusi langsung dengan staf dan manajer untuk menyusun alur produk, membangun dengan Claude Code, menguji bersama user, lalu mengawal rilis lintas omnichannel messaging, booking, HR, CMS multi-brand, dan observability layanan. Terbuka untuk posisi full-time maupun remote internasional, termasuk Forward Deployed Engineer.",
      bioLabels: {
        location: "Lokasi",
        phone: "Telepon / WA",
        email: "Email",
        experience: "Pengalaman",
      },
      experienceValue: "3+ Tahun",
      interestsTitle: "Minat & Fokus Berikutnya",
      expertiseTitle: "Stack Teknis",
      methodologiesTitle: "Cara Kerja & Metodologi",
      skillCategories: {
        productDelivery: "Product Delivery",
        aiApplications: "Aplikasi AI",
        webMobile: "Web & Mobile",
        backendData: "Back-End & Data",
        deploymentTesting: "Deployment & Testing",
        design: "Desain",
      },
      skillItems: {
        productDelivery: [
          "Alur produk & scoping",
          "Delivery dengan Claude Code",
          "Pengujian bersama user",
          "Pengawalan rilis",
        ],
        aiApplications: [
          "RAG & semantic search",
          "Tool calling & guardrails",
          "Human handoff",
          "Voice agents (LiveKit)",
          "Mastra",
          "Gemini",
          "OpenRouter",
          "OpenAI Whisper",
        ],
        webMobile: [
          "TypeScript",
          "React",
          "Next.js",
          "Tailwind CSS",
          "Vite",
          "React Native (Expo)",
          "OTA updates",
        ],
        backendData: [
          "Go",
          "Gin",
          "SQLite",
          "Node.js",
          "Hono",
          "Express",
          "PostgreSQL",
          "Drizzle ORM",
          "Redis & BullMQ",
          "RBAC & OAuth 2.0",
        ],
        deploymentTesting: [
          "Docker",
          "Coolify",
          "Cloudflare",
          "GitHub Actions",
          "Vitest",
          "Playwright E2E",
        ],
        design: ["Sistem UI/UX", "Figma"],
      },
    },
    education: {
      heading: "Pendidikan",
      subheading: "Dasar ilmu komputer yang terus saya asah lewat proyek nyata dan hackathon AI.",
      educationTitle: "Riwayat Pendidikan",
      currentlyEnrolled: "Sedang Berjalan",
      hackathonsTitle: "Hackathon",
      languagesTitle: "Bahasa",
      languages: {
        english: "Bahasa Inggris",
        englishLevel: "Fasih (Proficient)",
        indonesian: "Bahasa Indonesia",
        indonesianLevel: "Bahasa Ibu",
      },
      items: [
        {
          id: "binus",
          degree: "S1 Ilmu Komputer (Computer Science)",
          institution: "Bina Nusantara (BINUS) Online",
          location: "Jakarta, Indonesia",
          period: "Nov 2025 – Sekarang",
          description: "Program ekstensi (D3 ke S1), target lulus Nov 2027.",
          highlights: ["Program Ekstensi D3–S1", "Target Lulus Nov 2027"],
          current: true,
        },
        {
          id: "udemy",
          degree: "Full-Stack Web Developer Bootcamp",
          institution: "Udemy | Dr. Angela Yu",
          location: "Online",
          period: "Bootcamp",
          description: "JavaScript (ES6), Node.js, Express, REST APIs, Git, dan PostgreSQL.",
          highlights: [],
          current: false,
        },
        {
          id: "usk",
          degree: "Diploma III Manajemen Informatika",
          institution: "Universitas Syiah Kuala",
          location: "Banda Aceh, Indonesia",
          period: "2016 – 2021",
          description: "Fokus pada Struktur Data, Algoritma, dan Sistem Basis Data Relasional (RDBMS).",
          highlights: ["IPK: 3.18/4.00", "Struktur Data", "Algoritma", "RDBMS"],
          current: false,
        },
      ],
      hackathons: [
        {
          id: "ai-hackathons",
          title: "AI Innovation Hackathons",
          description:
            "Aktif ikut hackathon AI untuk membangun prototipe kerja dalam waktu singkat, menggabungkan fitur NLP dan microservices berbasis Docker untuk memangkas pekerjaan manual.",
          skills: ["Integrasi NLP", "Pengembangan MVP", "Dockerized Microservices", "Rapid Prototyping"],
        },
      ],
    },
    experience: {
      heading: "Pengalaman Kerja",
      subheading: "Sistem production yang saya bangun dan rawat di ranah web, mobile, AI, dan infrastruktur.",
      showFewer: "Tampilkan lebih sedikit",
      showAllProjects: (count) => `Lihat semua ${count} proyek`,
      items: [
        {
          id: "pt-unicorn",
          title: "Full Stack Developer",
          company: "PT Unicorn",
          location: "Ubud, Bali, Indonesia",
          period: "Jun 2026 – Sekarang",
          type: "Full-time",
          responsibilities: [],
          projects: [
            {
              name: "The Nerve Systems",
              demoUrl: "/demos/nerve-systems",
              points: [
                "Membangun portal monitoring ringan (single binary Go, SQLite, React) tanpa stack observability berat.",
                "Merancang service map interaktif untuk server, aplikasi, domain, AI agent, dan outlet POS secara real-time.",
                "Menambahkan pelacakan saldo kredit vendor AI serta alert WhatsApp terkelompok lewat Fonnte.",
              ],
            },
            {
              name: "Channelflow",
              demoUrl: "/demos/channelflow",
              points: [
                "Mengembangkan inbox omnichannel (WhatsApp, IG, email, TikTok) dengan ~17.700 pesan & 3.500 booking/bulan.",
                "Membangun balasan AI berbasis RAG (~400 draf/hari), handoff staf, transkripsi voice note, dan queue retry.",
                "Mengembangkan aplikasi booking Android (Expo, OTA update) serta pilot voice booking agent dengan LiveKit.",
              ],
            },
            {
              name: "PeopleOS",
              demoUrl: "/demos/peopleos",
              points: [
                "Mengembangkan fitur HR web & Expo mobile untuk 154 karyawan: absensi GPS, cuti, dan approval dua tahap.",
                "Membangun kontrol pembuatan wawancara AI untuk meninjau skrip pewawancara dan perbaikan integrasi.",
              ],
            },
            {
              name: "Unicorn CMS",
              demoUrl: "/demos/unicorn-cms",
              points: [
                "Membangun drag-and-drop page builder multi-brand dari nol dengan 20+ komponen dan layout per perangkat.",
                "Menambahkan impor situs, publikasi domain brand, pengaturan SEO, serta pengujian E2E Playwright.",
              ],
            },
          ],
          skills: [
            "Go",
            "SQLite",
            "Next.js",
            "Hono",
            "Mastra",
            "PostgreSQL",
            "React Native (Expo)",
            "LiveKit",
            "Playwright",
          ],
        },
        {
          id: "bpsdm-aceh",
          title: "Full Stack Developer",
          company: "BPSDM Aceh",
          location: "Aceh, Indonesia",
          period: "Sep 2025 – Nov 2025",
          type: "Kontrak",
          responsibilities: [
            "Membangun SIKEMAS (sikemasbpsdm.web.id), platform manajemen pengaduan dengan pelacakan tiket, role-based access, audit log, dan analitik.",
            "Membangun sistem absensi online dengan role-based access, batas satu kali check-in per pegawai per hari, serta laporan harian dan bulanan.",
          ],
          skills: ["React", "Node.js", "Express", "PostgreSQL"],
        },
        {
          id: "kejari-aceh-besar",
          title: "Website Developer & IT Support",
          company: "Kejaksaan Negeri Aceh Besar",
          location: "Aceh Besar, Indonesia",
          period: "2022 – 2024",
          type: "Full-time",
          responsibilities: [
            "Mengelola website publik WordPress dan memproduksi aset digital seperti banner, video, dan infografis.",
            "Menangani dukungan teknis dan troubleshooting untuk 40+ pegawai.",
          ],
          skills: ["WordPress", "Technical Support", "Aset Digital"],
        },
        {
          id: "dsai-usk",
          title: "Office Administrator & IT Support",
          company: "DS&AI Universitas Syiah Kuala",
          location: "Banda Aceh, Indonesia",
          period: "2021",
          type: "Kontrak",
          responsibilities: [
            "Menyelesaikan kendala IT staf dan mahasiswa dalam 24 jam serta membantu kebutuhan konten digital.",
          ],
          skills: ["IT Support", "Konten Digital"],
        },
        {
          id: "agc-scopus",
          title: "Website Developer",
          company: "AGC-Scopus 2019 (The 2nd Aceh Global Conference)",
          location: "Banda Aceh, Indonesia",
          period: "2019",
          type: "Proyek",
          responsibilities: [
            "Merancang dan mengelola website konferensi untuk 100+ peserta, termasuk pembaruan jadwal secara langsung selama acara berlangsung.",
          ],
          skills: ["Web Design", "Content Management"],
        },
      ],
    },
    certifications: {
      heading: "Lisensi & Sertifikasi",
      subheading: "Sertifikasi terverifikasi di bidang cloud AI, deployment API, dan full-stack development.",
      latestAchievement: "Sertifikasi terbaru",
      showCredential: "Lihat Kredensial",
      viewFullCertificate: (title) => `Lihat sertifikat penuh: ${title}`,
      closeModal: "Tutup tampilan",
      certificateFullView: "Tampilan penuh sertifikat",
      trainingHeading: "Pelatihan & Webinar",
      dicodingPeriod: "Dicoding Indonesia, Jun 2026 – Jun 2029",
      featured: {
        title: "Microsoft Certified: Azure AI Fundamentals AI-900",
        issuer: "Microsoft",
        date: "Mar 2026",
        description:
          "Mencakup konsep dasar machine learning dan AI beserta layanan Microsoft Azure AI, termasuk computer vision dan cognitive services.",
        skills: ["Artificial Intelligence", "Machine Learning", "Azure Cognitive Services", "Computer Vision"],
      },
      others: [
        {
          id: "hacktiv8",
          title: "AI Productivity and AI API Integration for Developers",
          issuer: "Hacktiv8",
          date: "2026",
          image: "/images/certificates/gen-ai-hacktiv8.jpg",
        },
        {
          id: "gdg",
          title: "From Code to Cloud: Building and Deploying REST APIs with Google Cloud",
          issuer: "Google Developer Group",
          date: "2026",
          image: "/images/certificates/Sertifikat_Tech_Talk_2.jpg",
        },
        {
          id: "udemy",
          title: "Fullstack Web Development Bootcamp",
          issuer: "Udemy",
          date: "2025",
          image: "/images/certificates/sertifikat_udemy.jpg",
        },
      ],
    },
    projects: {
      heading: "Proyek Pilihan",
      subheading: "Produk yang sudah rilis dan prototipe interaktif yang bisa langsung dicoba di browser.",
      moreProjectsHeading: "Proyek Lainnya",
      defaultLabel: "Proyek pribadi",
      showLess: "Tampilkan lebih sedikit",
      readFullOverview: "Baca selengkapnya",
      interactiveDemo: "Demo Interaktif",
      liveDemo: "Buka Situs",
      sourceCode: "Kode Sumber",
      screenshotAlt: (title) => `Tangkapan layar ${title}`,
      tryDemoAria: (title) => `Coba demo interaktif ${title}`,
      openSiteAria: (title) => `Buka situs ${title}`,
      viewSourceAria: (title) => `Lihat kode sumber ${title} di GitHub`,
      items: [
        {
          id: "nerve-systems",
          title: "The Nerve Systems: Portal Monitoring & Service Map",
          description:
            "Portal monitoring single-binary Go dan SQLite sebagai pengganti stack observability berat. Memantau server, aplikasi, domain, AI agent, dan outlet POS lewat service map interaktif, pelacakan kredit vendor AI, serta alert WhatsApp.",
          image: "/images/projects/nerve-systems.webp",
          demoUrl: "/demos/nerve-systems",
          stack: ["Go", "SQLite", "React", "TypeScript", "Playwright"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "channelflow",
          title: "Channelflow: Omnichannel AI Agent",
          description:
            "Inbox omnichannel (WhatsApp, IG, email, TikTok) yang memproses ~17.700 pesan dan 3.500 booking/bulan. Dilengkapi balasan AI berbasis RAG (~400 draf/hari) dengan handoff staf, aplikasi Android Expo, dan pilot voice booking agent LiveKit.",
          image: "/images/projects/channelflow.webp",
          demoUrl: "/demos/channelflow",
          stack: ["Next.js", "Hono", "Mastra", "BullMQ", "PostgreSQL", "Drizzle", "Expo", "LiveKit"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "peopleos",
          title: "PeopleOS: Platform Operasional HR",
          description:
            "Platform HR web dan mobile Expo untuk 154 karyawan: rekrutmen, jadwal shift, absensi GPS, approval cuti dua tahap, serta kontrol peninjauan skrip wawancara AI.",
          image: "/images/projects/peopleos.webp",
          demoUrl: "/demos/peopleos",
          stack: ["React", "Express", "PostgreSQL", "Drizzle", "React Native (Expo)"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "unicorn-cms",
          title: "Unicorn CMS: Website Builder Multi-brand",
          description:
            "Page builder drag-and-drop dengan 20+ komponen, layout per perangkat, riwayat versi, impor website, publikasi domain brand, dan pengujian end-to-end Playwright.",
          image: "/images/projects/unicorn-cms.webp",
          demoUrl: "/demos/unicorn-cms",
          stack: ["Next.js", "Hono", "PostgreSQL", "Drizzle", "Tiptap", "Playwright"],
          featured: true,
          label: "PT Unicorn",
        },
        {
          id: "portfolio-ai",
          title: "Portfolio dengan Asisten AI",
          description:
            "Asisten AI dua bahasa berbasis resume dengan semantic indexing (waktu balas turun dari ~49 detik ke ~2 detik). Optimasi rendering menaikkan PageSpeed mobile dari 90 ke 98 (LCP 508 ms).",
          image: "/images/projects/portfolio-ai.webp",
          liveUrl: "https://rizky-portfolio.pages.dev",
          githubUrl: "https://github.com/rizky-rahmad/portfolio-v2",
          stack: ["Next.js", "Gemini", "Cloudflare", "GitHub Actions"],
          featured: true,
        },
        {
          id: "applymate",
          title: "ApplyMate AI",
          description:
            "Membandingkan CV dengan lowongan kerja untuk memetakan kecocokan skill, gap yang perlu dilengkapi, dan draf cover letter yang relevan.",
          image: "/images/projects/applymate.webp",
          liveUrl: "https://apply-mate-ai-nine.vercel.app",
          githubUrl: "https://github.com/rizky-rahmad/ApplyMateAi",
          stack: ["Next.js", "TypeScript", "Gemini", "Tailwind CSS"],
          featured: false,
        },
        {
          id: "barakah-qurban",
          title: "Barakah Qurban",
          description:
            "Landing page responsif untuk penyedia hewan kurban dengan katalog yang rapi di layar mobile dan animasi scroll yang ringan.",
          image: "/images/projects/barakah-qurban.jpg",
          liveUrl: "https://barakah-qurban.vercel.app",
          githubUrl: "https://github.com/rizky-rahmad/barakah-qurban",
          stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Radix UI"],
          featured: false,
        },
        {
          id: "sikemas",
          title: "SIKEMAS: Sistem Manajemen Pengaduan",
          description:
            "Membangun SIKEMAS (sikemasbpsdm.web.id) untuk BPSDM Aceh dengan pelacakan tiket pengaduan, role-based access, audit log, dan dashboard analitik.",
          image: "/images/projects/sikemas.webp",
          liveUrl: "https://sikemasbpsdm.web.id",
          stack: [
            "React (Vite)",
            "Bootstrap 5",
            "Node.js",
            "Express",
            "PostgreSQL",
            "JWT",
            "Google OAuth 2.0",
          ],
          featured: false,
        },
        {
          id: "attendance",
          title: "Platform Absensi Online",
          description:
            "Membangun sistem absensi pegawai untuk BPSDM Aceh dengan role-based access, batas satu kali check-in per hari, serta rekap laporan harian dan bulanan.",
          image: "/images/projects/attendance.webp",
          stack: ["React (Vite)", "Bootstrap 5", "Node.js", "Express", "PostgreSQL", "JWT"],
          featured: false,
        },
      ],
    },
    contact: {
      heading: "Mari Bekerja Sama",
      subheading: "Sedang mencari Full Stack atau Forward Deployed Engineer, atau mau diskusi proyek? Hubungi saya langsung.",
      infoTitle: "Kontak Langsung",
      infoIntro:
        "Saya terbuka untuk posisi full-time maupun tim remote internasional. Email dan WhatsApp adalah cara tercepat untuk menghubungi saya.",
      locationLabel: "Lokasi",
      directTitle: "Wawancara & Diskusi Posisi",
      directBody: "Kirim pesan lewat email atau WhatsApp. Saya membalas langsung untuk jadwal wawancara maupun diskusi teknis.",
      formTitle: "Kirim Pesan",
      submittedTitle: "Membuka WhatsApp",
      submittedBody: "Pesan sudah terisi otomatis. Tinggal tekan kirim di WhatsApp.",
      fields: {
        name: "Nama",
        namePlaceholder: "Nama Anda",
        email: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        subject: "Subjek",
        subjectPlaceholder: "Diskusi posisi atau proyek",
        message: "Pesan",
        messagePlaceholder: "Ceritakan singkat soal posisi, tim, atau proyeknya…",
      },
      submitting: "Membuka WhatsApp…",
      submitCta: "Kirim via WhatsApp",
      waTemplate: {
        header: "*Pesan Baru dari Portfolio*",
        name: "Nama",
        email: "Email",
        subject: "Subjek",
        message: "Pesan",
      },
    },
    footer: {
      tagline: "Full Stack, Software & Forward Deployed Engineer yang membangun aplikasi web, mobile, dan AI untuk operasional bisnis.",
      quickLinksTitle: "Navigasi",
      contactTitle: "Kontak",
      builtPrefix: (year) => `© 2024–${year} Rahmad Rizki. Dibuat dengan`,
      builtSuffix: "menggunakan Next.js & Tailwind CSS.",
      backToTop: "Ke Atas",
    },
    chatbot: {
      title: "Tanya Rizky AI",
      subtitle: "Jawaban diambil dari data pengalaman asli Rahmad.",
      greeting:
        "Halo, saya asisten AI Rahmad Rizki. Silakan tanya soal proyek, tech stack, atau pengalaman kerjanya.",
      starterPrompts: [
        "Sistem AI apa saja yang sudah Rahmad bangun?",
        "Ringkas kontribusinya di PT Unicorn",
        "Apakah terbuka untuk kerja remote?",
      ],
      thinking: "Menyiapkan jawaban…",
      placeholder: "Tanya soal pengalaman Rahmad…",
      sendAria: "Kirim pesan",
      clearAria: "Hapus riwayat chat",
      closeAria: "Tutup chat",
      openAria: "Buka chat",
      fabLabel: "Tanya AI",
      fallbackError: "Maaf, ada kendala di sisi server. Coba kirim ulang sebentar lagi.",
      networkError: "Belum bisa terhubung ke layanan AI sekarang. Silakan coba lagi sebentar lagi.",
    },
    demos: {
      backToPortfolio: "Kembali ke portfolio",
      pageHeading: "Demo interaktif",
      pageSubheading: "Coba prototipe langsung di browser dengan data fiktif, tanpa perlu buat akun.",
      prototypesHeading: "Prototipe interaktif",
      liveSitesHeading: "Situs live",
      openDemo: "Buka demo",
      visitLiveSite: "Kunjungi situs",
      allDemos: "Semua demo",
      localMock: "Mock lokal",
      footerPortfolio: "Portfolio",
      footerDemos: "Demo",
      footerTop: "Atas",
      backToTopAria: "Kembali ke atas",
      sectionsAria: (title) => `Bagian ${title}`,
      nerveSystems: {
        indexDescription: "Service map interaktif, panel problems melayang, dan pelacak kredit vendor AI.",
        shellDescription: "Mock portal monitoring single-binary dengan service map interaktif, panel problems, dan kredit vendor.",
        tries: ["Service map", "Panel problems", "Kredit vendor"],
        tabs: {
          map: "Service Map",
          credits: "Credits",
        },
      },
      channelflow: {
        description: "Inbox AI omnichannel, alur booking, board staf mobile, dan voice agent live.",
        tries: ["AI inbox", "Booking", "Mobile board", "Voice"],
        tabs: {
          inbox: "AI Inbox",
          booking: "Booking",
          mobile: "Mobile board",
          voice: "Voice",
        },
      },
      peopleos: {
        indexDescription: "Dashboard HR, approval cuti dua tahap, absensi GPS, dan papan rekrutmen.",
        shellDescription: "Ringkasan HR, approval cuti dua tahap, absensi shift, dan pipeline kandidat.",
        tries: ["Approval cuti", "Absensi", "Rekrutmen"],
      },
      unicornCms: {
        indexDescription: "Page builder visual dengan layout per perangkat, drag reorder, dan riwayat versi.",
        shellDescription: "Page builder visual dengan drag reorder, edit langsung, dan layout per perangkat.",
        tries: ["Tambah blok", "Preview perangkat", "Undo/Redo"],
      },
      liveSites: {
        applymate: "Membandingkan CV dengan lowongan kerja dan menyusun draf cover letter.",
        barakahQurban: "Landing page responsif untuk penyedia hewan kurban.",
        sikemas: "Platform manajemen pengaduan dengan pelacakan tiket, RBAC, dan analitik.",
      },
    },
  },
}
