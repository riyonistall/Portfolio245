import { Hero } from "@/components/sections/Hero";
import { Clients } from "@/components/sections/Clients";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { getProjects } from "@/data";

export default async function HomePage() {
  const projects = await getProjects();
  return (
    <>
      <Hero />
      <Clients />
      <About />
      <Work projects={projects} />
      <Skills />
      <Contact />
    </>
  );
}
