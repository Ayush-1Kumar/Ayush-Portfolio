import { About } from "@/components/about/About";
import { HowIBuild } from "@/components/about/HowIBuild";
import { Achievements } from "@/components/achievements/Achievements";
import { Contact } from "@/components/contact/Contact";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Impact } from "@/components/impact/Impact";
import { ProblemSolving } from "@/components/problem-solving/ProblemSolving";
import { Projects } from "@/components/projects/Projects";
import { ResumeCTA } from "@/components/resume/ResumeCTA";
import { Skills } from "@/components/skills/Skills";

export default function Home() {
  return (
    <main>
      <Hero />
      <Impact />
      <Experience />
      <Projects />
      <Skills />
      <ProblemSolving />
      <Achievements />
      <About />
      <HowIBuild />
      <ResumeCTA />
      <Contact />
    </main>
  );
}
