import type { Content } from '#/data/types';

export const es: Content = {
  meta: {
    title: 'José Alberto Gómez García | Ingeniero de Software Full Stack',
    description:
      'Ingeniero de software full stack en España con 3 años creando SaaS edtech con TypeScript, Node.js y React, y llevando IA a producción. Abierto a nuevos retos.',
  },
  person: {
    firstName: 'José Alberto',
    lastName: 'Gómez García',
    role: 'Ingeniero de Software · Desarrollador Full Stack',
    location: 'Jódar, España',
    tagline: 'Construyo software robusto por dentro y fácil de usar por fuera.',
    bio: 'Desarrollador full stack con 3 años lanzando productos SaaS para clientes edtech del Reino Unido, el más reciente una plataforma con IA para colegios. Donde más disfruto es en el backend, diseñando los modelos de datos, APIs y sistemas escalables y fiables de los que depende todo lo demás, y soy igual de exigente con cómo se ve y se siente un producto.',
    cvUrl: '/cv/Jose-Alberto-Gomez-Garcia-CV-ES.pdf',
  },
  skills: [
    {
      id: 'languages',
      name: 'Lenguajes',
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
      name: 'Datos',
      items: ['postgresql', 'drizzle', 'doctrine', 'mysql', 'etl', 'pandas', 'scikitLearn'],
    },
    {
      id: 'ai',
      name: 'Ingeniería de IA',
      items: ['llms', 'promptEngineering', 'awsBedrock', 'openRouter'],
    },
    {
      id: 'quality',
      name: 'Calidad y DevOps',
      items: ['testing', 'vitest', 'playwright', 'sentry', 'docker', 'githubActions', 'aws', 'rbac'],
    },
    {
      id: 'practices',
      name: 'Prácticas',
      items: ['systemDesign', 'cleanArchitecture', 'codeReview', 'agile'],
    },
  ],
  experience: {
    company: 'Aircury',
    logo: '/aircury-logo.svg',
    location: 'Remoto, España',
    period: 'Sept. 2023 — Actualidad',
    summary:
      'Desarrollo full stack de productos SaaS edtech para clientes del Reino Unido: gestión SEND, corrección de exámenes con IA, migraciones e integración de datos. Trato directo con el cliente y dirección técnica de las funcionalidades con LLMs, con foco en datos, fiabilidad, seguridad y privacidad. TypeScript y Node.js desde 2025; antes, PHP y Symfony.',
    roles: [
      { title: 'Desarrollador Full Stack (TypeScript / Node.js)', period: '2025 — Actualidad' },
      { title: 'Desarrollador Full Stack (PHP / Symfony)', period: 'Sept. 2023 — 2025' },
    ],
    projects: [
      {
        name: 'Graduated Provision',
        domain: 'Edtech · Gestión SEND para colegios del Reino Unido',
        period: 'Abr. 2026 — Actualidad',
        role: 'Desarrollador principal',
        description:
          'Plataforma SaaS para colegios del Reino Unido que gestiona el apoyo, los informes y el análisis de alumnos con necesidades educativas especiales (SEND), con datos especialmente sensibles.',
        highlights: [
          'Lideré el diseño técnico y el desarrollo de la plataforma, con una amplia cobertura de pruebas automatizadas.',
          'Integré LLMs mediante AWS Bedrock para sugerir datos y acciones de apoyo SEND y generar informes y análisis, protegiendo los datos con RBAC, registro de auditoría y medidas para conservar el anonimato y la privacidad de los estudiantes.',
        ],
        tech: ['typescript', 'nodejs', 'hono', 'react', 'tanstack', 'reactQuery', 'vite', 'astro', 'drizzle', 'postgresql', 'awsBedrock', 'sentry'],
      },
      {
        name: 'Migración de CMS',
        domain: 'Edtech · De Umbraco a Drupal',
        period: 'Nov. 2025 — Mar. 2026',
        role: 'Desarrollador Full Stack',
        description: 'Migración y unificación de varias webs de un cliente del sector educativo de Umbraco a Drupal, usando Aircury Connector.',
        highlights: [
          'Diseñé un sistema integral para migrar y unificar varias webs de Umbraco a Drupal.',
          'Apliqué ingeniería inversa al contenido original y desarrollé procesos ETL de extracción, transformación y limpieza en Python (pandas, scikit-learn).',
        ],
        tech: ['python', 'pandas', 'scikitLearn', 'php', 'symfony', 'etl', 'postgresql', 'mysql', 'umbraco', 'drupal'],
      },
      {
        name: 'Aircury Connector',
        domain: 'Integración de datos · Plataforma ETL',
        period: 'Abr. 2025 — Oct. 2025',
        role: 'Desarrollador Full Stack',
        description: 'Plataforma ETL y de integración para mover y transformar datos entre sistemas.',
        highlights: [
          'Reduje en torno a un 50% el tiempo de desarrollo de nuevas integraciones con una abstracción basada en configuración para el origen de datos.',
          'Multipliqué hasta 8× el rendimiento del procesamiento, con escalado casi lineal, paralelizando el pipeline de datos.',
          'Añadí extracción de información con IA y nuevas fuentes de datos, y contribuí a una interfaz de gestión en Next.js.',
        ],
        tech: ['php', 'symfony', 'etl', 'postgresql', 'mysql', 'llms', 'nextjs'],
      },
      {
        name: 'Powermark',
        domain: 'Edtech · Corrección de exámenes con IA',
        period: 'Ene. 2025 — Mar. 2025',
        role: 'Desarrollador Backend e IA',
        description: 'Corrección de exámenes con IA usada por más de 400 colegios del Reino Unido.',
        highlights: [
          'Desarrollé el backend del producto inicial, corrigiendo exámenes con LLMs vía OpenRouter y refinando los prompts para mejorar la precisión, lo que redujo la revisión manual y contuvo los costes.',
          'Diseñé una arquitectura tolerante a fallos con APIs síncronas y procesamiento asíncrono por lotes con callbacks, con una disponibilidad superior al 99,9%.',
        ],
        tech: ['php', 'symfony', 'postgresql', 'openRouter', 'promptEngineering'],
      },
      {
        name: 'Proyecto confidencial',
        domain: 'Criptomonedas · MVP',
        period: 'Sept. 2024 — Ene. 2025',
        role: 'Desarrollador Full Stack',
        description: 'MVP de una plataforma de criptomonedas para un cliente bajo confidencialidad.',
        highlights: [
          'Desarrollé el backend en Python (FastAPI), con gestión de monederos, integración con redes blockchain y operaciones criptográficas.',
          'Desarrollé el frontend en Next.js.',
        ],
        tech: ['python', 'fastapi', 'postgresql', 'nextjs', 'reactQuery'],
      },
      {
        name: 'The Careers & Enterprise Company',
        domain: 'Edtech · Colegios de todo el Reino Unido',
        period: 'Sept. 2023 — Ago. 2024',
        role: 'Desarrollador Full Stack',
        description: 'Suite de software usada por centenares de usuarios y colegios del Reino Unido para gestionar una red nacional de asesores de empresa.',
        highlights: [
          'Desarrollé funcionalidades full stack, definiéndolas directamente con el cliente.',
          'Implementé automatización y personalización de emails, y un módulo de analítica con visualizaciones interactivas.',
          'Realicé migraciones de datos complejas.',
        ],
        tech: ['php', 'symfony', 'postgresql', 'javascript', 'webpack', 'reactQuery', 'sentry'],
      },
    ],
  },
  education: {
    intro: 'Máster y grado en Ingeniería Informática por la Universidad de Granada, con el mejor expediente de mi promoción del máster.',
    degrees: [
      {
        level: 'Máster',
        title: 'Máster en Ingeniería Informática',
        school: 'Universidad de Granada',
        period: '2022 — 2024',
        facts: [
          { label: 'Trabajo fin de máster', value: 'Deconvolución ciega de color en imágenes histológicas con deep learning (Deep Image Prior)', url: 'https://github.com/modejota/BCD-Net-Deep-Image-Prior' },
          { label: 'Nota media', value: '9,16/10', compact: true },
        ],
        honours: {
          count: 2,
          subjects: [
            'Entornos Virtuales',
            'Cloud Computing: Fundamentos e Infraestructuras',
          ],
          note: 'Y otras 3 asignaturas con un 10',
        },
      },
      {
        level: 'Grado',
        title: 'Grado en Ingeniería Informática',
        school: 'Universidad de Granada · Tecnologías de la Información',
        period: '2018 — 2022',
        facts: [
          { label: 'Trabajo fin de grado', value: 'Segmentación de nadadores en piscinas con sistemas de captación de imágenes y vídeo', url: 'https://github.com/modejota/swimit' },
          { label: 'Nota media', value: '8,61/10', compact: true },
        ],
        honours: {
          count: 14,
          subjects: [
            'Estadística',
            'Tecnología y Organización de Computadores',
            'Arquitectura de Computadores',
            'Estructuras de Computadores',
            'Sistemas Operativos',
            'Informática Gráfica',
            'Ingeniería de Servidores',
            'Servidores Web de Altas Prestaciones',
            'Transmisión de Datos y Redes de Computadores',
            'Desarrollo de Aplicaciones para Internet',
            'Infraestructura Virtual',
            'Compresión y Recuperación de Información Multimedia',
            'Redes Multiservicio',
            'Tratamiento de Imágenes Digitales',
          ],
        },
      },
    ],
    award: {
      title: 'Premio al Mejor Expediente Académico de la promoción',
      detail: 'Máster en Ingeniería Informática · Universidad de Granada',
      year: '2023–24',
      url: 'https://lnkd.in/p/e-udZw-p',
    },
    certifications: [
      { name: 'Inglés B2 — Cambridge First Certificate', issuer: 'Cambridge University', year: '2015', icon: 'english' },
    ],
    languages: [
      { name: 'Español', level: 'Nativo', cefr: 6, note: 'Lengua materna' },
      { name: 'Inglés', level: 'B2', cefr: 4, note: 'Certificado · uso diario con clientes del Reino Unido' },
    ],
  },
  ai: {
    statement:
      'La IA forma parte de mi trabajo diario y es una funcionalidad central de los productos que construyo. Me hace más rápido, pero nunca sustituye a mi criterio.',
    steps: [
      { title: 'Refinar', text: 'Convertir requisitos difusos en especificaciones claras y casos límite antes de escribir código.' },
      { title: 'Construir', text: 'Implementar con agentes de código bajo restricciones estrictas, iterando rápido sin sacrificar la arquitectura ni la calidad del código.' },
      { title: 'Verificar', text: 'La IA propone; yo decido. Cada cambio se revisa, se entiende y se cubre con tests automatizados antes de publicarse.' },
      { title: 'Diseñar para el fallo', text: 'Timeouts, reintentos y alternativas para que las funcionalidades de IA se degraden con elegancia si el modelo falla o va lento, sin romper el producto.' },
      { title: 'Llevar IA a producción', text: 'Funcionalidades con LLMs en producción mediante AWS Bedrock y OpenRouter, con privacidad desde el diseño: medidas de anonimato y cada acción trazable.' },
      { title: 'Medir y ajustar', text: 'Evaluar la precisión y el coste de las funcionalidades de IA con datos reales, y refinar prompts y modelos para reducir la revisión manual.' },
    ],
    tools: ['claudeCode', 'codex', 'cursor', 'zed', 'awsBedrock', 'openRouter'],
  },
  projects: [],
  openSource: [
    {
      repo: 'create-better-t-stack',
      title: 'Contribución al CLI de scaffolding full stack en TypeScript (PR #191)',
      status: 'Merged',
      url: 'https://github.com/AmanVarshney01/create-better-t-stack/pull/191',
    },
  ],
  recommendations: [],
};
