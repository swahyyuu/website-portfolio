import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactsFooter } from "@/components/ContactsFooter";
import { EducationSection } from "@/components/EducationSection";
import { HeroSummary } from "@/components/HeroSummary";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { cvData } from "@/data/cv";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-16 px-5 pt-8 pb-12 lg:px-8 xl:px-0 md:gap-24 md:pt-16 md:pb-16">
        <HeroSummary hero={cvData.hero} />
        <TechStackSection categories={cvData.skillCategories} />
        <ProjectsSection projects={cvData.projects} />
        <CertificationsSection certifications={cvData.certifications} />
        <EducationSection education={cvData.education} />
      </main>
      <ContactsFooter contacts={cvData.contacts} />
    </>
  );
}
