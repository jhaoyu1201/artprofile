
import React from 'react';
import { SITE_CONTENT } from '../constants';
import { useLang } from '../App';

const Hero: React.FC = () => {
  const { t, openContact } = useLang();
  
  return (
    <div className="relative flex flex-col items-center overflow-hidden">
      <div className="absolute inset-0 w-full h-[90vh] z-0">
        <img 
          src={SITE_CONTENT.hero.heroBackgroundImageUrl} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[6px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505]"></div>
      </div>

      <div className="h-[90vh] flex items-center justify-center relative w-full z-10">
        <div className="relative z-10 text-center px-4">
          <h2 className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-100 font-sync text-purple-400 text-sm md:text-lg font-bold tracking-[0.5em] mb-4 uppercase drop-shadow-lg">
            {t(SITE_CONTENT.hero.tagline_zh, SITE_CONTENT.hero.tagline_en)}
          </h2>
          <h1 className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300 text-6xl md:text-9xl font-black font-sync tracking-tighter mb-8 leading-tight drop-shadow-2xl">
            {t(SITE_CONTENT.hero.titleMain_zh, SITE_CONTENT.hero.titleMain_en)} <br />
            <span className="text-gradient">{t(SITE_CONTENT.hero.titleSub_zh, SITE_CONTENT.hero.titleSub_en)}</span>
          </h1>
          <p className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500 text-white/80 max-w-xl mx-auto text-lg leading-relaxed mb-12 font-light drop-shadow-md">
            {t(SITE_CONTENT.hero.description_zh, SITE_CONTENT.hero.description_en)}
          </p>
          
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-700 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#portfolio" className="group relative px-10 py-4 overflow-hidden bg-white text-black font-bold uppercase tracking-widest transition-all">
              <span className="relative z-10">{t(SITE_CONTENT.hero.primaryBtn_zh, SITE_CONTENT.hero.primaryBtn_en)}</span>
              <div className="absolute inset-0 bg-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            <button 
              onClick={() => openContact(t("首頁快速諮詢", "Quick Inquiry from Hero"))}
              className="px-10 py-4 border border-white/40 backdrop-blur-md hover:border-purple-500 hover:bg-white/5 transition-all font-bold uppercase tracking-widest text-white"
            >
              {t(SITE_CONTENT.hero.secondaryBtn_zh, SITE_CONTENT.hero.secondaryBtn_en)}
            </button>
          </div>
        </div>
      </div>

      <div className="w-full py-12 border-y border-white/5 bg-black overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex gap-12">
          {[...SITE_CONTENT.marquee, ...SITE_CONTENT.marquee].map((item, i) => (
            <span key={i} className="font-sync text-4xl md:text-7xl font-black opacity-10 hover:opacity-100 transition-opacity tracking-tighter uppercase px-4">
              {item} <span className="text-purple-600">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
