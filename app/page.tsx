import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Focus } from "@/components/portfolio/focus";
import { Projects } from "@/components/portfolio/projects";
import { Experience } from "@/components/portfolio/experience";
import { Skills } from "@/components/portfolio/skills";
import { Contact, Footer } from "@/components/portfolio/contact";
import { EditionSwitch } from "@/editions/edition-switch";
import { PortfolioMotion } from "@/components/portfolio/motion";

export default function Home() {
  return (
    <EditionSwitch>
      <Header home />
      <PortfolioMotion>
        <Hero />
        <Focus />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </PortfolioMotion>
      <Footer />
    </EditionSwitch>
  );
}
