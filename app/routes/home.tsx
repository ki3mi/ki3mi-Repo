import { TerminalLayout } from "~/components/TerminalLayout";
import { Hero } from "~/components/Hero";
import { AboutSection } from "~/components/AboutSection";
import { SkillsSection } from "~/components/SkillsSection";
import { ProjectsSection } from "~/components/ProjectsSection";
import { ContactSection } from "~/components/ContactSection";
import { Footer } from "~/components/Footer";

export default function Home() {
  return (
    <TerminalLayout
      home={<Hero />}
      about={<AboutSection />}
      skills={<SkillsSection />}
      projects={<ProjectsSection />}
      contact={<ContactSection />}
      footer={<Footer />}
    />
  );
}
