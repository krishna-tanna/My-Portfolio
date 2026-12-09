import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsCarousel } from './components/SkillsCarousel';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream text-espresso selection:bg-mocha selection:text-cream">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-cream"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Navbar />

        <main id="main-content">
          <Hero />
          <AboutSection />
          <SkillsCarousel />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
