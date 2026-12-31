export interface ProjectItem {
  title: string;
  clientOrDomain: string;
  roleBadge: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  bullets: string[];
}

export const PROFILE = {
  name: "Shrikant Adsule",
  headline: "Lead Full-Stack Engineer | React • NestJS • TypeScript • NextJS • NodeJS",
  location: "Maharashtra, Pune",
  email: "shrikantadsule.sa@gmail.com",
  phone: "+919890841307",
  photoPath: "/images/photo.png",
  objective:
    "To deliver ethical, intuitive, and reliable solutions by protecting client confidentiality, maintaining professional assurance and trust, continuously reskilling, and creating meaningful value for remote and online engagements.",
  summary:
    "Lead Full-Stack Engineer with 11+ years of experience designing, developing, and delivering enterprise-grade web applications. Strong expertise in ReactJS, TypeScript, JavaScript, VueJS, NextJS, NodeJS, NestJS, REST APIs, GraphQL, state management, responsive UI development, and cloud-based deployment workflows. Experienced in leading teams, reviewing code, coordinating with clients, translating business requirements into technical solutions, and debugging issues across frontend, backend, authentication, API, and deployment layers.",
  skillGroups: [
    {
      category: "Frontend",
      items: ["ReactJS", "NextJS", "VueJS", "TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS"],
    },
    {
      category: "UI Libraries",
      items: ["MUI", "Tailwind CSS", "Bootstrap", "MAUI Design System"],
    },
    {
      category: "State Management",
      items: ["Redux", "MobX", "TanStack Query", "Micro Frontends"],
    },
    {
      category: "Backend",
      items: ["NodeJS", "ExpressJS", "NestJS", "REST API Integration"],
    },
    {
      category: "API / Data",
      items: ["Axios", "GraphQL", "PostgreSQL", "MongoDB", "NoSQL", "Couchbase"],
    },
    {
      category: "Cloud / DevOps",
      items: ["AWS EC2", "S3", "Lambda", "Docker", "CI/CD", "Azure AD", "Cloudflare"],
    },
    {
      category: "Tools & Practices",
      items: ["Git", "JIRA", "Testing", "Debugging", "Google Analytics", "Lighthouse", "Redis Cache", "Agile/Scrum", "Code Review"],
    },
  ],
  experience: [
    {
      title: "Digital Interaction Professional - Consultant",
      company: "Enterprise Client Engagements",
      period: "Recent / Current",
      bullets: [
        "Delivered scalable frontend and fullstack features for enterprise web applications using ReactJS, TypeScript, JavaScript, NodeJS, and modern UI frameworks.",
        "Led development activities including requirement analysis, story breakdown, technical implementation, code review, release coordination, and deployment support.",
        "Built reusable UI components, integrated authenticated APIs, improved frontend maintainability, and supported production and non-production issue resolution.",
        "Collaborated with clients, product owners, backend teams, QA, and DevOps teams to deliver reliable and user-focused business applications.",
      ],
    },
    {
      title: "MEAN Developer",
      company: "Firstcry",
      period: "Previous Experience",
      bullets: [
        "Built and maintained end-to-end web application modules using MongoDB, Express.js, Angular, and Node.js for high-traffic commerce workflows.",
        "Led the team with full ownership of delivery, mentored and upskilled junior developers, and delivered projects on schedule.",
        "Designed RESTful APIs, schemas, and reusable UI components, resolved production issues, and collaborated with product and QA teams.",
      ],
    },
    {
      title: "Jr. Full-stack Developer",
      company: "Anamoly Solutions Pvt Ltd",
      period: "Earlier Experience",
      bullets: [
        "Developed end-to-end web features across frontend and backend modules using JavaScript, Node.js, REST APIs, and database queries.",
        "Built responsive UI components, integrated authenticated endpoints, and collaborated with senior engineers and QA on sprint deliverables.",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      title: "Customer Insights Hub - Lufthansa Group",
      clientOrDomain: "Aviation & Enterprise Analytics",
      roleBadge: "Frontend / Fullstack",
      summary:
        "Enterprise portal giving Lufthansa Group employees a single view of customer insights, survey analytics, market research, reports, and market trends.",
      highlights: [
        "Developed and supported frontend and fullstack features across React, TypeScript, TanStack Query, reusable components, authenticated API flows, and backend integration points.",
        "Worked with API client layers, custom hooks, server-state management, route-level pages, SCSS styling, and MAUI web components.",
        "Analyzed backend routes, NestJS controllers, services, Azure AD JWT guard behavior, CORS configuration, and environment-specific deployment behavior.",
        "Diagnosed a nonprod-only favorites API 403 issue by tracing browser requests through frontend API client, backend route handling, auth expectations, CORS, and Cloudflare gateway responses.",
      ],
      tech: [
        "ReactJS",
        "TypeScript",
        "TanStack Query",
        "React Router",
        "SCSS",
        "MAUI Design System",
        "NestJS",
        "NodeJS",
        "PostgreSQL",
        "Azure AD MSAL/JWT",
        "Docker",
        "CI/CD",
        "Cloudflare/DCP",
      ],
    },
    {
      title: "Sustainability Atlas Chat Bot",
      clientOrDomain: "AI-enabled Enterprise Application",
      roleBadge: "Frontend & Delivery Lead",
      summary:
        "AI-first solution leveraging Infosys Topaz and generative AI capabilities to provide business leaders with sustainability insights for informed decision making.",
      highlights: [
        "Led frontend implementation activities and collaborated with stakeholders to translate client requirements into actionable user stories and technical tasks.",
        "Reviewed code, guided team members, supported deployment processes, and helped maintain delivery quality across sprint cycles.",
        "Built and maintained React-based UI modules using TypeScript, Redux, MUI, HTML, CSS, and AWS CI/CD workflows.",
      ],
      tech: ["ReactJS", "Redux", "MUI", "TypeScript", "HTML", "CSS", "Git", "JIRA", "AWS CI/CD"],
    },
    {
      title: "Infield Assessment",
      clientOrDomain: "Cloud-based Assessment Platform",
      roleBadge: "Frontend & Team Coordination",
      summary:
        "Custom cloud solution used to measure and assess workforce knowledge, field skills, competencies, standards, and compliance with client and legislative requirements.",
      highlights: [
        "Delivered responsive frontend features and reusable UI functionality for assessment workflows using ReactJS, Redux, MUI, JavaScript, HTML, and CSS.",
        "Led story assignment, code review, implementation tracking, deployment support, and technical communication with team and client stakeholders.",
        "Supported application quality through debugging, review feedback, and coordination across development and release activities.",
      ],
      tech: ["ReactJS", "Redux", "MUI", "JavaScript", "HTML", "CSS", "Git", "JIRA", "AWS CI/CD"],
    },
    {
      title: "Flydubai Aviation",
      clientOrDomain: "High-performance Web Application",
      roleBadge: "Full-Stack / Frontend Integration",
      summary:
        "High-performance web application for Flydubai using a modern frontend stack and a .NET Core Experience API for scalable data integration.",
      highlights: [
        "Developed responsive and intuitive user interfaces using ReactJS, Tailwind CSS, JavaScript, and MobX.",
        "Integrated frontend modules with backend APIs and supported scalable application behavior for aviation business workflows.",
        "Led user story completion, code review, team coordination, deployment support, and technical explanation of implementation approaches.",
      ],
      tech: ["ReactJS", "MobX", "Tailwind CSS", "JavaScript", "Git", "JIRA", "AWS CI/CD"],
    },
  ] as ProjectItem[],
  strengths: [
    "Requirement analysis and user story breakdown.",
    "Production and non-production issue debugging.",
    "Frontend architecture and reusable component design.",
    "Client communication and cross-team coordination.",
    "Code review, mentoring, and implementation guidance.",
    "Deployment support and CI/CD collaboration.",
  ],
  hobbies: [
    {
      title: "Meditation",
      description: "Practicing mindfulness and maintaining inner balance.",
    },
    {
      title: "Cycling",
      description: "Exploring roads and trails while staying active.",
    },
    {
      title: "Reading",
      description: "Learning new ideas through books and articles.",
    },
    {
      title: "Farming",
      description: "Growing plants and staying connected with nature.",
    },
  ],
  education: [
    { credential: "Master of Computer Applications", year: "2013" },
    { credential: "CDAC", year: "2014" },
  ],
};
