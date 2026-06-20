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
        return 'bg-purple-950/40 border-purple-550/40 text-purple-200';
      case 'general':
        return 'bg-emerald-950/40 border-emerald-550/40 text-emerald-200';
      case 'reminder':
        return 'bg-amber-950/40 border-amber-550/40 text-amber-200';
      default:
        return 'bg-slate-900 border-slate-700 text-slate-200';
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'leader':
        return 'bg-purple-500/20 text-purple-300';
      case 'general':
        return 'bg-emerald-500/20 text-emerald-300';
      case 'reminder':
        return 'bg-amber-500/20 text-amber-300';
      default:
        return 'bg-slate-500/20 text-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. AKTİVİTE AKIŞI matching image */}
      <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Activity size={15} className="text-indigo-400" />
            <h3 className="text-xs font-bold text-slate-100 tracking-wider font-display uppercase">
              AKTİVİTE AKIŞI
            </h3>
          </div>
          <button 
            onClick={onClearActivities}
            className="text-[9px] hover:text-rose-400 text-slate-500 font-mono flex items-center gap-1 transition"
            title="Temizle"
          >
            <RefreshCw size={10} />
            <span>Sıfırla</span>
          </button>
        </div>

        {/* Activity Timeline list */}
        <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
          {activities.length === 0 ? (
            <p className="text-[11px] text-slate-500 text-center py-6">Aktif akış kaydı bulunmuyor.</p>
          ) : (
            activities.map((act) => (
              <div key={act.id} className="flex gap-2.5 items-start group relative">
                {/* User avatar mockup */}
                <img
                  src={act.avatar}
                  alt={act.user}
                  referrerPolicy="no-referrer"
                  className="w-7- h-7 w-7 rounded-full bg-slate-800 shrink-0 border border-slate-700 select-none"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-[11px] font-bold text-slate-200">
                      {act.user}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono shrink-0">
                      {act.relativeTime}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-normal leading-relaxed mt-0.5">
                    {act.text}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. TAKIM NOTLARI matching image */}
      <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <StickyNote size={15} className="text-indigo-400" />
            <h3 className="text-xs font-bold text-slate-100 tracking-wider font-display uppercase">
              TAKIM NOTLARI
            </h3>
          </div>
          <button
            onClick={() => setIsAddingNote(!isAddingNote)}
            className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300 font-bold tracking-tight transition"
          >
            <Plus size={11} />
            <span>Not Ekle</span>
          </button>
        </div>

        {/* Dynamic add note form */}
        {isAddingNote && (
          <form onSubmit={handleAddNoteSubmit} className="bg-slate-800 border border-indigo-500/30 p-3 rounded-lg mb-4 space-y-2">
            <input
              type="text"
              placeholder="Başlık (Örn: Lider Notu)"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white"
              required
            />
            <textarea
              placeholder="Not içeriğini yazın..."
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              rows={2}
              className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white"
              required
            />
            <div className="flex items-center justify-between gap-2 pt-1">
              <select
                value={newNoteType}
                onChange={(e) => setNewNoteType(e.target.value as any)}
                className="bg-slate-900 text-[10px] text-white border border-slate-700 rounded px-1.5 py-0.5"
              >
                <option value="leader">Lider Notu (Mor)</option>
                <option value="general">Genel Not (Yeşil)</option>
                <option value="reminder">Hatırlatma (Turuncu)</option>
              </select>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 font-semibold px-2.5 py-0.5 text-white text-[10px] rounded transition"
              >
                Kaydet
              </button>
            </div>
          </form>
        )}

        {/* Notes listings */}
        <div className="space-y-3">
          {notes.map((note) => (
            <div 
              key={note.id}
              className={`p-3.5 rounded-xl border relative group transition-colors ${getNoteBgColor(note.type)}`}
            >
              <button
                onClick={() => onDeleteNote(note.id)}
                className="opacity-0 group-hover:opacity-100 absolute top-2 right-2 p-0.5 rounded text-slate-500 hover:text-red-400 hover:bg-slate-900/40 transition"
                title="Sıfırla"
              >
                <Trash2 size={11} />
              </button>

              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 text-[8.5px] font-bold rounded-md font-mono ${getBadgeColor(note.type)}`}>
                  {note.title}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">
                  {note.date}
                </span>
              </div>

              <p className="text-[10px] font-normal leading-relaxed text-slate-300 mt-2 select-text">
                {note.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
