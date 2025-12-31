
import React, { useState, useEffect, useRef } from 'react';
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
  const [isUploading, setIsUploading] = useState(false);
  const [showSyncGuide, setShowSyncGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 新作品狀態
  const [newProject, setNewProject] = useState<Partial<Project>>({
    category: Category.ILLUSTRATION,
    tags: [],
    date: new Date().toISOString().slice(0, 7).replace('-', '.')
  });

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ACCESS_PIN) {
      setIsAuth(true);
      localStorage.setItem(AUTH_KEY, 'true');
    } else {
      alert("PIN 碼錯誤");
      setPin("");
    }
  };

  const connectWorkspace = async () => {
    try {
      const handle = await (window as any).showDirectoryPicker({ mode: 'readwrite' });
      setDirHandle(handle);
      await loadAllData(handle);
    } catch (err) {
      console.error("連線取消", err);
    }
  };

  const loadAllData = async (handle: FileSystemDirectoryHandle) => {
    try {
      const constFileHandle = await handle.getFileHandle('constants.tsx');
      const file = await constFileHandle.getFile();
      const text = await file.text();
      
      const projects: Project[] = [];
      const projectBlockMatch = text.match(/export const PROJECTS: Project\[] = \[([\s\S]*?)\];/);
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

      const contentMatch = text.match(/export const SITE_CONTENT: SiteContent = (\{[\s\S]*?\});\s*export const PROJECTS/);
      if (contentMatch) {
        const contentStr = contentMatch[1];
        const extract = (key: string) => {
          const m = contentStr.match(new RegExp(`${key}:\\s*'([^']*)'`));
          return m ? m[1].replace(/\\n/g, '\n') : '';
        };

        setSiteContent({
          metadata: { 
            siteTitle_zh: extract('siteTitle_zh'), siteTitle_en: extract('siteTitle_en'),
            siteDescription_zh: extract('siteDescription_zh'), siteDescription_en: extract('siteDescription_en')
          },
          hero: {
            tagline_zh: extract('tagline_zh'), tagline_en: extract('tagline_en'),
            titleMain_zh: extract('titleMain_zh'), titleMain_en: extract('titleMain_en'),
            titleSub_zh: extract('titleSub_zh'), titleSub_en: extract('titleSub_en'),
            description_zh: extract('description_zh'), description_en: extract('description_en'),
            heroBackgroundImageUrl: extract('heroBackgroundImageUrl')
          },
          about: {
            tagline_zh: extract('tagline_zh'), tagline_en: extract('tagline_en'),
            descriptionP1_zh: extract('descriptionP1_zh'), descriptionP1_en: extract('descriptionP1_en'),
            descriptionP2_zh: extract('descriptionP2_zh'), descriptionP2_en: extract('descriptionP2_en'),
            imageUrl: extract('imageUrl')
          },
          contact: {
             email: extract('email'), instagram: extract('instagram'), discord: extract('discord')
          }
        } as any);
      }
    } catch (e: any) { console.error(e); }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !dirHandle) return;

    setIsUploading(true);
    try {
      // 1. 取得或建立 public/images 資料夾
      const publicHandle = await dirHandle.getDirectoryHandle('public', { create: true });
      const imagesHandle = await publicHandle.getDirectoryHandle('images', { create: true });
      
      // 2. 建立檔案並寫入
      const safeName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
      const newFileHandle = await imagesHandle.getFileHandle(safeName, { create: true });
      const writable = await (newFileHandle as any).createWritable();
      await writable.write(file);
      await writable.close();

      // 3. 設定 imageUrl (Vite 的 public 資料夾在部署後會對應到根目錄 /)
      setNewProject({ ...newProject, imageUrl: `/images/${safeName}` });
    } catch (err) {
      console.error("上傳失敗", err);
      alert("圖片上傳失敗，請確認是否已授權資料夾讀寫權限。");
    } finally {
      setIsUploading(false);
    }
  };

  const saveToConstants = async (projects: Project[], content?: SiteContent) => {
    if (!dirHandle) return;
    setIsSaving(true);
    try {
      const handle = await dirHandle.getFileHandle('constants.tsx');
      const escape = (s: string) => (s || '').replace(/'/g, "\\'").replace(/\n/g, "\\n");

      const projectsCode = projects.map(p => `  {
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

      const file = await handle.getFile();
      let updatedText = await file.text();
      
      if (content) {
        const contentCode = `export const SITE_CONTENT: SiteContent = {
  metadata: {
    siteTitle_zh: '${escape(content.metadata.siteTitle_zh)}',
    siteTitle_en: '${escape(content.metadata.siteTitle_en)}',
    siteDescription_zh: '${escape(content.metadata.siteDescription_zh)}',
    siteDescription_en: '${escape(content.metadata.siteDescription_en)}'
  },
  header: { cta_zh: '諮詢合作', cta_en: 'Work with Me' },
  marquee: ['CONCEPT ARTIST', 'VISUAL STORYTELLER', 'NEXT-GEN CHARACTER DESIGN', 'CYBERPUNK AESTHETICS', 'OPEN FOR COMMISSIONS'],
  hero: {
    tagline_zh: '${escape(content.hero.tagline_zh)}',
    tagline_en: '${escape(content.hero.tagline_en)}',
    titleMain_zh: '${escape(content.hero.titleMain_zh)}',
    titleMain_en: '${escape(content.hero.titleMain_en)}',
    titleSub_zh: '${escape(content.hero.titleSub_zh)}',
    titleSub_en: '${escape(content.hero.titleSub_en)}',
    description_zh: '${escape(content.hero.description_zh)}',
    description_en: '${escape(content.hero.description_en)}',
    primaryBtn_zh: '瀏覽作品', primaryBtn_en: 'View Works',
    secondaryBtn_zh: '聯繫昭宇', secondaryBtn_en: 'Contact Me',
    heroBackgroundImageUrl: '${escape(content.hero.heroBackgroundImageUrl)}'
  },
  about: {
    titleMain_zh: '昭宇', titleMain_en: 'JHAOYU',
    titleSub_zh: 'JHAOYU YU', titleSub_en: 'YU JHAO YU',
    tagline_zh: '${escape(content.about.tagline_zh)}',
    tagline_en: '${escape(content.about.tagline_en)}',
    imageUrl: '${escape(content.about.imageUrl)}',
    descriptionP1_zh: '${escape(content.about.descriptionP1_zh)}',
    descriptionP1_en: '${escape(content.about.descriptionP1_en)}',
    descriptionP2_zh: '${escape(content.about.descriptionP2_zh)}',
    descriptionP2_en: '${escape(content.about.descriptionP2_en)}'
  },
  contact: {
    title_zh: '啟動連結', title_en: "Let's Connect",
    description_zh: '目前開放 2024 年度商業合作與私人委託諮詢',
    description_en: 'Currently open for 2024 commercial collaborations and private commissions.',
    ctaBtn_zh: '啟動專案洽談', ctaBtn_en: 'Start a Project',
    email: '${escape(content.contact.email)}',
    instagram: '${escape(content.contact.instagram)}',
    discord: '${escape(content.contact.discord)}'
  },
  contactForm: {
    title_zh: '專案委託洽談', title_en: 'Project Inquiry',
    nameLabel_zh: '您的姓名', nameLabel_en: 'Your Name',
    emailLabel_zh: '電子信箱', emailLabel_en: 'Email Address',
    subjectLabel_zh: '諮詢主旨', subjectLabel_en: 'Subject',
    messageLabel_zh: '專案細節描述', messageLabel_en: 'Project Description',
    submitBtn_zh: '傳送諮詢需求', submitBtn_en: 'Send Inquiry',
    successMsg_zh: '感謝您的聯繫！我將會盡快回覆您。',
    successMsg_en: 'Thank you for reaching out! I will get back to you as soon as possible.'
  }
};`;
        updatedText = updatedText.replace(/export const SITE_CONTENT: SiteContent = \{[\s\S]*?\};\s*export const PROJECTS/, contentCode + '\n\nexport const PROJECTS');
      }

      updatedText = updatedText.replace(/export const PROJECTS: Project\[] = \[[\s\S]*?\];/, `export const PROJECTS: Project[] = [\n${projectsCode}\n];`);

      const writable = await (handle as any).createWritable();
      await writable.write(updatedText);
      await writable.close();
      
      setShowSyncGuide(true);
      await loadAllData(dirHandle);
      // 重置新作品表單
      if (view === 'add') {
        setView('overview');
        setNewProject({
          category: Category.ILLUSTRATION,
          tags: [],
          date: new Date().toISOString().slice(0, 7).replace('-', '.')
        });
      }
    } catch (e: any) { alert(e.message); }
    finally { setIsSaving(false); }
  };

  if (!isAuth) return (
    <div className="h-screen bg-black flex items-center justify-center p-6 text-white">
      <form onSubmit={handleAuth} className="w-full max-w-sm space-y-8 text-center">
        <h1 className="font-sync text-2xl font-black uppercase tracking-widest">JHAOYU STUDIO</h1>
        <input type="password" value={pin} onChange={e=>setPin(e.target.value)} placeholder="PIN CODE" className="w-full bg-zinc-900 border border-white/10 p-4 text-center text-2xl outline-none focus:border-purple-600" />
        <button className="w-full py-4 bg-white text-black font-bold hover:bg-purple-600 hover:text-white transition-all">ACCESS</button>
      </form>
    </div>
  );

  return (
    <div className="h-screen flex overflow-hidden text-white">
      {/* 側邊欄 */}
      <aside className="w-64 glass-panel border-r border-white/5 bg-[#0a0a0c] flex flex-col">
        <div className="p-8 font-sync border-b border-white/5">
          <h2 className="text-lg font-black tracking-tighter">昭宇 <span className="text-purple-600">STU.</span></h2>
          <p className="text-[9px] text-zinc-600 uppercase mt-1 tracking-widest">Vercel Deploy Ready</p>
        </div>
        <nav className="flex-1 py-6 overflow-y-auto">
          <button onClick={()=>setView('overview')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='overview'?'bg-purple-600/10 border-r-2 border-purple-600':'text-zinc-500 hover:text-white'}`}>01 作品管理</button>
          <button onClick={()=>setView('add')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='add'?'bg-purple-600/10 border-r-2 border-purple-600':'text-zinc-500 hover:text-white'}`}>02 新增作品</button>
          <button onClick={()=>setView('content')} className={`w-full text-left px-8 py-4 text-[10px] font-bold uppercase tracking-widest ${view==='content'?'bg-purple-600/10 border-r-2 border-purple-600':'text-zinc-500 hover:text-white'}`}>03 文案編輯</button>
        </nav>
        <div className="p-6 border-t border-white/5">
          <button onClick={()=>setShowSyncGuide(true)} className="w-full py-3 border border-white/10 text-[9px] font-bold uppercase tracking-widest hover:bg-white/5">如何更新網站?</button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col bg-[#050507] overflow-y-auto p-10 custom-scrollbar">
        {!dirHandle ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <h3 className="font-sync text-xl font-black">等待目錄連線...</h3>
            <button onClick={connectWorkspace} className="px-10 py-4 bg-purple-600 text-white font-bold uppercase tracking-widest text-xs">選取專案資料夾</button>
          </div>
        ) : (
          <div className="max-w-6xl w-full mx-auto">
            {view === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {existingProjects.map(p => (
                  <div key={p.id} className="bg-zinc-900 border border-white/5 p-4 space-y-4 group">
                    <div className="aspect-video w-full overflow-hidden bg-black">
                       <img src={p.imageUrl} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-sm">{p.title_zh}</h4>
                        <p className="text-[10px] text-zinc-500">{p.imageUrl}</p>
                      </div>
                      <button onClick={()=>saveToConstants(existingProjects.filter(i=>i.id!==p.id), siteContent!)} className="text-red-500 text-xs hover:text-red-400">刪除</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {view === 'add' && (
              <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase">作品 ID (例: 02)</label>
                      <input type="text" placeholder="ID" value={newProject.id} onChange={e=>setNewProject({...newProject, id:e.target.value})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-zinc-500 font-bold uppercase">分類</label>
                      <select value={newProject.category} onChange={e=>setNewProject({...newProject, category: e.target.value as Category})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm outline-none">
                        {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="中文標題" value={newProject.title_zh} onChange={e=>setNewProject({...newProject, title_zh:e.target.value})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm" />
                    <input type="text" placeholder="英文標題" value={newProject.title_en} onChange={e=>setNewProject({...newProject, title_en:e.target.value})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm" />
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase">作品圖片 (建議上傳至專案資料夾)</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed border-white/10 rounded-lg p-10 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-500/5 transition-all group ${newProject.imageUrl ? 'border-purple-500/50' : ''}`}
                    >
                      {isUploading ? (
                        <div className="space-y-2">
                          <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                          <p className="text-xs text-zinc-400">正在存入本地目錄...</p>
                        </div>
                      ) : newProject.imageUrl ? (
                        <div className="space-y-4">
                           <img src={newProject.imageUrl} className="max-h-32 mx-auto rounded" />
                           <p className="text-xs text-purple-400 font-mono">{newProject.imageUrl}</p>
                           <p className="text-[9px] text-zinc-500">點擊可更換圖片</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <svg className="w-8 h-8 mx-auto text-zinc-600 group-hover:text-purple-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                          <p className="text-xs text-zinc-400">點擊選取本地圖片</p>
                          <p className="text-[9px] text-zinc-600 uppercase">自動存入 /public/images/</p>
                        </div>
                      )}
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    <div className="flex items-center gap-4">
                       <div className="h-px flex-1 bg-white/5"></div>
                       <span className="text-[9px] text-zinc-600 font-bold uppercase">或使用網址</span>
                       <div className="h-px flex-1 bg-white/5"></div>
                    </div>
                    <input type="text" placeholder="手動輸入圖片網址 (URL)" value={newProject.imageUrl} onChange={e=>setNewProject({...newProject, imageUrl:e.target.value})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm" />
                 </div>

                 <textarea placeholder="作品解說 (中文)" rows={4} value={newProject.description_zh} onChange={e=>setNewProject({...newProject, description_zh:e.target.value})} className="w-full bg-zinc-900 border border-white/10 p-4 text-sm" />
                 
                 <button 
                  onClick={()=>saveToConstants([...existingProjects, newProject as Project], siteContent!)} 
                  disabled={isSaving || !newProject.imageUrl || !newProject.id}
                  className="w-full py-5 bg-purple-600 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all disabled:opacity-50"
                 >
                   {isSaving ? "正在儲存..." : "發布並寫入本地 constants.tsx"}
                 </button>
              </div>
            )}

            {view === 'content' && siteContent && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase">HERO 標題 (ZH)</label>
                    <input type="text" value={siteContent.hero.titleMain_zh} onChange={e=>setSiteContent({...siteContent, hero: {...siteContent.hero, titleMain_zh: e.target.value}})} className="w-full bg-zinc-900 p-4 border border-white/10 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase">HERO TITLE (EN)</label>
                    <input type="text" value={siteContent.hero.titleMain_en} onChange={e=>setSiteContent({...siteContent, hero: {...siteContent.hero, titleMain_en: e.target.value}})} className="w-full bg-zinc-900 p-4 border border-white/10 text-sm" />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] text-zinc-500 font-bold uppercase">關於我圖片 URL</label>
                    <input type="text" value={siteContent.about.imageUrl} onChange={e=>setSiteContent({...siteContent, about: {...siteContent.about, imageUrl: e.target.value}})} className="w-full bg-zinc-900 p-4 border border-white/10 text-sm" />
                </div>
                <button onClick={()=>saveToConstants(existingProjects, siteContent)} className="px-10 py-4 bg-white text-black font-bold uppercase text-xs hover:bg-purple-600 hover:text-white transition-all">儲存文案變更</button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* 同步部署助手彈出視窗 */}
      {showSyncGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141417] border border-purple-500/30 p-10 max-w-xl w-full rounded-2xl shadow-2xl space-y-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="font-sync text-xl font-black">LOCAL UPDATE SUCCESS!</h3>
              <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest">檔案與圖片已成功存入本地專案</p>
            </div>
            
            <div className="space-y-6">
              <p className="text-sm font-bold text-zinc-300">請執行以下一行式指令同步至雲端：</p>
              
              <div className="relative group cursor-pointer" onClick={() => {
                navigator.clipboard.writeText('git add . && git commit -m "update portfolio content" && git push');
                alert("已複製到剪貼簿！");
              }}>
                <div className="bg-black p-5 rounded-lg font-mono text-[12px] text-purple-400 border border-white/5 break-all leading-relaxed hover:border-purple-500/50 transition-colors">
                  git add . && git commit -m "update portfolio content" && git push
                </div>
                <div className="absolute top-2 right-2 flex gap-2">
                   <span className="text-[9px] bg-zinc-800 text-zinc-400 px-2 py-1 rounded border border-white/10">點擊複製</span>
                </div>
              </div>

              <div className="space-y-3 bg-white/5 p-4 rounded-lg">
                <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-widest">同步後：</p>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  Vercel 將自動偵測到新圖片並上線。您的作品路徑將是：<br/>
                  <span className="text-purple-400">jhaoyu.art/images/your-file.jpg</span>
                </p>
              </div>
            </div>

            <button onClick={()=>setShowSyncGuide(false)} className="w-full py-4 bg-purple-600 text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">收工！現在去終端機貼上</button>
          </div>
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<StudioDashboard />);
