import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa6';
import {
  LuActivity,
  LuArrowLeftRight,
  LuBinary,
  LuBot,
  LuBoxes,
  LuBrain,
  LuBrainCircuit,
  LuClipboardCheck,
  LuCloud,
  LuCpu,
  LuDatabase,
  LuFileSearch,
  LuFileText,
  LuGitPullRequest,
  LuKanban,
  LuLanguages,
  LuLayers,
  LuMessageSquareCode,
  LuNetwork,
  LuServerCog,
  LuShieldCheck,
  LuTestTube,
  LuWorkflow,
  LuZap,
} from 'react-icons/lu';
import { RiOpenaiFill } from 'react-icons/ri';
import {
  SiAnthropic,
  SiApachekafka,
  SiAstro,
  SiDoctrine,
  SiElectron,
  SiKotlin,
  SiVite,
  SiBetterauth,
  SiBun,
  SiClaude,
  SiCss,
  SiCursor,
  SiGooglegemini,
  SiDjango,
  SiDocker,
  SiDrizzle,
  SiDrupal,
  SiElasticsearch,
  SiExpress,
  SiFastify,
  SiFastapi,
  SiFfmpeg,
  SiGithubactions,
  SiGithubcopilot,
  SiGo,
  SiGrafana,
  SiHono,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiKubernetes,
  SiLangchain,
  SiModelcontextprotocol,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiNvidia,
  SiOnnx,
  SiOpenrouter,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiReact,
  SiRedis,
  SiRust,
  SiScikitlearn,
  SiSentry,
  SiSpringboot,
  SiStripe,
  SiSymfony,
  SiTanstack,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiUmbraco,
  SiVitest,
  SiWebpack,
  SiZedindustries,
} from 'react-icons/si';
import type { Lang } from '#/i18n/config';

type Label = string | Record<Lang, string>;

interface TechDef {
  label: Label;
  icon: IconType;
  color: string;
}

const ACCENT = '#2840E6';

export const TECH = {
  typescript: { label: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  rust: { label: 'Rust', icon: SiRust, color: '#CE422B' },
  go: { label: 'Go', icon: SiGo, color: '#00ADD8' },
  python: { label: 'Python', icon: SiPython, color: '#3776AB' },
  sql: { label: 'SQL', icon: LuDatabase, color: '#336791' },
  java: { label: 'Java', icon: FaJava, color: '#E76F00' },
  kotlin: { label: 'Kotlin', icon: SiKotlin, color: '#7F52FF' },
  javascript: { label: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  php: { label: 'PHP', icon: SiPhp, color: '#777BB4' },

  systemDesign: { label: { en: 'System design', es: 'Diseño de sistemas' }, icon: LuNetwork, color: ACCENT },
  distributedSystems: { label: { en: 'Distributed systems', es: 'Sistemas distribuidos' }, icon: LuServerCog, color: ACCENT },
  eventDriven: { label: { en: 'Event-driven design', es: 'Arquitectura de eventos' }, icon: LuZap, color: ACCENT },
  restGrpc: { label: 'REST · gRPC', icon: LuArrowLeftRight, color: ACCENT },
  ddd: { label: 'Domain-driven design', icon: LuBoxes, color: ACCENT },
  tdd: { label: 'TDD', icon: LuTestTube, color: ACCENT },
  codeReview: { label: 'Code review', icon: LuGitPullRequest, color: ACCENT },
  cleanArchitecture: { label: { en: 'Clean architecture', es: 'Arquitectura limpia' }, icon: LuLayers, color: ACCENT },
  specDrivenDevelopment: { label: { en: 'Spec-driven development', es: 'Desarrollo guiado por especificaciones' }, icon: LuFileText, color: ACCENT },
  agile: { label: 'Agile · Scrum', icon: LuKanban, color: ACCENT },
  restApis: { label: { en: 'REST APIs', es: 'APIs REST' }, icon: LuArrowLeftRight, color: ACCENT },
  etl: { label: { en: 'ETL pipelines', es: 'Pipelines ETL' }, icon: LuWorkflow, color: ACCENT },
  rbac: { label: { en: 'RBAC · audit logging', es: 'RBAC · auditoría' }, icon: LuShieldCheck, color: ACCENT },
  testing: { label: { en: 'Automated testing', es: 'Testing automatizado' }, icon: LuTestTube, color: ACCENT },

  aws: { label: 'AWS', icon: FaAws, color: '#FF9900' },
  kubernetes: { label: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
  terraform: { label: 'Terraform', icon: SiTerraform, color: '#844FBA' },
  docker: { label: 'Docker', icon: SiDocker, color: '#2496ED' },
  cicd: { label: 'CI/CD', icon: LuWorkflow, color: ACCENT },
  githubActions: { label: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
  observability: { label: { en: 'Observability', es: 'Observabilidad' }, icon: LuActivity, color: ACCENT },
  grafana: { label: 'Grafana', icon: SiGrafana, color: '#F46800' },
  prometheus: { label: 'Prometheus', icon: SiPrometheus, color: '#E6522C' },

  postgresql: { label: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  redis: { label: 'Redis', icon: SiRedis, color: '#FF4438' },
  kafka: { label: 'Kafka', icon: SiApachekafka, color: '#231F20' },
  elasticsearch: { label: 'Elasticsearch', icon: SiElasticsearch, color: '#005571' },
  mysql: { label: 'MySQL', icon: SiMysql, color: '#4479A1' },
  mongodb: { label: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  drizzle: { label: 'Drizzle ORM', icon: SiDrizzle, color: '#C5F74F' },
  doctrine: { label: 'Doctrine ORM', icon: SiDoctrine, color: '#FC6A31' },
  pgvector: { label: 'pgvector', icon: SiPostgresql, color: '#4169E1' },

  react: { label: 'React', icon: SiReact, color: '#61DAFB' },
  nextjs: { label: 'Next.js', icon: SiNextdotjs, color: '#000000' },
  tailwind: { label: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  html: { label: 'HTML', icon: SiHtml5, color: '#E34F26' },
  css: { label: 'CSS', icon: SiCss, color: '#663399' },
  vite: { label: 'Vite', icon: SiVite, color: '#646CFF' },
  astro: { label: 'Astro', icon: SiAstro, color: '#BC52EE' },
  electron: { label: 'Electron', icon: SiElectron, color: '#47848F' },
  gpui: { label: 'GPUI', icon: SiZedindustries, color: '#084CCF' },
  onnx: { label: 'ONNX Runtime', icon: SiOnnx, color: '#005CED' },
  cuda: { label: 'CUDA', icon: SiNvidia, color: '#76B900' },
  directml: { label: 'DirectML', icon: LuCpu, color: '#0078D4' },
  ffmpeg: { label: 'FFmpeg', icon: SiFfmpeg, color: '#007808' },
  django: { label: 'Django', icon: SiDjango, color: '#092E20' },
  fastapi: { label: 'FastAPI', icon: SiFastapi, color: '#009688' },
  symfony: { label: 'Symfony', icon: SiSymfony, color: '#000000' },
  nodejs: { label: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  nestjs: { label: 'NestJS', icon: SiNestjs, color: '#E0234E' },
  hono: { label: 'Hono', icon: SiHono, color: '#E36002' },
  express: { label: 'Express', icon: SiExpress, color: '#000000' },
  fastify: { label: 'Fastify', icon: SiFastify, color: '#000000' },
  bun: { label: 'Bun', icon: SiBun, color: '#000000' },
  tanstack: { label: 'TanStack Router', icon: SiTanstack, color: '#FF4154' },
  reactQuery: { label: 'React Query', icon: SiTanstack, color: '#FF4154' },
  zustand: { label: 'Zustand', icon: LuBoxes, color: '#453F39' },
  webpack: { label: 'Webpack', icon: SiWebpack, color: '#8DD6F9' },
  drupal: { label: 'Drupal', icon: SiDrupal, color: '#0678BE' },
  umbraco: { label: 'Umbraco', icon: SiUmbraco, color: '#3544B1' },
  pandas: { label: 'pandas', icon: SiPandas, color: '#150458' },
  scikitLearn: { label: 'scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
  betterAuth: { label: 'Better Auth', icon: SiBetterauth, color: '#000000' },
  vitest: { label: 'Vitest', icon: SiVitest, color: '#6E9F18' },
  playwright: { label: 'Playwright', icon: LuTestTube, color: '#2EAD33' },
  sentry: { label: 'Sentry', icon: SiSentry, color: '#362D59' },
  springBoot: { label: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
  junit: { label: 'JUnit', icon: SiJunit5, color: '#25A162' },
  stripe: { label: 'Stripe', icon: SiStripe, color: '#635BFF' },

  llmApis: { label: 'LLM APIs', icon: LuBrainCircuit, color: ACCENT },
  llms: { label: 'LLMs', icon: LuBrainCircuit, color: ACCENT },
  agents: { label: { en: 'Agents & tool use', es: 'Agentes y tool use' }, icon: LuBot, color: ACCENT },
  rag: { label: 'RAG', icon: LuFileSearch, color: ACCENT },
  evals: { label: 'Evals', icon: LuClipboardCheck, color: ACCENT },
  promptEngineering: { label: 'Prompt engineering', icon: LuMessageSquareCode, color: ACCENT },
  mcp: { label: 'MCP', icon: SiModelcontextprotocol, color: '#000000' },
  claudeCode: { label: 'Claude Code', icon: SiClaude, color: '#D97757' },
  anthropicSdk: { label: 'Anthropic SDK', icon: SiAnthropic, color: '#191919' },
  codex: { label: 'Codex', icon: RiOpenaiFill, color: '#000000' },
  antigravity: { label: 'Antigravity', icon: SiGooglegemini, color: '#3186FF' },
  cursor: { label: 'Cursor', icon: SiCursor, color: '#000000' },
  copilot: { label: 'GitHub Copilot', icon: SiGithubcopilot, color: '#000000' },
  awsBedrock: { label: 'AWS Bedrock', icon: FaAws, color: '#FF9900' },
  openRouter: { label: 'OpenRouter', icon: SiOpenrouter, color: '#6566F1' },
  zed: { label: 'Zed', icon: SiZedindustries, color: '#084CCF' },
  langchain: { label: 'LangChain', icon: SiLangchain, color: '#1C3C3C' },

  machineLearning: { label: 'Machine learning', icon: LuBrain, color: ACCENT },
  cloudComputing: { label: 'Cloud computing', icon: LuCloud, color: ACCENT },
  algorithms: { label: { en: 'Algorithms', es: 'Algoritmia' }, icon: LuBinary, color: ACCENT },
  databases: { label: { en: 'Databases', es: 'Bases de datos' }, icon: LuDatabase, color: ACCENT },
  operatingSystems: { label: { en: 'Operating systems', es: 'Sistemas operativos' }, icon: LuCpu, color: ACCENT },
  english: { label: { en: 'English', es: 'Inglés' }, icon: LuLanguages, color: '#012169' },
} satisfies Record<string, TechDef>;

export type TechKey = keyof typeof TECH;

export interface ResolvedTech {
  label: string;
  Icon: IconType;
  color: string;
  tint: string;
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function darken(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * (1 - amount));
  return '#' + [ch(16), ch(8), ch(0)].map((v) => v.toString(16).padStart(2, '0')).join('');
}

export function getTech(key: TechKey, lang: Lang): ResolvedTech {
  const def: TechDef = TECH[key];
  const label = typeof def.label === 'string' ? def.label : def.label[lang];
  const readable = luminance(def.color) > 0.62 ? darken(def.color, 0.35) : def.color;
  return { label, Icon: def.icon, color: readable, tint: `${def.color}1F` };
}
