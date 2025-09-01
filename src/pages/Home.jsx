import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { useAuth } from "../contexts/AuthContext";

export const Home = () => {
  const { userProfile } = useAuth();


  return (
    <div className="min-h-screen enhanced-background text-foreground overflow-x-hidden">
      {/* Content wrapper */}
      <div className="relative z-10" >
      <Navbar />
      <main>
        <HeroSection userProfile={userProfile} />
        <AboutSection userProfile={userProfile} />
        <SkillsSection />
        <ProjectsSection userProfile={userProfile} />
        <ContactSection userProfile={userProfile} />
      </main>

      <Footer />
      </div>
    </div>
  );
};
