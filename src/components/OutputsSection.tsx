import React, { useState } from 'react';
import { ProjectOutput } from '../types';
import { 
  FileText, 
  Plus, 
  ExternalLink, 
  Trash2, 
  Briefcase, 
  CheckCircle, 
  Cpu, 
  Laptop, 
  Image as ImageIcon,
  Play,
  HelpCircle,
  FileArchive
} from 'lucide-react';

interface OutputsSectionProps {
  outputs: ProjectOutput[];
  onAddOutput: (output: Omit<ProjectOutput, 'id'>) => void;
  onDeleteOutput: (id: number) => void;
  teamMembers: string[];
}

export default function OutputsSection({
  outputs,
  onAddOutput,
  onDeleteOutput,
  teamMembers
}: OutputsSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'files' | 'presentation' | 'timeline'>('files');
  const [isAdding, setIsAdding] = useState(false);

  // Form states for custom item creation
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [fileName, setFileName] = useState("");
  const [platformTags, setPlatformTags] = useState("");
  const [type, setType] = useState<'pdf' | 'zip' | 'mp4' | 'link'>('pdf');
  const [description, setDescription] = useState("");

  const tabs = [
    { id: 'all', label: 'Tüm Görevler' },
    { id: 'files', label: 'Dosya Görünümü' },
    { id: 'presentation', label: 'Sunum Akışı' },
    { id: 'timeline', label: 'Zaman Çizelgesi' }
  ];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddOutput({
      title: title.toUpperCase(),
      author: author || teamMembers[0] || "Lider",
      file: fileName || "rapor.pdf",
      platforms: platformTags ? platformTags.split(',').map(p => p.trim()) : ["Figma"],
      type: type,
      description: description || "Projeye ait çıktı belgesi.",
      timeAdded: "Şimdi eklendi"
    });

    setTitle("");
    setAuthor("");
    setFileName("");
    setPlatformTags("");
    setDescription("");
    setIsAdding(false);
  };

  // Helper inside card to render icon based on type
  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf':
        return <FileText className="text-rose-400 group-hover:scale-110 transition-transform" size={18} />;
      case 'zip':
        return <FileArchive className="text-amber-400 group-hover:scale-110 transition-transform" size={18} />;
      case 'mp4':
        return <Play className="text-sky-400 fill-sky-400/20 group-hover:scale-110 transition-transform" size={18} />;
      default:
        return <ExternalLink className="text-indigo-400 group-hover:scale-110 transition-transform" size={18} />;
    }
  };

  const getPlatformColors = (p: string) => {
    const term = p.toLowerCase();
    if (term.includes('chatgpt') || term.includes('openai')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (term.includes('perplexity') || term.includes('scholar')) return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
    if (term.includes('canva') || term.includes('looka')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    if (term.includes('tome') || term.includes('notion')) return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
    if (term.includes('lovable') || term.includes('bolt')) return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    if (term.includes('capcut') || term.includes('pictory')) return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
  };

  // Sub-views rendering
  const renderContentByTab = () => {
    if (activeTab === 'timeline') {
      return (
        <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-12 h-12 rounded-full bg-indigo-500/15 flex items-center justify-center text-indigo-400 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-white">Çıktı Zaman Çizelgesi</h4>
          <p className="text-xs max-w-sm mt-1">
            Çıktılar, teslim tarihlerine göre kronolojik sıralamayla listeleniyor.
          </p>
          <div className="mt-6 flex flex-col gap-4 w-full max-w-md text-left">
            {outputs.map((out, idx) => (
              <div key={idx} className="flex items-start gap-3 relative before:absolute before:left-2 before:top-4 before:bottom-0 before:w-0.5 before:bg-slate-800 last:before:hidden py-1">
                <div className="w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 mt-1 z-10 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-100">{out.title}</span>
                    <span className="text-[9px] text-slate-500 font-mono">{out.timeAdded}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">Sorumlu: {out.author} • Dosya: {out.file}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'presentation') {
      return (
        <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-white">Lider Sunum Akış Sıralaması</h4>
          <p className="text-xs max-w-sm mt-1">
            Bu akış, sunucu modunda slaytların hangi hiyerarşik sırada görüneceğini belirler.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full text-left max-w-xl">
            {outputs.map((out, index) => (
              <div key={out.id} className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-indigo-400 bg-slate-900 w-6 h-6 rounded flex items-center justify-center">{index + 1}</span>
                <div className="min-w-0">
                  <h5 className="text-[11px] font-bold text-slate-100 truncate">{out.title}</h5>
                  <p className="text-[9px] text-slate-400 truncate">{out.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'all') {
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="p-3 font-mono text-[10px] uppercase">Başlık</th>
                <th className="p-3 font-mono text-[10px] uppercase">Geliştirici</th>
                <th className="p-3 font-mono text-[10px] uppercase">Eşli Hizmetler</th>
                <th className="p-3 font-mono text-[10px] uppercase">Dosya</th>
                <th className="p-3 font-mono text-[10px] uppercase text-right">Eylemler</th>
              </tr>
            </thead>
            <tbody>
              {outputs.map((out) => (
                <tr key={out.id} className="border-b border-slate-800/60 hover:bg-slate-800/20 text-slate-200">
                  <td className="p-3 font-bold text-white">{out.title}</td>
                  <td className="p-3">{out.author}</td>
                  <td className="p-3">
                    <div className="flex gap-1.5">
                      {out.platforms.map((p, i) => (
                        <span key={i} className="px-1 text-[9px] bg-slate-800 text-slate-300 border border-slate-700 rounded font-mono">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-slate-400 font-mono text-[11px]">{out.file}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onDeleteOutput(out.id)}
                      className="p-1.5 hover:bg-red-950/20 text-slate-400 hover:text-red-400 rounded-lg transition"
                      title="Çıktıyı Kaldır"
                    >
                      <Trash2 size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // Default File View: 2 - Column Bento Style Grid matched exactly with the photo
    return (
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {outputs.map((out, index) => {
          return (
            <div 
              key={out.id} 
              className="bg-slate-950/40 border border-slate-800 hover:border-slate-700/80 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 group relative"
            >
              {/* Header inside card */}
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold text-indigo-400 font-mono">
                  {index + 1}
                </span>
                <button
                  onClick={() => onDeleteOutput(out.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded transition absolute top-2 right-2"
                  title="Sil"
                >
                  <Trash2 size={12} />
                </button>
              </div>

              {/* Title & Sorumlu */}
              <div className="mt-1">
                <h4 className="text-[11px] font-extrabold text-white tracking-wide uppercase font-display leading-tight truncate">
                  {out.title}
                </h4>
                <p className="text-[10px] text-slate-400 font-normal mt-0.5">
                  {out.author}
                </p>
              </div>

              {/* Central Visual / Graphics based on Type */}
              <div className="my-3.5 bg-slate-900 border border-slate-800/80 rounded-lg p-2.5 h-20 flex flex-col items-center justify-center text-center">
                {out.type === 'pdf' && (
                  <>
                    <FileText size={24} className="text-red-400/80" />
                    <span className="text-[9px] text-slate-500 font-mono mt-1 text-center truncate w-full">{out.file}</span>
                  </>
                )}
                {out.type === 'zip' && (
                  <>
                    <FileArchive size={24} className="text-yellow-400/80" />
                    <span className="text-[9px] text-slate-500 font-mono mt-1 text-center truncate w-full">{out.file}</span>
                  </>
                )}
                {out.type === 'mp4' && (
                  <div className="text-center">
                    <div className="relative inline-block">
                      <Play size={20} className="text-indigo-400 fill-indigo-400/20 mx-auto" />
                      <span className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping pointer-events-none" />
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono block mt-1 truncate w-full">{out.file}</span>
                  </div>
                )}
              </div>

              {/* Footer Part */}
              <div className="space-y-2 border-t border-slate-900 pt-2.5">
                {/* File badge with download trigger simulator */}
                <div 
                  onClick={() => alert(`${out.file} dosyası indiriliyor (Simüle Edilmiştir)`)}
                  className="flex items-center gap-1.5 p-1 bg-slate-900 rounded border border-slate-800/80 hover:border-indigo-500/30 text-[9px] text-slate-300 font-mono cursor-pointer transition"
                >
                  {getFileIcon(out.type)}
                  <span className="truncate flex-1">{out.file}</span>
                </div>

                {/* Platforms Badge matching the exact layout */}
                <div className="flex flex-wrap gap-1">
                  {out.platforms.map((p, i) => (
                    <span 
                      key={i} 
                      className={`px-1.5 py-0.5 text-[8.5px] font-mono font-semibold rounded border ${getPlatformColors(p)}`}
                    >
                      {p}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono">
                  <span>Teslim</span>
                  <span>{out.timeAdded}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl space-y-4">
      {/* Header and Filter Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/60 pb-4">
        <div>
          <h3 className="text-xs font-bold text-slate-100 tracking-wider font-display uppercase">
            TÜM ÇIKTILAR (LİDER PANELİ)
          </h3>
          <p className="text-[10px] text-slate-400 font-normal mt-0.5">Teslim edilen tüm ürünlerin detaylı lider inceleme paneli</p>
        </div>

        <div className="flex items-center gap-2 self-end">
          {/* Tabs switch */}
          <div className="bg-slate-950 p-1 rounded-lg border border-slate-800 flex items-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition whitespace-nowrap"
          >
            <Plus size={13} />
            <span>Yeni İçerik Ekle</span>
          </button>
        </div>
      </div>

      {/* Real addition drawer/form */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-slate-800/80 border border-indigo-500/30 p-5 rounded-2xl space-y-3.5 my-3">
          <h4 className="text-xs font-bold text-white flex items-center gap-2">
            <Plus size={13} className="text-indigo-400" />
            <span>Yeni Proje Çıktısı Kaydı</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Başlık (Rapor Görevi)</label>
              <input
                type="text"
                placeholder="Örn: PROBLEM ANALİZİ"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Teslim Eden Mühendis/Uzman</label>
              <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
              >
                {teamMembers.map((name, i) => (
                  <option key={i} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Dosya Adı & Uzantısı</label>
              <input
                type="text"
                placeholder="Örn: problem-analizi.pdf"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Kullanılan Platformlar (Virgüllü)</label>
              <input
                type="text"
                placeholder="Örn: ChatGPT, Notion"
                value={platformTags}
                onChange={(e) => setPlatformTags(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Dosya Tipi</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white"
              >
                <option value="pdf">PDF Dokümanı</option>
                <option value="zip">ZIP Arşivi</option>
                <option value="mp4">Video (MP4)</option>
                <option value="link">Web Sitesi Bağlantısı</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase font-bold mb-1">Kısa Tanımlama</label>
              <input
                type="text"
                placeholder="Çıktıya dair özet içerik..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3.5 py-1.5 bg-slate-700 hover:bg-slate-600 font-semibold text-slate-200 text-xs rounded-lg transition"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 font-semibold text-white text-xs rounded-lg transition shadow-md shadow-indigo-600/35"
            >
              Çıktıyı Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Main Tab Rendering Block */}
      <div className="bg-slate-950/20 p-2.5 rounded-xl border border-slate-800/80">
        {renderContentByTab()}
      </div>
    </div>
  );
}
