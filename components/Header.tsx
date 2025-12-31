
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS, SITE_CONTENT } from '../constants';
import { useLang } from '../App';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, setLang, t, openContact } = useLang();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 glass border-b' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-sync text-2xl font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-indigo-500 rounded-sm"></div>
          <span className="hidden sm:inline">JHAOYU YU</span>
          <span className="sm:hidden">昭宇</span>
        </a>

        <div className="hidden md:flex items-center space-x-12">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-bold hover:text-purple-400 transition-colors tracking-widest uppercase"
            >
              {t(item.label_zh, item.label_en)}
            </a>
          ))}
          
          <div className="flex items-center gap-3 border-l border-white/10 pl-8">
            <button 
              onClick={() => setLang('zh')} 
              className={`text-[10px] font-black font-sync transition-all ${lang === 'zh' ? 'text-purple-500' : 'text-zinc-500 hover:text-white'}`}
            >
              ZH
            </button>
            <span className="text-zinc-800">/</span>
            <button 
              onClick={() => setLang('en')} 
              className={`text-[10px] font-black font-sync transition-all ${lang === 'en' ? 'text-purple-500' : 'text-zinc-500 hover:text-white'}`}
            >
              EN
            </button>
          </div>

          <button 
            onClick={() => openContact(t("合作諮詢洽談", "General Collaboration Inquiry"))}
            className="px-6 py-2 border border-white hover:bg-white hover:text-black transition-all duration-300 text-xs font-bold uppercase tracking-widest"
          >
            {t(SITE_CONTENT.header.cta_zh, SITE_CONTENT.header.cta_en)}
          </button>
        </div>

        <div className="md:hidden">
           <button onClick={() => openContact()} className="p-2">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
             </svg>
           </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
