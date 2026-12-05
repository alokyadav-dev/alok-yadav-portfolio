import { useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import portfolioData from './data/portfolio';
import projects from './data/projects';
import skillGroups from './data/skills';
import About from './sections/About/About';
import Certifications from './sections/Certifications/Certifications';
import Contact from './sections/Contact/Contact';
import Education from './sections/Education/Education';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';

export function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const navItems = useMemo(() => {
    const hasCerts = portfolioData.certifications && portfolioData.certifications.length > 0;
    return portfolioData.navigation.filter((item) => item.id !== 'certifications' || hasCerts);
  }, []);

  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }, [theme]);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const firstSection = document.getElementById(navItems[0]?.id || 'about');

      if (!firstSection || scrollY < firstSection.offsetTop - 180) {
        setActiveSection('');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom && navItems.length > 0) {
        setActiveSection(navItems[navItems.length - 1].id);
        return;
      }

      const triggerY = scrollY + 150;
      let currentId = '';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerY) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [navItems]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        wordmark={portfolioData.identity.wordmark}
        navItems={navItems}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero identity={portfolioData.identity} socials={portfolioData.socials} />
        <About about={portfolioData.about} />
        <Skills skillGroups={skillGroups} />
        <Projects projects={projects} />
        <Education education={portfolioData.education} />
        <Certifications certifications={portfolioData.certifications} />
        <Contact
          contact={portfolioData.contact}
          socials={portfolioData.socials}
          identity={portfolioData.identity}
          eyebrow={
            portfolioData.certifications && portfolioData.certifications.length > 0
              ? '06 / Contact'
              : '05 / Contact'
          }
        />
      </main>

      <Footer
        name={portfolioData.identity.name}
        role={portfolioData.identity.role}
        navItems={navItems}
        socials={portfolioData.socials}
      />
    </>
  );
}

export default App;
