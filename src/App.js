import { useScrollReveal } from "./hooks/useScrollReveal";
import HeroSection from "./components/HeroSection";
import ExperienceSection from "./components/ExperienceSection";
import FormationSection from "./components/FormationSection";
import CertificationsSection from "./components/CertificationsSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";
import ContactFooter from "./components/ContactFooter";
import Navigation from "./components/Navigation";
import {
  profileData,
  mainSkills,
  otherSkills,
  formationData,
  certificationData,
  experienceData,
} from "./data/portfolioData";

function App() {
  useScrollReveal();

  return (
    <>
      <div className="page-atmosphere" aria-hidden="true">
        <div className="page-atmosphere__orb page-atmosphere__orb--1" />
        <div className="page-atmosphere__orb page-atmosphere__orb--2" />
        <div className="page-atmosphere__orb page-atmosphere__orb--3" />
        <div className="page-atmosphere__grid" />
      </div>
      
      <Navigation cvUrl={profileData.cvUrl} />
      
      <div className="app-shell">
        <a className="skip-link" href="#main-content">
          Aller au contenu
        </a>

        <main id="main-content" tabIndex={-1}>
          <HeroSection profile={profileData} />
          <ExperienceSection items={experienceData} />
          <FormationSection items={formationData} />
          <CertificationsSection items={certificationData} />
          <SkillsSection mainSkills={mainSkills} otherSkills={otherSkills} />
          <ProjectsSection />
          <ContactSection />
        </main>
        <ContactFooter profile={profileData} />
      </div>
    </>
  );
}

export default App;