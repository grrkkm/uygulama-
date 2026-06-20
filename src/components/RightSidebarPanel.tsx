import React, { useState } from 'react';
import { ActivityLog, TeamNote } from '../types';
import { Plus, Trash2, StickyNote, Activity, RefreshCw } from 'lucide-react';

interface RightSidebarProps {
  activities: ActivityLog[];
  notes: TeamNote[];
  onAddNote: (note: Omit<TeamNote, 'id'>) => void;
  onDeleteNote: (id: number) => void;
  onClearActivities: () => void;
}

export default function RightSidebarPanel({
  activities,
  notes,
  onAddNote,
  onDeleteNote,
  onClearActivities
}: RightSidebarProps) {
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState("Lider Notu");
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteType, setNewNoteType] = useState<'leader' | 'general' | 'reminder'>('leader');

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    onAddNote({
      title: newNoteTitle,
      text: newNoteText,
      date: new Date().toLocaleDateString('tr-TR'),
      type: newNoteType
    });

    setNewNoteText("");
    setIsAddingNote(false);
  };

  const getNoteBgColor = (type: string) => {
    switch (type) {
      case 'leader':
        return 'bg-[#150f1f]/80 border-purple-900/30 text-purple-200';
      case 'general':
        return 'bg-[#0b1712]/80 border-emerald-900/30 text-emerald-200';
      case 'reminder':
        return 'bg-[#1d1209]/80 border-amber-950/40 text-amber-200';
      default:
        return 'bg-[#171717] border-[#262626] text-[#E0E0E0]';
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'leader':
        return 'bg-purple-500/10 text-purple-300 border border-purple-500/20';
      case 'general':
        return 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20';
      case 'reminder':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      default:
        return 'bg-[#262626] text-[#A3A3A3] border border-[#404040]/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. AKTİVİTE AKIŞI matching image */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col">
        <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-amber-500" />
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              AKTİVİTE AKIŞI
            </h3>
          </div>
          <button 
            onClick={onClearActivities}
            className="text-[9px] hover:text-red-400 text-[#737373] font-mono flex items-center gap-1 transition-colors"
            title="Temizle"
          >
            <RefreshCw size={10} />
            <span>Sıfırla</span>
          </button>
        </div>

        {/* Activity Timeline list */}
        <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
          {activities.length === 0 ? (
            <p className="text-[11px] text-[#525252] text-center py-6 font-mono">Aktif akış kaydı bulunmuyor.</p>
          ) : (
            activities.map((act) => (
              <div key={act.id} className="flex gap-2.5 items-start group relative">
                {/* User avatar mockup */}
                <img
                  src={act.avatar}
                  alt={act.user}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full bg-[#171717] shrink-0 border border-[#262626] select-none"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-[11px] font-bold text-white hover:text-amber-500 transition-colors">
                      {act.user}
                    </span>
                    <span className="text-[9px] text-[#525252] font-mono shrink-0">
                      {act.relativeTime}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#A3A3A3] font-normal leading-relaxed mt-0.5">
                    {act.text}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. TAKIM NOTLARI matching image */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col">
        <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <StickyNote size={14} className="text-amber-500" />
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              TAKIM NOTLARI
            </h3>
          </div>
          <button
            onClick={() => setIsAddingNote(!isAddingNote)}
            className="flex items-center gap-1 text-[10px] text-amber-500 hover:text-amber-400 font-bold tracking-tight transition"
          >
            <Plus size={11} />
            <span>Not Ekle</span>
          </button>
        </div>

        {/* Dynamic add note form */}
        {isAddingNote && (
          <form onSubmit={handleAddNoteSubmit} className="bg-[#171717] border border-[#262626] p-3 rounded-lg mb-4 space-y-2">
            <input
              type="text"
              placeholder="Başlık (Örn: Lider Notu)"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
              required
            />
            <textarea
              placeholder="Not içeriğini yazın..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              rows={2}
              className="w-full bg-[#0A0A0A] border border-[#262626] rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-amber-500"
              required
            />
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#262626]/40">
              <select
                value={newNoteType}
                onChange={(e) => setNewNoteType(e.target.value as any)}
                className="bg-[#0A0A0A] text-[10px] text-white border border-[#262626] rounded px-1.5 py-0.5 focus:outline-none"
              >
                <option value="leader">Lider Notu (Mor)</option>
                <option value="general">Genel Not (Yeşil)</option>
                <option value="reminder">Hatırlatma (Turuncu)</option>
              </select>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 font-bold px-2.5 py-1 text-black text-[10px] rounded transition"
              >
                KAYDET
              </button>
            </div>
          </form>
        )}

        {/* Notes listings */}
        <div className="space-y-3">
          {notes.map((note) => (
            <div 
              key={note.id}
              className={`p-3.5 rounded-xl border relative group transition-all duration-200 ${getNoteBgColor(note.type)}`}
            >
              <button
                onClick={() => onDeleteNote(note.id)}
                className="opacity-0 group-hover:opacity-100 absolute top-2.5 right-2.5 p-0.5 rounded text-[#737373] hover:text-red-400 hover:bg-black/30 transition-all"
                title="Sıfırla"
              >
                <Trash2 size={11} />
              </button>

              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 text-[8.5px] font-bold rounded font-mono ${getBadgeColor(note.type)}`}>
                  {note.title.toUpperCase()}
                </span>
                <span className="text-[9px] text-[#737373] font-mono">
                  {note.date}
                </span>
              </div>

              <p className="text-[10px] font-normal leading-relaxed text-[#D4D4D4] mt-2 select-text">
                {note.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
