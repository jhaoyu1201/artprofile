
import React from 'react';
import { SITE_CONTENT } from '../constants';
import { useLang } from '../App';

const Contact: React.FC = () => {
  const { t, openContact } = useLang();
  
  return (
    <div className="max-w-4xl mx-auto px-6 text-center">
      <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 mb-12">
        <h2 className="font-sync text-5xl font-black mb-4 uppercase">{t(SITE_CONTENT.contact.title_zh, SITE_CONTENT.contact.title_en)}</h2>
        <p className="text-gray-400">{t(SITE_CONTENT.contact.description_zh, SITE_CONTENT.contact.description_en)}</p>
      </div>

      <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300 grid md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-zinc-900 border border-white/5 hover:border-purple-500/50 transition-all group">
          <div className="mb-4 text-purple-500 group-hover:scale-110 transition-transform">
             <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
             </svg>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">Email</p>
          <p className="text-sm font-bold">{SITE_CONTENT.contact.email}</p>
        </div>
        
        <div className="p-8 bg-zinc-900 border border-white/5 hover:border-purple-500/50 transition-all group">
          <div className="mb-4 text-purple-500 group-hover:scale-110 transition-transform">
             <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
             </svg>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">Instagram</p>
          <p className="text-sm font-bold">{SITE_CONTENT.contact.instagram}</p>
        </div>

        <div className="p-8 bg-zinc-900 border border-white/5 hover:border-purple-500/50 transition-all group">
          <div className="mb-4 text-purple-500 group-hover:scale-110 transition-transform">
             <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
             </svg>
          </div>
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">Discord</p>
          <p className="text-sm font-bold">{SITE_CONTENT.contact.discord}</p>
        </div>
      </div>

      <button 
        onClick={() => openContact(t("新專案合作洽談", "New Project Consultation"))}
        className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500 w-full md:w-auto px-16 py-6 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-black font-sync uppercase tracking-[0.3em] hover:shadow-[0_0_40px_rgba(126,34,206,0.5)] transition-all"
      >
        {t(SITE_CONTENT.contact.ctaBtn_zh, SITE_CONTENT.contact.ctaBtn_en)}
      </button>
    </div>
  );
};

export default Contact;
