export type SceneId = "hero" | "work" | "contact";

export interface AssetRef {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface SceneRef {
  id: SceneId;
  props?: Record<string, unknown>;
}

export type Stack =
  | "Next.js"
  | "React"
  | "TypeScript"
  | "Tailwind"
  | "Three.js"
  | "Framer Motion"
  | "Node.js"
  | "MongoDB"
  | "Shopify"
  | "WordPress"
  | "Webflow"
  | "Sanity"
  | "Solidity"
  | "ThirdWeb"
  | "React Native"
  | "Flutter"
  | "Figma";

export interface Project {
  slug: string;
  title: string;
  url?: string;
  summary: string;
  description: string;
  stack: Stack[];
  role: string;
  year: number;
  cover: AssetRef;
  scene?: SceneRef;
  accent?: string;
  location?: string;
}

export interface Experience {
  company: string;
  url?: string;
  parent?: { name: string; url?: string };
  role: string;
  start: string;
  end?: string;
  highlights: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Education {
  institution: string;
  degree: string;
  start: string;
  end?: string;
  location?: string;
  notes?: string[];
}

export interface Profile {
  name: string;
  handle: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  socials: { label: string; href: string }[];
}

export interface Resume {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
  awards: string[];
  clients: string[];
}
