
import React from 'react';
import { SITE_CONTENT } from '../constants';
import { useLang } from '../App';

const About: React.FC = () => {
  const { t } = useLang();
  
  return (
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
      <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 relative">
        <div className="aspect-[3/4] overflow-hidden bg-zinc-800 border border-white/5">
          <img 
            src={SITE_CONTENT.about.imageUrl} 
            alt="Artist" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </div>
        <div className="absolute top-1/2 -left-12 -translate-y-1/2 font-sync text-8xl font-black text-white/5 pointer-events-none select-none uppercase">
          {t('創作者', 'Creator')}
        </div>
      </div>

      <div className="space-y-8 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300">
        <div>
          <h2 className="font-sync text-5xl font-black mb-4">
            {t(SITE_CONTENT.about.titleMain_zh, SITE_CONTENT.about.titleMain_en)} <br /> 
            {t(SITE_CONTENT.about.titleSub_zh, SITE_CONTENT.about.titleSub_en)}
          </h2>
          <p className="text-purple-500 font-bold uppercase tracking-[0.3em]">{t(SITE_CONTENT.about.tagline_zh, SITE_CONTENT.about.tagline_en)}</p>
        </div>

        <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
          <p>{t(SITE_CONTENT.about.descriptionP1_zh, SITE_CONTENT.about.descriptionP1_en)}</p>
          <p>{t(SITE_CONTENT.about.descriptionP2_zh, SITE_CONTENT.about.descriptionP2_en)}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
          <div>
            <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">{t('技術領域', 'Expertise')}</h4>
            <ul className="text-gray-500 text-xs space-y-2 uppercase tracking-wider">
              <li>Digital Painting</li>
              <li>Concept Design</li>
              <li>Visual Storytelling</li>
              <li>Motion Graphics</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">{t('常用工具', 'Tools')}</h4>
            <ul className="text-gray-500 text-xs space-y-2 uppercase tracking-wider">
              <li>Photoshop / Procreate</li>
              <li>Stable Diffusion</li>
              <li>Blender 3D</li>
              <li>After Effects</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
