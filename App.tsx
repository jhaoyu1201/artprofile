
import React, { useState, useEffect, createContext, useContext } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ContactFormModal from './components/ContactFormModal';
import { Project } from './types';
import { SITE_CONTENT } from './constants';

// 建立語系 Context
type Lang = 'zh' | 'en';
interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (zh: string, en: string) => string;
  openContact: (subject?: string) => void;
}
export const LangContext = createContext<LangContextType | undefined>(undefined);

export const useLang = () => {
  const context = useContext(LangContext);
  if (!context) throw new Error("useLang must be used within LangProvider");
  return context;
};

const App: React.FC = () => {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('jhaoyu_lang') as Lang) || 'zh');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState("");

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem('jhaoyu_lang', newLang);
  };

  const t = (zh: string, en: string) => (lang === 'zh' ? zh : en);

  const openContact = (subject: string = "") => {
    setPrefilledSubject(subject);
    setIsContactOpen(true);
  };

  useEffect(() => {
    document.title = t(SITE_CONTENT.metadata.siteTitle_zh, SITE_CONTENT.metadata.siteTitle_en);
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t, openContact }}>
      <div className="min-h-screen bg-[#050505] selection:bg-purple-600 selection:text-white">
        <Header />
        
        <main>
          <Hero />
          <section id="portfolio" className="py-20 px-6 max-w-7xl mx-auto">
            <PortfolioGrid onProjectClick={(p) => setSelectedProject(p)} />
          </section>
          <section id="about" className="py-20 bg-[#0a0a0a]">
            <About />
          </section>
          <section id="contact" className="py-20">
            <Contact />
          </section>
        </main>

        <Footer />

        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}

        {isContactOpen && (
          <ContactFormModal 
            initialSubject={prefilledSubject}
            onClose={() => setIsContactOpen(false)} 
          />
        )}
      </div>
    </LangContext.Provider>
  );
};

export default App;
