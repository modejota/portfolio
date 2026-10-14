import type { TechKey } from '#/data/tech';

export interface LabeledValue {
  label: string;
  value: string;
  url?: string;
  compact?: boolean;
}

export interface SkillGroup {
  id: string;
  name: string;
  items: TechKey[];
}

export interface CompanyProject {
  name: string;
  domain: string;
  period?: string;
  role: string;
  description: string;
  highlights: string[];
  tech: TechKey[];
}

export interface Experience {
  intro?: string;
  company: string;
  logo?: string;
  location: string;
  period: string;
  summary: string;
  roles: { title: string; period: string }[];
  projects: CompanyProject[];
}

export interface Degree {
  level: string;
  title: string;
  school: string;
  period: string;
  facts: LabeledValue[];
  /** Matrícula de Honor: how many, plus the subject names shown on hover */
  honours: { count: number; subjects: string[]; note?: string };
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
  icon: TechKey;
}

export interface SpokenLanguage {
  name: string;
  level: string;
  cefr: 1 | 2 | 3 | 4 | 5 | 6;
  note: string;
}

export interface Content {
  meta: { title: string; description: string };
  person: {
    firstName: string;
    lastName: string;
    role: string;
    location: string;
    tagline: string;
    bio: string;
    cvUrl: string;
  };
  skills: SkillGroup[];
  experience: Experience;
  education: {
  intro: string;
    degrees: Degree[];
    award: { title: string; detail: string; year: string; url?: string };
    certifications: Certification[];
    languages: SpokenLanguage[];
  };
  ai: {
    statement: string;
    steps: { title: string; text: string }[];
    tools: TechKey[];
  };
  projects: {
    name: string;
    kind: string;
    metric: string;
    description: string;
    tech: TechKey[];
    image?: string;
    liveUrl?: string;
    codeUrl?: string;
  }[];
  openSource: { repo: string; title: string; status: string; url: string }[];
  recommendations: { quote: string; name: string; role: string }[];
}
