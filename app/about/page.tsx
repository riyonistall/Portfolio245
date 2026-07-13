import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Clients } from "@/components/sections/Clients";

export const metadata: Metadata = {
  title: "About",
  description: "About Riyon — designer + full-stack developer.",
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      <About />
      <Clients />
      <Skills />
    </div>
  );
}
