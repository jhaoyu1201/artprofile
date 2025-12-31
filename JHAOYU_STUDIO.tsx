
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Category, Project, SiteContent } from './types';

const ACCESS_PIN = "0000";
const AUTH_KEY = "jhaoyu_studio_auth";

const StudioDashboard: React.FC = () => {
  const [isAuth, setIsAuth] = useState(() => localStorage.getItem(AUTH_KEY) === 'true');
  const [pin, setPin] = useState("");
  const [dirHandle, setDirHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [view, setView] = useState<'overview' | 'add' | 'content'>('overview');
  const [existingProjects, setExistingProjects] = useState<Project[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContent | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [log, setLog] = useState<string[]>(["[SYSTEM] 昭宇工作室系統已啟動"]);
  const [editLang, setEditLang] = useState<'zh' | 'en'>('zh');

  const [newProject, setNewProject] = useState<Partial<Project>>({
    category: Category.ILLUSTRATION,
    tags: [],
    date: new Date().toISOString().slice(0, 7).replace('-', '.')
  });
  const [imageMode, setImageMode] = useState<'url' | 'local'>('local');
  const [localFile, setLocalFile] = useState<File | null>(null);

  const addLog = (msg: string) => {
    setLog(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 5));
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ACCESS_PIN) {
      setIsAuth(true);
      localStorage.setItem(AUTH_KEY, 'true');
      addLog("驗證成功");
    } else {
      alert("PIN 碼錯誤");
      setPin("");
    }
  };

  const connectWorkspace = async () => {
    try {
      const handle = await (window as any).showDirectoryPicker({ mode: 'readwrite' });
      setDirHandle(handle);
      addLog("目錄連線成功");
      await loadAllData(handle);
    } catch (err) { addLog("連線被取消"); }
  };

  const loadAllData = async (handle: FileSystemDirectoryHandle) => {
    try {
      const constFileHandle = await handle.getFileHandle('constants.tsx');
      const file = await constFileHandle.getFile();
      const text = await file.text();
      
      const projectBlockMatch = text.match(/export const PROJECTS: Project\[] = \[([\s\S]*?)\];/);
      const projects: Project[] = [];
      if (projectBlockMatch) {
        const projectRegex = /\{[\s\S]*?id:\s*'([^']+)',[\s\S]*?title_zh:\s*'([^']+)',[\s\S]*?title_en:\s*'([^']+)',[\s\S]*?category:\s*Category\.(\w+),[\s\S]*?imageUrl:\s*'([^']+)',[\s\S]*?description_zh:\s*'([^']*)',[\s\S]*?description_en:\s*'([^']*)',[\s\S]*?date:\s*'([^']+)',[\s\S]*?tags:\s*\[([^\]]*)\][\s\S]*?\}/g;
        let m;
        while ((m = projectRegex.exec(projectBlockMatch[1])) !== null) {
          projects.push({
            id: m[1],
            title_zh: m[2],
            title_en: m[3],
            category: (Category as any)[m[4]] || Category.ILLUSTRATION,
            imageUrl: m[5],
            description_zh: m[6].replace(/\\n/g, '\n'),
            description_en: m[7].replace(/\\n/g, '\n'),
            date: m[8],
            tags: m[9].split(',').map(t => t.trim().replace(/['"]/g, '')).filter(t => t)
          });
        }
      }
      setExistingProjects(projects);

      const contentSections = text.split('SITE_CONTENT: SiteContent = {')[1].split('};')[0];
      const getF = (sec: string, key: string) => {
        const secPart = contentSections.split(`${sec}:`)[1]?.split('},')[0] || contentSections.split(`${sec}:`)[1]?.split('}')[0];
        const match = secPart?.match(new RegExp(`${key}:\\s*['"]([\\s\\S]*?)['"]`));
        return match ? match[1].replace(/\\'/g, "'").replace(/\\n/g, '\n') : '';
      };
      const marqueeMatch = contentSections.match(/marquee:\s*\[([\s\S]*?)\]/);
      const marqueeArr = marqueeMatch ? marqueeMatch[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(s => s) : [];

      setSiteContent({
        metadata: { 
          siteTitle_zh: getF('metadata', 'siteTitle_zh'), siteTitle_en: getF('metadata', 'siteTitle_en'),
          siteDescription_zh: getF('metadata', 'siteDescription_zh'), siteDescription_en: getF('metadata', 'siteDescription_en') 
        },
        header: { cta_zh: getF('header', 'cta_zh'), cta_en: getF('header', 'cta_en') },
        marquee: marqueeArr,
        hero: {
          tagline_zh: getF('hero', 'tagline_zh'), tagline_en: getF('hero', 'tagline_en'),
          titleMain_zh: getF('hero', 'titleMain_zh'), titleMain_en: getF('hero', 'titleMain_en'),
          titleSub_zh: getF('hero', 'titleSub_zh'), titleSub_en: getF('hero', 'titleSub_en'),
          description_zh: getF('hero', 'description_zh'), description_en: getF('hero', 'description_en'),
          primaryBtn_zh: getF('hero', 'primaryBtn_zh'), primaryBtn_en: getF('hero', 'primaryBtn_en'),
          secondaryBtn_zh: getF('hero', 'secondaryBtn_zh'), secondaryBtn_en: getF('hero', 'secondaryBtn_en'),
          heroBackgroundImageUrl: getF('hero', 'heroBackgroundImageUrl'),
        },
        about: {
          titleMain_zh: getF('about', 'titleMain_zh'), titleMain_en: getF('about', 'titleMain_en'),
          titleSub_zh: getF('about', 'titleSub_zh'), titleSub_en: getF('about', 'titleSub_en'),
          tagline_zh: getF('about', 'tagline_zh'), tagline_en: getF('about', 'tagline_en'),
          imageUrl: getF('about', 'imageUrl'),
          descriptionP1_zh: getF('about', 'descriptionP1_zh'), descriptionP1_en: getF('about', 'descriptionP1_en'),
          descriptionP2_zh: getF('about', 'descriptionP2_zh'), descriptionP2_en: getF('about', 'descriptionP2_en'),
        },
        contact: {
          title_zh: getF('contact', 'title_zh'), title_en: getF('contact', 'title_en'),
          description_zh: getF('contact', 'description_zh'), description_en: getF('contact', 'description_en'),
          ctaBtn_zh: getF('contact', 'ctaBtn_zh'), ctaBtn_en: getF('contact', 'ctaBtn_en'),
          email: getF('contact', 'email'),
          instagram: getF('contact', 'instagram'),
          discord: getF('contact', 'discord'),
        },
        contactForm: {
          title_zh: getF('contactForm', 'title_zh'), title_en: getF('contactForm', 'title_en'),
          nameLabel_zh: getF('contactForm', 'nameLabel_zh'), nameLabel_en: getF('contactForm', 'nameLabel_en'),
          emailLabel_zh: getF('contactForm', 'emailLabel_zh'), emailLabel_en: getF('contactForm', 'emailLabel_en'),
          subjectLabel_zh: getF('contactForm', 'subjectLabel_zh'), subjectLabel_en: getF('contactForm', 'subjectLabel_en'),
          messageLabel_zh: getF('contactForm', 'messageLabel_zh'), messageLabel_en: getF('contactForm', 'messageLabel_en'),
          submitBtn_zh: getF('contactForm', 'submitBtn_zh'), submitBtn_en: getF('contactForm', 'submitBtn_en'),
          successMsg_zh: getF('contactForm', 'successMsg_zh'), successMsg_en: getF('contactForm', 'successMsg_en')
        }
      });
      addLog("數據載入完成");
    } catch (e: any) { addLog("解析錯誤"); }
  };

  const saveToConstants = async (newProjects: Project[], newContent: SiteContent) => {
    if (!dirHandle) return;
    setIsSaving(true);
    try {
      const handle = await dirHandle.getFileHandle('constants.tsx');
      const escape = (s: string) => (s || '').replace(/'/g, "\\'").replace(/\n/g, "\\n");

      const projectsCode = newProjects.map(p => `  {
    id: '${p.id}',
    title_zh: '${escape(p.title_zh)}',
    title_en: '${escape(p.title_en)}',
    category: Category.${Object.keys(Category).find(key => (Category as any)[key] === p.category)},
    imageUrl: '${escape(p.imageUrl)}',
    description_zh: '${escape(p.description_zh)}',
    description_en: '${escape(p.description_en)}',
    date: '${p.date}',
    tags: [${p.tags.map(t => `'${escape(t)}'`).join(', ')}]
  }`).join(',\n');

      const contentCode = `export const SITE_CONTENT: SiteContent = {
  metadata: {
    siteTitle_zh: '${escape(newContent.metadata.siteTitle_zh)}',
    siteTitle_en: '${escape(newContent.metadata.siteTitle_en)}',
    siteDescription_zh: '${escape(newContent.metadata.siteDescription_zh)}',
    siteDescription_en: '${escape(newContent.metadata.siteDescription_en)}'
  },
  header: { 
    cta_zh: '${escape(newContent.header.cta_zh)}',
    cta_en: '${escape(newContent.header.cta_en)}'
  },
  marquee: [${newContent.marquee.map(m => `'${escape(m)}'`).join(', ')}],
  hero: {
    tagline_zh: '${escape(newContent.hero.tagline_zh)}',
    tagline_en: '${escape(newContent.hero.tagline_en)}',
    titleMain_zh: '${escape(newContent.hero.titleMain_zh)}',
    titleMain_en: '${escape(newContent.hero.titleMain_en)}',
    titleSub_zh: '${escape(newContent.hero.titleSub_zh)}',
    titleSub_en: '${escape(newContent.hero.titleSub_en)}',
    description_zh: '${escape(newContent.hero.description_zh)}',
    description_en: '${escape(newContent.hero.description_en)}',
    primaryBtn_zh: '${escape(newContent.hero.primaryBtn_zh)}',
    primaryBtn_en: '${escape(newContent.hero.primaryBtn_en)}',
    secondaryBtn_zh: '${escape(newContent.hero.secondaryBtn_zh)}',
    secondaryBtn_en: '${escape(newContent.hero.secondaryBtn_en)}',
    heroBackgroundImageUrl: '${escape(newContent.hero.heroBackgroundImageUrl)}'
  },
  about: {
    titleMain_zh: '${escape(newContent.about.titleMain_zh)}',
    titleMain_en: '${escape(newContent.about.titleMain_en)}',
    titleSub_zh: '${escape(newContent.about.titleSub_zh)}',
    titleSub_en: '${escape(newContent.about.titleSub_en)}',
    tagline_zh: '${escape(newContent.about.tagline_zh)}',
    tagline_en: '${escape(newContent.about.tagline_en)}',
    imageUrl: '${escape(newContent.about.imageUrl)}',
    descriptionP1_zh: '${escape(newContent.about.descriptionP1_zh)}',
    descriptionP1_en: '${escape(newContent.about.descriptionP1_en)}',
    descriptionP2_zh: '${escape(newContent.about.descriptionP2_zh)}',
    descriptionP2_en: '${escape(newContent.about.descriptionP2_en)}'
  },
  contact: {
    title_zh: '${escape(newContent.contact.title_zh)}',
    title_en: '${escape(newContent.contact.title_en)}',
    description_zh: '${escape(newContent.contact.description_zh)}',
    description_en: '${escape(newContent.contact.description_en)}',
    ctaBtn_zh: '${escape(newContent.contact.ctaBtn_zh)}',
    ctaBtn_en: '${escape(newContent.contact.ctaBtn_en)}',
    email: '${escape(newContent.contact.email)}',
    instagram: '${escape(newContent.contact.instagram)}',
    discord: '${escape(newContent.contact.discord)}'
  },
  contactForm: {
    title_zh: '${escape(newContent.contactForm.title_zh)}',
    title_en: '${escape(newContent.contactForm.title_en)}',
    nameLabel_zh: '${escape(newContent.contactForm.nameLabel_zh)}',
    nameLabel_en: '${escape(newContent.contactForm.nameLabel_en)}',
    emailLabel_zh: '${escape(newContent.contactForm.emailLabel_zh)}',
    emailLabel_en: '${escape(newContent.contactForm.emailLabel_en)}',
    subjectLabel_zh: '${escape(newContent.contactForm.subjectLabel_zh)}',
    subjectLabel_en: '${escape(newContent.contactForm.subjectLabel_en)}',
    messageLabel_zh: '${escape(newContent.contactForm.messageLabel_zh)}',
    messageLabel_en: '${escape(newContent.contactForm.messageLabel_en)}',
    submitBtn_zh: '${escape(newContent.contactForm.submitBtn_zh)}',
    submitBtn_en: '${escape(newContent.contactForm.submitBtn_en)}',
    successMsg_zh: '${escape(newContent.contactForm.successMsg_zh)}',
    successMsg_en: '${escape(newContent.contactForm.successMsg_en)}'
  }
};`;

      const fullTemplate = `import { Category, Project, NavItem, SiteContent } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label_zh: '作品展示 / WORK', label_en: 'PORTFOLIO', href: '#portfolio' },
  { label_zh: '關於昭宇 / INFO', label_en: 'ABOUT', href: '#about' },
  { label_zh: '聯絡諮詢 / CONTACT', label_en: 'CONTACT', href: '#contact' }
];

${contentCode}

export const PROJECTS: Project[] = [
${projectsCode}
];`;

      const writable = await (handle as any).createWritable();
      await writable.write(fullTemplate);
      await writable.close();
      await loadAllData(dirHandle);
      alert("✅ 工作室數據更新完畢！");
    } catch (e: any) { alert("儲存失敗"); } finally { setIsSaving(false); }
  };

  const LInput = ({ label, field, full = false }: { label: string, field: string, full?: boolean }) => {
    if (!siteContent) return null;
    const path = field.split('.');
    const getVal = (lang: 'zh' | 'en') => (siteContent as any)[path[0]][`${path[1]}_${lang}`];
    const setVal = (lang: 'zh' | 'en', val: string) => {
      const updated = { ...siteContent };
      (updated as any)[path[0]][`${path[1]}_${lang}`] = val;
      setSiteContent(updated);
    };

    return (
      <div className={`space-y-2 ${full ? 'col-span-2' : ''}`}>
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold text-zinc-500 uppercase">{label}</label>
          <div className="flex bg-black rounded p-0.5">
            <button onClick={()=>setEditLang('zh')} className={`px-2 py-0.5 text-[8px] rounded ${editLang==='zh'?'bg-purple-600':'text-zinc-600'}`}>ZH</button>
            <button onClick={()=>setEditLang('en')} className={`px-2 py-0.5 text-[8px] rounded ${editLang==='en'?'bg-purple-600':'text-zinc-600'}`}>EN</button>
          </div>
        </div>
        <input type="text" value={getVal(editLang)} onChange={e=>setVal(editLang, e.target.value)} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm rounded outline-none" />
      </div>
    );
  };

  const LText = ({ label, field }: { label: string, field: string }) => {
    if (!siteContent) return null;
    const path = field.split('.');
    const getVal = (lang: 'zh' | 'en') => (siteContent as any)[path[0]][`${path[1]}_${lang}`];
    const setVal = (lang: 'zh' | 'en', val: string) => {
      const updated = { ...siteContent };
      (updated as any)[path[0]][`${path[1]}_${lang}`] = val;
      setSiteContent(updated);
    };
    return (
      <div className="space-y-2 col-span-2">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold text-zinc-500 uppercase">{label}</label>
          <div className="flex bg-black rounded p-0.5">
            <button onClick={()=>setEditLang('zh')} className={`px-2 py-0.5 text-[8px] rounded ${editLang==='zh'?'bg-purple-600':'text-zinc-600'}`}>ZH</button>
            <button onClick={()=>setEditLang('en')} className={`px-2 py-0.5 text-[8px] rounded ${editLang==='en'?'bg-purple-600':'text-zinc-600'}`}>EN</button>
          </div>
        </div>
        <textarea rows={3} value={getVal(editLang)} onChange={e=>setVal(editLang, e.target.value)} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm rounded outline-none resize-none" />
      </div>
    );
  };

  if (!isAuth) return (
    <div className="h-screen bg-black flex items-center justify-center p-6">
      <form onSubmit={handleAuth} className="w-full max-w-sm space-y-8 text-center">
        <h1 className="font-sync text-2xl font-black tracking-widest uppercase">JHAOYU <span className="text-purple-600">Studio</span></h1>
        <input type="password" value={pin} onChange={e=>setPin(e.target.value)} placeholder="PIN" className="w-full bg-zinc-900 border border-white/10 p-4 text-center outline-none" />
        <button className="w-full py-4 bg-white text-black font-bold uppercase hover:bg-purple-600 transition-all">ENTER</button>
      </form>
    </div>
  );

  return (
    <div className="h-screen flex overflow-hidden">
      <aside className="w-64 glass-panel border-r border-white/5 bg-[#0a0a0c] flex flex-col">
        <div className="p-8 font-sync border-b border-white/5"><h2 className="text-lg font-black tracking-tighter">昭宇 <span className="text-purple-600">STU.</span></h2></div>
        <nav className="flex-1 py-6 overflow-y-auto">
          <button onClick={()=>setView('overview')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='overview'?'active':''}`}>01 作品展示庫</button>
          <button onClick={()=>setView('add')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='add'?'active':''}`}>02 新增作品</button>
          <button onClick={()=>setView('content')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='content'?'active':''}`}>03 網站內容編輯</button>
        </nav>
        <div className="p-6 border-t border-white/5">
          {!dirHandle && <button onClick={connectWorkspace} className="w-full py-2 bg-white text-black text-[9px] font-bold uppercase">連線專案目錄</button>}
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-[#050507] overflow-y-auto p-10 custom-scrollbar">
        <header className="flex items-center justify-between mb-10 sticky top-0 bg-[#050507] z-10 py-4 border-b border-white/5">
          <h3 className="font-sync text-xs font-bold uppercase text-zinc-400">Section: <span className="text-white">{view.toUpperCase()}</span></h3>
          <div className="flex gap-4">
             <div className="flex bg-zinc-900 rounded p-1">
               <button onClick={()=>setEditLang('zh')} className={`px-4 py-1 text-[10px] font-bold rounded ${editLang==='zh'?'bg-purple-600':'text-zinc-600'}`}>編輯繁中</button>
               <button onClick={()=>setEditLang('en')} className={`px-4 py-1 text-[10px] font-bold rounded ${editLang==='en'?'bg-purple-600':'text-zinc-600'}`}>編輯 English</button>
             </div>
             {view === 'content' && <button onClick={()=>siteContent && saveToConstants(existingProjects, siteContent)} className="px-8 py-3 bg-purple-600 text-white text-[10px] font-bold uppercase hover:bg-white hover:text-black transition-all">儲存文案</button>}
          </div>
        </header>

        {dirHandle && view === 'content' && siteContent && (
          <div className="max-w-4xl space-y-20 pb-40">
            <section className="space-y-8">
              <h5 className="text-[10px] text-purple-500 font-bold uppercase tracking-[0.4em] border-l-2 border-purple-600 pl-4">01 全站設定 / SEO</h5>
              <div className="grid grid-cols-2 gap-6">
                <LInput label="瀏覽器標題" field="metadata.siteTitle" full />
                <LText label="網站描述" field="metadata.siteDescription" />
              </div>
            </section>

            <section className="space-y-8">
              <h5 className="text-[10px] text-purple-500 font-bold uppercase tracking-[0.4em] border-l-2 border-purple-600 pl-4">06 洽談表單 / CONTACT FORM</h5>
              <div className="grid grid-cols-2 gap-6">
                <LInput label="表單標題" field="contactForm.title" full />
                <LInput label="姓名欄位標籤" field="contactForm.nameLabel" />
                <LInput label="信箱欄位標籤" field="contactForm.emailLabel" />
                <LInput label="主旨欄位標籤" field="contactForm.subjectLabel" />
                <LInput label="提交按鈕文字" field="contactForm.submitBtn" />
                <LText label="內容欄位標籤" field="contactForm.messageLabel" />
                <LText label="提交成功感謝語" field="contactForm.successMsg" />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<StudioDashboard />);
