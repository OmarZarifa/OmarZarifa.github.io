import { useMemo } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Hobbies } from './components/Hobbies';
import { MagicCursor } from './components/MagicCursor';
import { MyStory } from './components/MyStory';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { navLinks } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const activeId = useActiveSection(sectionIds);

  return (
    <div className="relative min-h-screen">
      <div className="bg-grain" aria-hidden="true" />
      <MagicCursor />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar activeId={activeId} theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content" className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Hobbies />
          <MyStory />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
