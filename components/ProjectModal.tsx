
import React from 'react';
import { Project } from '../types';
import { useLang } from '../App';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { t, openContact } = useLang();

  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleInquiry = () => {
    const subject = t(`關於作品「${project.title_zh}」的合作洽談`, `Inquiry about work: "${project.title_en}"`);
    openContact(subject);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-6xl max-h-full overflow-y-auto bg-zinc-900 border border-white/10 rounded-lg shadow-2xl custom-scrollbar flex flex-col lg:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-12 h-12 bg-black/50 hover:bg-white hover:text-black flex items-center justify-center transition-all rounded-full"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="lg:w-2/3 bg-black flex items-center justify-center overflow-hidden min-h-[40vh] lg:min-h-0">
          <img 
            src={project.imageUrl} 
            alt={t(project.title_zh, project.title_en)} 
            className="w-full h-auto object-contain max-h-screen"
          />
        </div>
        
        <div className="lg:w-1/3 p-8 md:p-12 space-y-8 flex flex-col bg-zinc-900/50">
          <div className="flex-1 space-y-8">
            <div>
              <span className="text-purple-500 font-bold uppercase tracking-[0.3em] text-[10px] block mb-3">
                {project.category}
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-sync tracking-tighter uppercase leading-tight mb-4">
                {t(project.title_zh, project.title_en)}
              </h2>
              <div className="flex items-center gap-4 text-gray-500 font-mono text-[10px] uppercase tracking-widest">
                <span>{project.date}</span>
                <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                <span>NO. {project.id}</span>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-purple-500/50 to-transparent"></div>

            <div className="space-y-4">
              <h4 className="text-white font-bold uppercase tracking-widest text-[10px] opacity-50">Artist Statement / 作品解說</h4>
              <p className="text-gray-300 leading-loose text-base font-light whitespace-pre-line">
                {t(project.description_zh, project.description_en)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-6">
              {project.tags.map(tag => (
                <span key={tag} className="text-[9px] bg-white/5 border border-white/10 px-3 py-1.5 uppercase tracking-widest font-bold text-gray-400 hover:text-white hover:border-purple-500 transition-all cursor-default">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-10">
            <button 
              onClick={handleInquiry}
              className="w-full py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all text-xs flex items-center justify-center gap-3 group"
            >
              {t("洽談此作品相關合作", "Inquire about this work")}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
