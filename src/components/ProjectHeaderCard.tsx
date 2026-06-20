import React, { useState } from 'react';
import { Edit2, Check, X, ShieldAlert } from 'lucide-react';

interface ProjectHeaderProps {
  name: string;
  description: string;
  tags: string[];
  onSave: (newName: string, newDesc: string, newTags: string[]) => void;
  siteIconText?: string;
  brandColorTheme?: string;
}

export default function ProjectHeaderCard({ 
  name, 
  description, 
  tags, 
  onSave,
  siteIconText = "AI",
  brandColorTheme = "amber"
}: ProjectHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(name);
  const [editedDesc, setEditedDesc] = useState(description);
  const [editedTagsString, setEditedTagsString] = useState(tags.join(', '));

  const handleSave = () => {
    const parsedTags = editedTagsString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0)
      .map(t => t.startsWith('#') ? t : `#${t}`);
    onSave(editedName, editedDesc, parsedTags);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(name);
    setEditedDesc(description);
    setEditedTagsString(tags.join(', '));
    setIsEditing(false);
  };

  const getAccentClass = (theme: string) => {
    switch (theme) {
      case 'cyan': return 'text-cyan-500 border-cyan-500/25';
      case 'emerald': return 'text-emerald-500 border-emerald-500/25';
      case 'rose': return 'text-rose-500 border-rose-500/25';
      case 'purple': return 'text-purple-500 border-purple-500/25';
      default: return 'text-amber-500 border-amber-500/25';
    }
  };

  const accentClass = getAccentClass(brandColorTheme);

  return (
    <div className="bg-[#111111] p-6 rounded-2xl border border-[#262626] shadow-xl flex items-start gap-4">
      {/* Brand Icon Holder */}
      <div className={`w-14 h-14 bg-[#171717]/60 border ${accentClass} rounded-2xl flex items-center justify-center font-serif text-2xl font-bold italic tracking-wider shrink-0 shadow-lg`}>
        {siteIconText}
      </div>

      {/* Title & Description Column */}
      <div className="flex-1">
        {isEditing ? (
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] uppercase font-bold text-[#737373] font-mono mb-1">
                Proje Adı
              </label>
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full bg-[#171717] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-[#737373] font-mono mb-1">
                Proje Açıklaması
              </label>
              <textarea
                value={editedDesc}
                onChange={(e) => setEditedDesc(e.target.value)}
                rows={2}
                className="w-full bg-[#171717] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-[#f59e0b]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-[#737373] font-mono mb-1">
                Etiketler (Virgülle ayırın)
              </label>
              <input
                type="text"
                value={editedTagsString}
                onChange={(e) => setEditedTagsString(e.target.value)}
                className="w-full bg-[#171717] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-[#f59e0b]"
                placeholder="AI, Kariyer, Web"
              />
            </div>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-lg text-xs font-semibold transition font-mono"
              >
                <Check size={14} />
                <span>KAYDET</span>
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#171717] hover:bg-zinc-800 text-white rounded-lg text-xs font-semibold transition border border-[#262626] font-mono"
              >
                <X size={14} />
                <span>İPTAL</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-serif italic text-white tracking-tight">
                {name}
              </h2>
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 hover:bg-[#171717] text-[#A3A3A3] hover:text-white rounded-lg transition-transform hover:scale-105"
                title="Projeyi Düzenle"
              >
                <Edit2 size={13} />
              </button>
            </div>

            <p className="text-xs text-[#A3A3A3] font-normal mt-1 border-b border-dashed border-[#262626] pb-3 leading-relaxed">
              {description}
            </p>

            {/* Tags list */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="px-2 py-0.5 text-[10px] bg-[#171717] border border-[#262626] text-[#A3A3A3] hover:text-amber-500 hover:border-amber-500/30 font-medium font-mono rounded-md transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
