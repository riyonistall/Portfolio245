export interface Level {
  id: string;
  title: string;
  hint: string;
  voiceAliases: string[];
}

export const levels: Level[] = [
  {
    id: "hero",
    title: "Start",
    hint: "Intro",
    voiceAliases: ["home", "start", "intro", "top", "hero"],
  },
  {
    id: "about",
    title: "About",
    hint: "The maker",
    voiceAliases: ["about", "bio", "me"],
  },
  {
    id: "work",
    title: "Work",
    hint: "Selected projects",
    voiceAliases: ["work", "projects", "portfolio"],
  },
  {
    id: "skills",
    title: "Skills",
    hint: "Toolkit",
    voiceAliases: ["skills", "tools", "toolkit", "stack"],
  },
  {
    id: "contact",
    title: "Contact",
    hint: "Get in touch",
    voiceAliases: ["contact", "email", "say hi", "hire"],
  },
];

export function findLevelByVoice(transcript: string): Level | undefined {
  const t = transcript.toLowerCase();
  return levels.find((l) => l.voiceAliases.some((a) => t.includes(a)));
}
