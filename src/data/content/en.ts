import type { Content } from '#/data/types';

export const en: Content = {
  meta: {
    title: 'José Alberto Gómez García | Full-Stack Software Engineer',
    description:
      'Full-stack software engineer in Spain: 3 years building edtech SaaS with TypeScript, Node.js and React, and shipping LLM features to production. Open to roles.',
  },
  person: {
    firstName: 'José Alberto',
    lastName: 'Gómez García',
    role: 'Software Engineer · Full-Stack Developer',
    location: 'Jódar, Spain',
    tagline: "I build software that's solid underneath and a pleasure to use.",
    bio: "Full-stack developer with 3 years shipping SaaS products for UK edtech clients, most recently an AI-powered platform for schools. I'm happiest in the backend, designing the data models, APIs and scalable, reliable systems everything else depends on, and I'm just as picky about how a product looks and feels.",
    cvUrl: '/cv/Jose-Alberto-Gomez-Garcia-CV-EN.pdf',
  },
  skills: [
    {
      id: 'languages',
      name: 'Languages',
      items: ['typescript', 'javascript', 'php', 'python', 'sql', 'java'],
    },
    {
      id: 'backend',
      name: 'Backend',
      items: ['nodejs', 'hono', 'nestjs', 'symfony', 'fastapi', 'django', 'restApis', 'betterAuth'],
    },
    {
      id: 'frontend',
      name: 'Frontend',
      items: ['react', 'nextjs', 'tanstack', 'reactQuery', 'zustand', 'vite', 'astro', 'tailwind', 'webpack', 'html', 'css'],
    },
    {
      id: 'data',
      name: 'Data',
      items: ['postgresql', 'drizzle', 'doctrine', 'mysql', 'etl', 'pandas', 'scikitLearn'],
    },
    {
      id: 'ai',
      name: 'AI engineering',
      items: ['llms', 'promptEngineering', 'awsBedrock', 'openRouter'],
    },
    {
      id: 'quality',
      name: 'Quality & DevOps',
      items: ['testing', 'vitest', 'playwright', 'sentry', 'docker', 'githubActions', 'aws', 'rbac'],
    },
    {
      id: 'practices',
      name: 'Practices',
      items: ['systemDesign', 'cleanArchitecture', 'codeReview', 'agile'],
    },
  ],
  experience: {
    company: 'Aircury',
    logo: '/aircury-logo.svg',
    location: 'Remote, Spain',
    period: 'Sept 2023 — Present',
    summary:
      'Full-stack development of edtech SaaS products for UK clients: SEND management, AI exam grading, data migration and integration. I work directly with clients and lead the technical delivery of LLM features, with a focus on data, reliability, security and privacy. TypeScript and Node.js since 2025; PHP and Symfony before that.',
    roles: [
      { title: 'Full-Stack Developer (TypeScript / Node.js)', period: '2025 — Present' },
      { title: 'Full-Stack Developer (PHP / Symfony)', period: 'Sept 2023 — 2025' },
    ],
    projects: [
      {
        name: 'Graduated Provision',
        domain: 'Edtech · SEND management for UK schools',
        period: 'Apr 2026 — Present',
        role: 'Main developer',
        description:
          'SaaS platform for UK schools to manage support, reporting and analysis for students with special educational needs (SEND), handling especially sensitive data.',
        highlights: [
          'Led the technical design and development of the platform, with extensive automated test coverage.',
          'Integrated LLMs through AWS Bedrock to suggest data and recommended SEND support actions and to generate reporting and analysis, protecting the data with RBAC, audit logging and measures to preserve student anonymity and privacy.',
        ],
        tech: ['typescript', 'nodejs', 'hono', 'react', 'tanstack', 'reactQuery', 'vite', 'astro', 'drizzle', 'postgresql', 'awsBedrock', 'sentry'],
      },
      {
        name: 'CMS Migration',
        domain: 'Edtech · Umbraco to Drupal',
        period: 'Nov 2025 — Mar 2026',
        role: 'Full-Stack Developer',
        description: "Migration and consolidation of an edtech client's websites from Umbraco to Drupal, using Aircury Connector.",
        highlights: [
          'Designed an end-to-end system to migrate and consolidate several websites from Umbraco to Drupal.',
          'Reverse-engineered the source content and built ETL workflows for extraction, transformation and data cleansing in Python (pandas, scikit-learn).',
        ],
        tech: ['python', 'pandas', 'scikitLearn', 'php', 'symfony', 'etl', 'postgresql', 'mysql', 'umbraco', 'drupal'],
      },
      {
        name: 'Aircury Connector',
        domain: 'Data integration · ETL platform',
        period: 'Apr 2025 — Oct 2025',
        role: 'Full-Stack Developer',
        description: 'ETL and data-integration platform for moving and transforming data between systems.',
        highlights: [
          'Cut development time for new integrations by about 50% with a configuration-driven abstraction for data sourcing.',
          'Increased processing throughput up to 8×, with near-linear scaling, by parallelising the data pipeline.',
          'Added AI-based information extraction and new data sources, and contributed to a Next.js management interface.',
        ],
        tech: ['php', 'symfony', 'etl', 'postgresql', 'mysql', 'llms', 'nextjs'],
      },
      {
        name: 'Powermark',
        domain: 'Edtech · AI exam grading',
        period: 'Jan 2025 — Mar 2025',
        role: 'Backend & AI Engineer',
        description: 'AI-powered exam grading used by more than 400 UK schools.',
        highlights: [
          'Built the backend for the initial product, grading exams with LLMs via OpenRouter and refining prompts for accuracy, which reduced manual review and kept operating costs in check.',
          'Designed a fault-tolerant architecture with sync APIs and async batch processing with callbacks, sustaining 99.9%+ uptime.',
        ],
        tech: ['php', 'symfony', 'postgresql', 'openRouter', 'promptEngineering'],
      },
      {
        name: 'Confidential project',
        domain: 'Cryptocurrency · MVP',
        period: 'Sept 2024 — Jan 2025',
        role: 'Full-Stack Developer',
        description: 'Cryptocurrency platform MVP for a client under NDA.',
        highlights: [
          'Built the Python (FastAPI) backend, covering wallet management, blockchain network integration and cryptographic operations.',
          'Built the Next.js frontend.',
        ],
        tech: ['python', 'fastapi', 'postgresql', 'nextjs', 'reactQuery'],
      },
      {
        name: 'The Careers & Enterprise Company',
        domain: 'Edtech · Schools across the UK',
        period: 'Sept 2023 — Aug 2024',
        role: 'Full-Stack Developer',
        description: 'Software suite used by hundreds of users and schools across the UK to manage a national network of enterprise advisers.',
        highlights: [
          'Delivered full-stack features, working directly with the client to define them.',
          'Built email automation and personalisation, and an analytics module with interactive visualisations.',
          'Delivered complex data migrations.',
        ],
        tech: ['php', 'symfony', 'postgresql', 'javascript', 'webpack', 'reactQuery', 'sentry'],
      },
    ],
  },
  education: {
    intro: "Master's and bachelor's degrees in Computer Engineering from the University of Granada, with the best academic record of my master's class.",
    degrees: [
      {
        level: "Master's degree",
        title: "Master's Degree in Computer Engineering",
        school: 'University of Granada',
        period: '2022 — 2024',
        facts: [
          { label: "Master's thesis", value: 'Blind colour deconvolution of histological images with deep learning (Deep Image Prior)', url: 'https://github.com/modejota/BCD-Net-Deep-Image-Prior' },
          { label: 'Grade', value: '9.16/10', compact: true },
        ],
        honours: {
          count: 2,
          subjects: [
            'Virtual Environments',
            'Cloud Computing: Fundamentals and Infrastructure',
          ],
          note: 'Plus 3 more courses graded 10/10',
        },
      },
      {
        level: "Bachelor's degree",
        title: "Bachelor's Degree in Computer Engineering",
        school: 'University of Granada · Information Technology',
        period: '2018 — 2022',
        facts: [
          { label: "Bachelor's thesis", value: 'Swimmer segmentation in swimming pools using image and video capture systems', url: 'https://github.com/modejota/swimit' },
          { label: 'Grade', value: '8.61/10', compact: true },
        ],
        honours: {
          count: 14,
          subjects: [
            'Statistics',
            'Computer Technology and Organisation',
            'Computer Architecture',
            'Computer Structures',
            'Operating Systems',
            'Computer Graphics',
            'Server Engineering',
            'High-Performance Web Servers',
            'Data Transmission and Computer Networks',
            'Web Application Development',
            'Virtual Infrastructure',
            'Multimedia Information Compression and Retrieval',
            'Multiservice Networks',
            'Digital Image Processing',
          ],
        },
      },
    ],
    award: {
      title: 'Best academic record of the class',
      detail: "Master's Degree in Computer Engineering · University of Granada",
      year: '2023–24',
      url: 'https://lnkd.in/p/e-udZw-p',
    },
    certifications: [
      { name: 'English B2 — Cambridge First Certificate', issuer: 'Cambridge University', year: '2015', icon: 'english' },
    ],
    languages: [
      { name: 'Spanish', level: 'Native', cefr: 6, note: 'Mother tongue' },
      { name: 'English', level: 'B2', cefr: 4, note: 'Certified · daily use with UK clients' },
    ],
  },
  ai: {
    statement:
      'AI is part of how I work every day and a core feature of the products I build. It makes me faster; it never replaces my judgment.',
    steps: [
      { title: 'Refine', text: 'Turn fuzzy requirements into clear specs and edge cases before writing code.' },
      { title: 'Build', text: 'Implement with coding agents under strict constraints, iterating fast without compromising the architecture or code quality.' },
      { title: 'Verify', text: 'AI drafts; I decide. Every change is reviewed, understood and covered by automated tests before it ships.' },
      { title: 'Design for failure', text: 'Timeouts, retries and fallbacks so AI features degrade gracefully when a model is slow or unavailable, without breaking the product.' },
      { title: 'Ship AI features', text: 'LLM features in production through AWS Bedrock and OpenRouter, with privacy by design: anonymity safeguards and every action traceable.' },
      { title: 'Measure & refine', text: 'Evaluate the accuracy and cost of AI features on real data, and refine prompts and models to reduce manual review.' },
    ],
    tools: ['claudeCode', 'codex', 'cursor', 'zed', 'awsBedrock', 'openRouter'],
  },
  projects: [],
  openSource: [
    {
      repo: 'create-better-t-stack',
      title: 'Contribution to the TypeScript full-stack scaffolding CLI (PR #191)',
      status: 'Merged',
      url: 'https://github.com/AmanVarshney01/create-better-t-stack/pull/191',
    },
  ],
  recommendations: [],
};
