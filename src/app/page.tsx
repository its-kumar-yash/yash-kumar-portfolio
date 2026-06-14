import Masthead from "@/components/Masthead";
import LeadStory from "@/components/LeadStory";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectSection from "@/components/ProjectSection";
import SkillsSection from "@/components/SkillsSection";
import CodingSection from "@/components/CodingSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pt-8">
      <Masthead />
      <LeadStory />
      <ExperienceSection />
      <ProjectSection />
      <SkillsSection />
      <CodingSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
