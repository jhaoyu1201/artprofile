
import React, { useState } from 'react';
import { SITE_CONTENT } from '../constants';
import { useLang } from '../App';

interface Props {
  initialSubject: string;
  onClose: () => void;
}

const ContactFormModal: React.FC<Props> = ({ initialSubject, onClose }) => {
  const { t } = useLang();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // 模擬提交延遲
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-xl bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <button onClick={onClose} className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 md:p-12">
          {status === 'success' ? (
            <div className="py-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-purple-600/20 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold font-sync uppercase tracking-tighter">
                {t('已送出訊息', 'MESSAGE SENT')}
              </h3>
              <p className="text-zinc-400">
                {t(SITE_CONTENT.contactForm.successMsg_zh, SITE_CONTENT.contactForm.successMsg_en)}
              </p>
              <button onClick={onClose} className="px-10 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-purple-600 hover:text-white transition-all">
                CLOSE
              </button>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <h2 className="text-3xl font-black font-sync uppercase tracking-tighter mb-2">
                  {t(SITE_CONTENT.contactForm.title_zh, SITE_CONTENT.contactForm.title_en)}
                </h2>
                <div className="h-1 w-12 bg-purple-600"></div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                      {t(SITE_CONTENT.contactForm.nameLabel_zh, SITE_CONTENT.contactForm.nameLabel_en)}
                    </label>
                    <input 
                      required 
                      type="text"
                      className="w-full bg-white/5 border border-white/10 p-4 text-sm focus:border-purple-600 outline-none transition-colors rounded-lg"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                      {t(SITE_CONTENT.contactForm.emailLabel_zh, SITE_CONTENT.contactForm.emailLabel_en)}
                    </label>
                    <input 
                      required 
                      type="email"
                      className="w-full bg-white/5 border border-white/10 p-4 text-sm focus:border-purple-600 outline-none transition-colors rounded-lg"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    {t(SITE_CONTENT.contactForm.subjectLabel_zh, SITE_CONTENT.contactForm.subjectLabel_en)}
                  </label>
                  <input 
                    required 
                    type="text"
                    className="w-full bg-white/5 border border-white/10 p-4 text-sm focus:border-purple-600 outline-none transition-colors rounded-lg"
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    {t(SITE_CONTENT.contactForm.messageLabel_zh, SITE_CONTENT.contactForm.messageLabel_en)}
                  </label>
                  <textarea 
                    required 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 p-4 text-sm focus:border-purple-600 outline-none transition-colors rounded-lg resize-none"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <button 
                  disabled={status === 'submitting'}
                  type="submit" 
                  className="w-full py-5 bg-purple-600 text-white font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {status === 'submitting' ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    t(SITE_CONTENT.contactForm.submitBtn_zh, SITE_CONTENT.contactForm.submitBtn_en)
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactFormModal;
