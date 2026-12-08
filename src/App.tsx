import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StarfieldBackground } from './components/StarfieldBackground';
import { NAV_ITEMS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { InterestsSection } from './sections/InterestsSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { SkillsSection } from './sections/SkillsSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <div className="relative min-h-screen bg-[var(--space-bg)] text-[var(--space-text-primary)] transition-colors duration-300">
      <StarfieldBackground theme={resolvedTheme} />
      <Navbar
        activeSection={activeSection}
        themePreference={preference}
        onThemeChange={setPreference}
      />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <SkillsSection />
        <InterestsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
