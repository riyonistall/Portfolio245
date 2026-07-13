import type { Project, Resume } from "@/types/resume";
import { profile } from "./profile";
import { projects } from "./projects";
import { experience } from "./experience";
import { skills } from "./skills";
import { education } from "./education";

const awards = [
  "Winner — Bengal E-Summit, biggest startup competition in Bengal.",
  "Winner — Eureka, biggest startup competition in Kolkata.",
];

const clients = [
  "Eureka",
  "Svamitva",
  "Sattva",
  "Happilo",
  "Frozen Bottle",
  "Kongsi Tea Bar",
  "Kritunga",
  "Kult",
  "Cashvisory",
  "Resil",
  "CKPC",
  "Idermify",
  "Magniflex",
  "JRM Global",
  "Spicta",
  "ASLF Law Offices",
  "Evocus",
  "Charm n Cherish",
  "Magcore",
];

export async function getResume(): Promise<Resume> {
  return {
    profile,
    experience,
    projects,
    skills,
    education,
    awards,
    clients,
  };
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}

export { profile, projects, experience, skills, education, awards, clients };
