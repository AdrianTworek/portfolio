interface HeroData {
  typewriterWords: string[];
  subtitle: string;
}

export const heroData: HeroData = {
  typewriterWords: [
    "Insightful Software Engineer",
    "Full-Stack Developer",
    "Building the Future",
  ],
  subtitle:
    "I love building modern, scalable, and user-focused applications. This portfolio showcases my journey, projects, and experiences as a developer.",
};

interface ExperienceEntry {
  id: string;
  descriptions: string[];
  responsibilities: string[];
  technologies: string[];
}

interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  entries: ExperienceEntry[];
  type: "full-time" | "part-time" | "freelance" | "internship";
}

export const experienceData: ExperienceItem[] = [
  {
    id: "5",
    title: "Senior Software Engineer",
    company: "EPAM Systems",
    period: "JUN 2026 - PRESENT",
    entries: [],
    type: 'full-time'
  },
  {
    id: "4",
    title: "Backend / DevOps Engineer",
    company: "Apptimia",
    period: "JUL 2025 - MAY 2026",
    entries: [
      {
        id: "4-1",
        descriptions: [
          `Geospatial asset management platform designed to help organizations track and visualize assets on interactive maps, enabling smarter and location-aware decision making.`,
        ],
        responsibilities: [
          `Designed and implemented a robust Django REST Framework API with a clean architecture in mind.`,
          `Integrated PostGIS for spatial data storage and retrieval.`,
          `Utilized polymorphic relationships to support different asset types.`,
          `Implemented comprehensive tree structure holding several data types.`,
          `Integrated real-time workflows (tree events, chat messages, activity feed tracking).`,
          `Built background processing with Celery and Redis for async workflows (e.g. AI image classification).`,
          `Implemented a scalable tagging system for asset management - partially AI-driven.`,
          `Integrated Google Maps API and MapLibre to provide accurate geocoding and interactive map visualization.`,
          `Developed a comprehensive testing suite with factories for services and views to ensure the reliability and quality of the codebase (>98% coverage).`,
          `Prepared Docker-first, production-ready development workflow for seamless deployment to AWS services.`,
          `Managed infrastructure configuration using Terraform modules and multiple environments (testing, staging, production, customer-related).`,
          `Automated CI/CD pipelines with GitHub Actions for automated testing and deployment.`,
          `Collaborated on frontend development, integrating new features with backend APIs while ensuring code quality and performance, including making architectural decisions.`,
        ],
        technologies: [
          "Python",
          "UV",
          "Django",
          "Django REST Framework",
          "PostGIS",
          "Celery",
          "Redis",
          "Django Channels",
          "CLIP/transformers",
          "pytest",
          "factory_boy",
          "Docker",
          "Caddy",
          "Terraform",
          "AWS",
          "GitHub Actions",
          "TypeScript",
          "React",
          "CSS Modules",
          "Mantine",
          "TanStack Query",
          "MapLibre",
          "Playwright",
        ],
      },
    ],
    type: "full-time",
  },
  {
    id: "3",
    title: "Full-Stack / Python Developer",
    company: "Apptimia",
    period: "NOV 2024 - JUN 2025",
    entries: [
      {
        id: "3-2",
        descriptions: [`Quadruped Robot Dog`],
        responsibilities: [
          `Worked on the development of a threat detection system for a quadruped robot dog.`,
          `Implemented 3D room mapping with point cloud processing and depth cameras.`,
          `Developed a multi-threaded architecture for efficient data processing and real-time updates.`,
          `Integrated AI models for object detection and tracking, enabling the robot to recognize and respond to threats in its environment.`,
          `Established development workflow and networking infrastructure on Raspberry Pi for seamless deployment and maintenance.`,
        ],
        technologies: [
          "Python",
          "UV",
          "FastAPI",
          "WebRTC",
          "Linux",
          "Raspberry Pi",
          "AI",
          "YOLO",
          "OpenAI",
          "ultralytics",
          "DepthAI",
          "Go2 Unitree",
        ],
      },
      {
        id: "3-1",
        descriptions: [
          `AI-Powered Collaborative Memo Editor for Financial Analysts.`,
        ],
        responsibilities: [
          `Designed and implemented a modular, section-based rich text editor using React and Tiptap with support for AI-assisted editing.`,
          `Developed custom Tiptap extensions and NodeViews to enable collapsible sections, inline comments, suggestions and dynamic role-based interactions.`,
          `Integrated real-time collaboration via Hocuspocus server, Yjs, Socket.IO and WebSocket protocol to support multi-user editing and awareness features.`,
          `Engineered a flexible architecture that supports embedding the editor as a reusable and pluggable component across multiple projects.`,
          `Implemented end-to-end testing scenarios using Playwright to verify editor behavior, formatting tools, and cross-browser compatibility.`,
          `Designed a data contract between Backend APIs and the editor component that was receiving callbacks.`,
          `Worked closely with designers and product owners to deliver an accessible and intuitive user experience for both technical and non-technical users.`,
        ],
        technologies: [
          "JavaScript",
          "React",
          "Tiptap",
          "Hocuspocus",
          "Yjs",
          "SCSS",
          "Playwright",
          "Node.js",
          "Express",
          "Socket.IO",
          "Vite",
          "Git",
          "GitLab",
        ],
      },
    ],
    type: "full-time",
  },
  {
    id: "2",
    title: "React Developer",
    company: "Apptimia",
    period: "JAN 2023 - OCT 2024",
    entries: [
      {
        id: "2-1",
        descriptions: [
          `Decarbonization-driven and innovative web application that empowers customers to create personalized and sustainable roadmap for a greener future.`,
        ],
        responsibilities: [
          `Set up and optimized Nx monorepo architecture, establishing clear module boundaries to enhance scalability, maintainability, and separation of concerns.`,
          `Contributed to the development of software from the ground up, participating in the entire lifecycle from initial concept to final implementation, ensuring the solution was both innovative and sustainable`,
          `Translated Figma wireframes into responsive, pixel-perfect user interfaces, ensuring a seamless user experience across multiple devices.`,
          `Collaborated closely with the backend team to integrate GraphQL APIs, focusing on efficient data fetching and state management`,
          `Actively monitored backend development to identify potential issues early, ensuring a smoother integration process once the UI components were developed and ready.`,
          `Orchestrated application-wide state, ensuring consistent server data synchronization and efficient data flow across application.`,
          `Implemented intricate form validations, ensuring robust data input and user-friendly interactions.`,
          `Led and executed code migrations and updates to ensure the project maintained modern standards and leveraged the latest technology advancements.`,
          `Created and documented reusable UI components within the monorepo, streamlining development across multiple applications by extracting shared business logic into separate packages.`,
          `Wrote comprehensive tests to ensure the reliability and quality of the codebase and conducted code reviews.`,
        ],
        technologies: [
          "TypeScript",
          "React",
          "TanStack Query",
          "React Hook Form + Yup",
          "Redux Toolkit",
          "GraphQL",
          "TailwindCSS",
          "Jest",
          "RTL",
          "Cypress",
          "Storybook",
          "Git",
          "Nx",
          "Azure DevOps",
        ],
      },
    ],
    type: "full-time",
  },
  {
    id: "1",
    title: "Junior Frontend Developer",
    company: "Apptimia",
    period: "JUL 2022 - DEC 2022",
    entries: [
      {
        id: "1-1",
        descriptions: [
          `Contributed to a Next.js project that allows selling fresh food anywhere you wish via kiosk.`,
          `Developed a no-code Bubble application aimed at assisting homeowners in planning and managing home renovation projects efficiently.`,
        ],
        responsibilities: [
          `Assisted senior colleagues in the development of a Next.js project, including implementing front-end features and resolving issues.`,
          `Architected a no-code Bubble application.`,
          `Integrated various plugins and third-party services to enhance the functionality and user experience of the Bubble application for homeowners.`,
        ],
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "JavaScript",
          "Bubble.io",
          "No-Code platforms",
        ],
      },
    ],
    type: "full-time",
  },
];

interface SkillGroup {
  category: string;
  items: string[];
}

interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

interface FunFactItem {
  icon: string;
  text: string;
}

interface AboutData {
  intro: string;
  paragraphs: string[];
  skills: SkillGroup[];
  values: ValueItem[];
  currentFocus: string;
  funFacts: FunFactItem[];
}

export const aboutData: AboutData = {
  intro:
    "I'm a software engineer based in 🇵🇱 Poland, passionate about crafting elegant solutions to complex problems.",
  paragraphs: [
    "My journey in tech started with curiosity about how things work under the hood. Today, I thrive at the intersection of backend architecture, DevOps, and frontend development — building systems that are not just functional, but delightful to use and maintain.",
    "I believe in clean code, thoughtful design patterns, and the power of automation. Whether it's orchestrating infrastructure, designing APIs, or creating pixel-perfect UIs — I approach every challenge with the same philosophy: understand deeply, then execute precisely.",
    "Deliver. Make end users happy. Enjoy the process.",
  ],
  skills: [
    {
      category: "Languages",
      items: ["TypeScript", "Python", "Go"],
    },
    {
      category: "Frontend",
      items: [
        "React",
        "Angular",
        "Next.js",
        "TailwindCSS",
        "TanStack Query",
        "Redux / Zustand",
        "Jest / Vitest",
        "RTL",
        "Playwright",
      ],
    },
    {
      category: "Backend",
      items: [
        "Django",
        "Django REST Framework",
        "FastAPI",
        "Node.js",
        "Express / NestJS",
        "PostgreSQL",
        "Redis",
      ],
    },
    {
      category: "DevOps",
      items: ["Docker", "CI/CD", "GitHub Actions", "IaC", "AWS"],
    },
  ],
  values: [
    {
      icon: "🎯",
      title: "Precision",
      description:
        "Every line of code has purpose. No shortcuts, no tech debt by choice.",
    },
    {
      icon: "🔄",
      title: "Iteration",
      description:
        "Ship fast, learn faster. Continuous improvement over perfection paralysis.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description:
        "Great software is built by great teams. Clear communication is a superpower. Don't be shy to ask questions and share your knowledge.",
    },
    {
      icon: "📚",
      title: "Learning",
      description:
        "Technology evolves daily. Staying curious is non-negotiable.",
    },
  ],
  currentFocus:
    "Currently exploring DevOps, distributed systems, cloud infrastructure, and the art of building resilient microservices. Always learning, always shipping.",
  funFacts: [
    {
      icon: "✨",
      text: "Big fan of Harry Potter series 🧙‍♂️",
    },
    { icon: "✈️", text: "Travel lover" },
    { icon: "🎮", text: "Gamer since... always? 😅" },
  ],
};

export interface ProjectLink {
  type: "github" | "live";
  url: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  status?: "active" | "archived" | "wip";
  year?: string;
}

export const projectsData: Project[] = [
  {
    id: "atlasnap",
    title: "Atlasnap",
    description: "Travel memory storage and organization SaaS",
    tags: ["N/A"],
    links: [
      { type: "github", url: "https://github.com/AdrianTworek/atlasnap" },
    ],
    featured: true,
    status: "wip",
    year: "2026",
  },
  {
    id: "workIT",
    title: "workIT",
    description:
      "Web application supporting recruitment process in IT companies. Created as an engineering thesis application.",
    longDescription:
      "This repository consists of the source code of created application supporting recruitment process. From the employer's point of view, the application simplifies offer creation with specific job description, candidates aggregation and mechanisms that support choosing potentially the best candidate. As a candidate, you can specify your preferences and expectations for your dream job.",
    image: "/project-screenshots/work-it.png",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "React",
      "Redux Toolkit",
      "RTK Query",
      "MUI",
    ],
    links: [{ type: "github", url: "https://github.com/AdrianTworek/work-it" }],
    featured: true,
    status: "archived",
    year: "2023",
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description:
      "Personal portfolio website showcasing my tech journey, professional experience and projects I've worked on.",
    image: "/project-screenshots/portfolio.png",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "motion"],
    status: "active",
    links: [
      {
        type: "github",
        url: "https://github.com/AdrianTworek/portfolio",
      },
      {
        type: "live",
        url: "https://www.adriantworek.com",
      },
    ],
    year: "2025",
  },
  {
    id: "polling-app",
    title: "Polling App",
    description: "Angular web application for creating and managing polls.",
    image: "/project-screenshots/polling-app.png",
    tags: ["Angular", "signals", "RxJS", "angularfire", "PrimeNG"],
    links: [
      { type: "github", url: "https://github.com/AdrianTworek/polling-app" },
    ],
    featured: false,
    status: "active",
    year: "2024",
  },
  {
    id: "adiSocials",
    title: "adiSocials",
    description:
      "Social Media App created with Next.js, TailwindCSS and Firebase 🤍💙🧡",
    image: "/project-screenshots/adiSocials.png",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Firebase", "react-chartjs"],
    links: [
      { type: "github", url: "https://github.com/AdrianTworek/adi-socials" },
      { type: "live", url: "https://adi-socials.vercel.app" },
    ],
    featured: false,
    status: "active",
    year: "2022",
  },
];
