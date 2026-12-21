import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { portfolioData } from './data/portfolioData';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = new Set(portfolioData.navLinks.map((link) => link.id));
    const observedSections = new WeakSet();
    const observedReveals = new WeakSet();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection((prev) =>
              prev === entry.target.id ? prev : entry.target.id
            );
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const registerElements = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observedSections.has(el)) {
          observedSections.add(el);
          sectionObserver.observe(el);
        }
      });

      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        if (!observedReveals.has(el)) {
          observedReveals.add(el);
          revealObserver.observe(el);
        }
      });
    };

    registerElements();

    const mutationObserver = new MutationObserver(registerElements);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      mutationObserver.disconnect();
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Navbar
        personal={portfolioData.personal}
        navLinks={portfolioData.navLinks}
        activeSection={activeSection}
      />

      <main>
        <Hero personal={portfolioData.personal} />

        <Suspense fallback={null}>
          <About about={portfolioData.about} />
          <Skills skills={portfolioData.skills} />
          <Projects projects={portfolioData.projects} />
          <Experience experience={portfolioData.experience} />
          <Contact contact={portfolioData.contact} personal={portfolioData.personal} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer
          personal={portfolioData.personal}
          navLinks={portfolioData.navLinks}
          footer={portfolioData.footer}
        />
      </Suspense>
    </>
  );
}

export default App;
