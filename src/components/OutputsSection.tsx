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
  FileArchive,
  Presentation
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
  const [type, setType] = useState<'pdf' | 'zip' | 'mp4' | 'link' | 'pptx'>('pdf');
  const [description, setDescription] = useState("");
  const [fileData, setFileData] = useState<string>("");
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);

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
      timeAdded: "Şimdi eklendi",
      fileData: fileData || undefined
    });

    setTitle("");
    setAuthor("");
    setFileName("");
    setPlatformTags("");
    setDescription("");
    setFileData("");
    setIsAdding(false);
  };

  const handleDownloadFile = (out: ProjectOutput) => {
    if (out.fileData) {
      const link = document.createElement('a');
      link.href = out.fileData;
      link.download = out.file;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Simulate standard file download with rich content
      const fakeContent = `Nova Lider Paneli - Çıktı Belgesi\n=========================\nBaşlık: ${out.title}\nSorumlu: ${out.author}\nDosya: ${out.file}\nPlatformlar: ${out.platforms.join(', ')}\nTanım: ${out.description}\nTarih: ${out.timeAdded || '20.05.2024'}`;
      const blob = new Blob([fakeContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = out.file.endsWith('.pdf') || out.file.endsWith('.zip') || out.file.endsWith('.mp4') || out.file.endsWith('.pptx') 
        ? out.file 
        : `${out.file}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setTitle(file.name.split('.')[0].replace(/[-_]/g, ' ').toUpperCase());
    setFileName(file.name);
    
    // Auto-detect type based on extension
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (extension === 'pdf') {
      setType('pdf');
    } else if (extension === 'pptx' || extension === 'ppt') {
      setType('pptx');
    } else if (extension === 'zip' || extension === 'rar' || extension === 'tar' || extension === 'gz') {
      setType('zip');
    } else if (extension === 'mp4' || extension === 'mov' || extension === 'avi' || extension === 'mkv') {
      setType('mp4');
    } else {
      setType('link');
    }

    const reader = new FileReader();
    reader.onloadstart = () => setUploadProgress(10);
    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        setUploadProgress(Math.round((event.loaded / event.total) * 80) + 10);
      }
    };
    reader.onload = (uploadEvent) => {
      setFileData(uploadEvent.target?.result as string);
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(0), 1000);
    };
    reader.readAsDataURL(file);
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
      case 'pptx':
        return <Presentation className="text-amber-500 group-hover:scale-110 transition-transform" size={18} />;
      default:
        return <ExternalLink className="text-indigo-400 group-hover:scale-110 transition-transform" size={18} />;
    }
  };

  const getPlatformColors = (p: string) => {
    return 'bg-[#171717] text-amber-500 border-[#262626]';
  };

  // Sub-views rendering
  const renderContentByTab = () => {
    if (activeTab === 'timeline') {
      return (
        <div className="p-8 text-center text-[#A3A3A3] flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-12 h-12 rounded-full bg-[#171717] border border-[#262626] flex items-center justify-center text-amber-500 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-white">Çıktı Zaman Çizelgesi</h4>
          <p className="text-xs max-w-sm mt-1">
            Çıktılar, teslim tarihlerine göre kronolojik sıralamayla listeleniyor.
          </p>
          <div className="mt-6 flex flex-col gap-4 w-full max-w-md text-left">
            {outputs.map((out, idx) => (
              <div key={idx} className="flex items-start gap-3 relative before:absolute before:left-2 before:top-4 before:bottom-0 before:w-0.5 before:bg-[#262626] last:before:hidden py-1">
                <div className="w-4 h-4 rounded-full bg-amber-500 border-4 border-[#0A0A0A] mt-1 z-10 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.3)]" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-white font-serif italic">{out.title}</span>
                    <span className="text-[9px] text-[#737373] font-mono">{out.timeAdded}</span>
                  </div>
                  <p className="text-[10px] text-[#A3A3A3] mt-0.5">Sorumlu: {out.author} • Dosya: {out.file}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'presentation') {
      return (
        <div className="p-8 text-center text-[#A3A3A3] flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-12 h-12 rounded-full bg-[#171717] border border-[#262626] flex items-center justify-center text-amber-500 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-white">Lider Sunum Akış Sıralaması</h4>
          <p className="text-xs max-w-sm mt-1">
            Bu akış, sunucu modunda slaytların hangi hiyerarşik sırada görüneceğini belirler.
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 w-full text-left max-w-xl">
            {outputs.map((out, index) => (
              <div key={out.id} className="p-2.5 bg-[#171717]/40 border border-[#262626] rounded-lg flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-500 bg-[#0A0A0A] w-6 h-6 rounded flex items-center justify-center border border-[#262626]">{index + 1}</span>
                <div className="min-w-0">
                  <h5 className="text-[11px] font-bold text-white truncate font-serif italic">{out.title}</h5>
                  <p className="text-[9px] text-[#737373] truncate font-mono">{out.author}</p>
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
              <tr className="border-b border-[#262626] text-[#737373] font-semibold">
                <th className="p-3 font-mono text-[10px] uppercase">Başlık</th>
                <th className="p-3 font-mono text-[10px] uppercase">Geliştirici</th>
                <th className="p-3 font-mono text-[10px] uppercase">Eşli Hizmetler</th>
                <th className="p-3 font-mono text-[10px] uppercase">Dosya</th>
                <th className="p-3 font-mono text-[10px] uppercase text-right">Eylemler</th>
              </tr>
            </thead>
            <tbody>
              {outputs.map((out) => (
                <tr key={out.id} className="border-b border-[#262626]/50 hover:bg-[#171717]/40 text-[#E0E0E0] transition-colors">
                  <td className="p-3 font-serif italic text-white">{out.title}</td>
                  <td className="p-3">{out.author}</td>
                  <td className="p-3">
                    <div className="flex gap-1.5">
                      {out.platforms.map((p, i) => (
                        <span key={i} className="px-1.5 py-0.5 text-[9px] bg-[#171717] text-amber-500 border border-[#262626] rounded font-mono">
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 text-[#A3A3A3] font-mono text-[11px]">{out.file}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onDeleteOutput(out.id)}
                      className="p-1.5 hover:bg-neutral-800 text-[#A3A3A3] hover:text-red-400 rounded-lg transition"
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {outputs.map((out, index) => {
          return (
            <div 
              key={out.id} 
              className="bg-[#171717]/40 border border-[#262626] hover:border-amber-500/25 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] group relative"
            >
              {/* Header inside card */}
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold text-amber-500 font-mono">
                  {index + 1}
                </span>
                <button
                  onClick={() => onDeleteOutput(out.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#111111] text-slate-400 hover:text-red-400 rounded transition absolute top-2 right-2"
                  title="Sil"
                >
                  <Trash2 size={11} />
                </button>
              </div>

              {/* Title & Sorumlu */}
              <div className="mt-1">
                <h4 className="text-[11px] font-bold text-white tracking-wide uppercase font-serif italic leading-tight truncate">
                  {out.title}
                </h4>
                <p className="text-[10px] text-[#737373] font-normal mt-0.5">
                  {out.author}
                </p>
              </div>

              {/* Central Visual / Graphics based on Type */}
              <div className="my-3.5 bg-[#0A0A0A] border border-[#262626] rounded-lg p-2.5 h-20 flex flex-col items-center justify-center text-center">
                {out.type === 'pdf' && (
                  <>
                    <FileText size={20} className="text-amber-500" />
                    <span className="text-[9px] text-[#525252] font-mono mt-1 text-center truncate w-full">{out.file}</span>
                  </>
                )}
                {out.type === 'pptx' && (
                  <>
                    <Presentation size={20} className="text-amber-500 animate-pulse" />
                    <span className="text-[9px] text-amber-500/80 font-mono mt-1 text-center truncate w-full">PPTX SUNUMU</span>
                  </>
                )}
                {out.type === 'zip' && (
                  <>
                    <FileArchive size={20} className="text-amber-500" />
                    <span className="text-[9px] text-[#525252] font-mono mt-1 text-center truncate w-full">{out.file}</span>
                  </>
                )}
                {out.type === 'mp4' && (
                  <div className="text-center">
                    <div className="relative inline-block">
                      <Play size={16} className="text-amber-500 mx-auto" />
                    </div>
                    <span className="text-[9px] text-[#525252] font-mono block mt-1 truncate w-full">{out.file}</span>
                  </div>
                )}
              </div>

              {/* Footer Part */}
              <div className="space-y-2 border-t border-[#262626] pt-2.5">
                {/* File badge with download trigger simulator */}
                <div 
                  onClick={() => handleDownloadFile(out)}
                  className="flex items-center gap-1.5 p-1 bg-[#0A0A0A] rounded border border-[#262626] hover:border-amber-500/20 text-[9px] text-[#cbd5e1] font-mono cursor-pointer transition"
                >
                  {getFileIcon(out.type)}
                  <span className="truncate flex-1 text-white">{out.file}</span>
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

                <div className="flex items-center justify-between text-[9px] text-[#525252] font-mono">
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
    <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl space-y-4">
      {/* Header and Filter Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
        <div>
          <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
            TÜM ÇIKTILAR (LİDER PANELİ)
          </h3>
          <p className="text-[10px] text-[#737373] font-normal mt-0.5">Teslim edilen tüm ürünlerin detaylı lider inceleme paneli</p>
        </div>

        <div className="flex items-center gap-2 self-end">
          {/* Tabs switch */}
          <div className="bg-[#0A0A0A] p-0.5 rounded-lg border border-[#262626] flex items-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-2.5 py-1 rounded text-[10px] font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#171717] text-white border border-[#262626] shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-lg text-xs font-semibold font-mono transition whitespace-nowrap"
          >
            <Plus size={13} />
            <span>YENİ ÇIKTI</span>
          </button>
        </div>
      </div>

      {/* Real addition drawer/form */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-[#171717] border border-[#262626] p-5 rounded-2xl space-y-3.5 my-3">
          <h4 className="text-xs font-bold text-white flex items-center gap-2 font-mono">
            <Plus size={13} className="text-amber-500" />
            <span>YENİ PROJE ÇIKTISI BAŞLAT</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Başlık (Rapor Görevi)</label>
              <input
                type="text"
                placeholder="Örn: PROBLEM ANALİZİ"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Teslim Eden Mühendis/Uzman</label>
              <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              >
                {teamMembers.map((name, i) => (
                  <option key={i} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Dosya Adı & Uzantısı</label>
              <input
                type="text"
                placeholder="Örn: problem-analizi.pdf"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Kullanılan Platformlar (Virgüllü)</label>
              <input
                type="text"
                placeholder="Örn: ChatGPT, Notion"
                value={platformTags}
                onChange={(e) => setPlatformTags(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Dosya Tipi</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
              >
                <option value="pdf">PDF Dokümanı</option>
                <option value="pptx">PowerPoint Sunumu (PPTX)</option>
                <option value="zip">ZIP Arşivi</option>
                <option value="mp4">Video (MP4)</option>
                <option value="link">Web Sitesi Bağlantısı</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Kısa Tanımlama</label>
              <input
                type="text"
                placeholder="Çıktıya dair özet içerik..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-[#262626] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1">Belge Karşıya Yükle (Gerçek Slayt veya Doküman Seçin)</label>
              <div 
                onDragOver={(e) => { e.preventDefault(); setIsDraggingFile(true); }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) processFile(file);
                }}
                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  isDraggingFile 
                    ? 'border-amber-500 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.05)]' 
                    : 'border-[#262626] hover:border-amber-500/20 bg-[#0A0A0A]'
                }`}
              >
                <input 
                  type="file" 
                  id="real-file-upload" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
                <label htmlFor="real-file-upload" className="cursor-pointer w-full h-full flex flex-col items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-amber-500/60 mb-2 group-hover:text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="text-xs text-slate-300 font-semibold font-mono">GERÇEK DOKÜMANI SÜRÜKLEYİN VEYA SEÇİN</span>
                  <span className="text-[10px] text-[#737373] mt-1">.pdf, .pptx, .zip, .mp4, .ppt formatlı yerel dökümanları ekleyip daha sonra indirebilirsiniz.</span>
                </label>
                {uploadProgress > 0 && (
                  <div className="w-full max-w-xs mt-3 bg-[#111111] rounded-full h-1 overflow-hidden border border-[#262626]">
                    <div className="bg-amber-500 h-full transition-all duration-200" style={{ width: `${uploadProgress}%` }} />
                  </div>
                )}
                {fileData && (
                  <div className="mt-2 text-[10px] text-amber-500 font-mono flex items-center justify-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded">
                    <span>✓ Dosya başarıyla yüklendi: {fileName}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 font-semibold text-white text-xs rounded-lg transition border border-[#262626] font-mono"
            >
              İPTAL
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 font-bold text-black text-xs rounded-lg transition font-mono"
            >
              ÇIKTIYI KAYDET
            </button>
          </div>
        </form>
      )}

      {/* Main Tab Rendering Block */}
      <div className="bg-[#0A0A0A]/40 p-2.5 rounded-xl border border-[#262626]">
        {renderContentByTab()}
      </div>
    </div>
  );
}
