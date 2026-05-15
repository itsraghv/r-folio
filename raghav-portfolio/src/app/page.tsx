import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import CaseStudyPreview from "@/components/CaseStudyPreview";
import { CommandMenu } from "@/components/CommandMenu";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <CaseStudyPreview />
      <Contact />
      <CommandMenu />
    </>
  );
}
