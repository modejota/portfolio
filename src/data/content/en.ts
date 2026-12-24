import type { Content } from '#/data/types';
import { sharedContent } from '#/data/content/shared';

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
  ...sharedContent('en'),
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
    tools: ['claudeCode', 'codex', 'cursor', 'antigravity', 'zed', 'awsBedrock', 'openRouter'],
  },
  projects: [
    {
      name: 'Portfolio',
      description:
        "You are looking at it. This very project is publicly available on GitHub, so you can fact-check my CV, judge my commit messages and see how it is built. The site and both CVs are generated from the same data, so they can never disagree with each other (unless I break the build).",
      tech: ['typescript', 'astro', 'tailwind', 'githubActions'],
      codeUrl: 'https://github.com/modejota/portfolio',
    },
    {
      name: 'Velox',
      description:
        "A native Rust and GPUI desktop app (and CLI) for local AI image and video upscaling, restoration and RIFE frame interpolation, running ONNX models on the GPU through a zero-disk FFmpeg hardware pipeline with live before/after comparison. Built to rescue my dad's old photos and videos - some straight off VHS tapes - without uploading family memories to the cloud or paying per pixel. Family tech support, now GPU-accelerated.",
      tech: ['rust', 'gpui', 'onnx', 'cuda', 'directml', 'ffmpeg', 'githubActions'],
      codeUrl: 'https://github.com/modejota/velox',
    },
    {
      name: 'YT Downloader TUI',
      description:
        "A keyboard-driven terminal app to download audio from YouTube videos and playlists, with format and bitrate options, trimming, embedded metadata and a download queue. Yes, there are a thousand of these already, but AI now lets you tailor software to your own needs, so I built my own for me and my dad, who is finally digitising his old music albums. Tech support for the family, now with a TUI.",
      tech: ['typescript', 'bun', 'react', 'githubActions'],
      codeUrl: 'https://github.com/modejota/yt-downloader-tui',
    },
    {
      name: 'Gravitum',
      description:
        "An interactive book on Newton's gravitation and the three-body problem, built as a full-stack technical test. An AI tutor operates the app through typed tools, while code, not the model, grades the quizzes. Scope guard, signed conversations and token budgets keep it safe, and the physics runs in the browser.",
      tech: ['typescript', 'nextjs', 'hono', 'react', 'anthropicSdk', 'redis', 'vitest', 'playwright', 'docker', 'githubActions'],
      liveUrl: 'https://gravitum-web.vercel.app',
      codeUrl: 'https://github.com/modejota/gravitum',
    },
  ],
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
