import type { Content } from '#/data/types';
import { sharedContent } from '#/data/content/shared';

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
  ...sharedContent('es'),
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
    tools: ['claudeCode', 'codex', 'cursor', 'antigravity', 'zed', 'awsBedrock', 'openRouter'],
  },
  projects: [
    {
      name: 'Portfolio',
      description:
        'Lo estás viendo ahora mismo. Este mismo proyecto está disponible públicamente en GitHub, así que puedes comprobar mi CV, juzgar mis mensajes de commit y ver cómo está hecho. La web y los dos CV salen de los mismos datos, así que nunca se contradicen entre sí (salvo que rompa el build).',
      tech: ['typescript', 'astro', 'tailwind', 'githubActions'],
      codeUrl: 'https://github.com/modejota/portfolio',
    },
    {
      name: 'Velox',
      description:
        'Una app de escritorio nativa en Rust y GPUI (y CLI) para reescalar, restaurar e interpolar fotogramas (RIFE) de imágenes y vídeos con IA en local, ejecutando modelos ONNX en GPU sobre un pipeline de FFmpeg sin pasos por disco y con comparativa en vivo de antes y después. Creada para rescatar las viejas fotos y vídeos de mi padre - algunos sacados directamente de cintas VHS - sin subir recuerdos familiares a la nube ni pagar por píxel. Soporte técnico familiar, ahora acelerado por GPU.',
      tech: ['rust', 'gpui', 'onnx', 'cuda', 'directml', 'ffmpeg', 'githubActions'],
      codeUrl: 'https://github.com/modejota/velox',
    },
    {
      name: 'YT Downloader TUI',
      description:
        'Una app de terminal, manejable solo con teclado, para descargar audio de vídeos y listas de YouTube, con opciones de formato y bitrate, recorte, metadatos incrustados y cola de descargas. Sí, ya existen mil como esta, pero la IA permite adaptar el software a tu medida, así que me hice la mía para mí y para mi padre, que por fin está digitalizando sus viejos álbumes de música. Soporte técnico familiar, ahora con TUI.',
      tech: ['typescript', 'bun', 'react', 'githubActions'],
      codeUrl: 'https://github.com/modejota/yt-downloader-tui',
    },
    {
      name: 'Gravitum',
      description:
        'Un libro interactivo sobre la gravitación de Newton y el problema de los tres cuerpos, creado como prueba técnica full stack. Un tutor con IA maneja la app mediante herramientas tipadas, y es el código, no el modelo, quien corrige los cuestionarios. Un filtro de ámbito, conversaciones firmadas y límites de tokens lo protegen, y la física se calcula en el navegador.',
      tech: ['typescript', 'nextjs', 'hono', 'react', 'anthropicSdk', 'redis', 'vitest', 'playwright', 'docker', 'githubActions'],
      liveUrl: 'https://gravitum-web.vercel.app',
      codeUrl: 'https://github.com/modejota/gravitum',
    },
  ],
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
