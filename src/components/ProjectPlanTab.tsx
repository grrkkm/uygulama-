import React, { useState } from 'react';
import { TaskItem, TeamMember } from '../types';
import { CheckSquare, Square, Calendar, Plus, Trash2, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ProjectPlanProps {
  tasks: TaskItem[];
  members: TeamMember[];
  onAddTask: (task: Omit<TaskItem, 'id'>) => void;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
}

export default function ProjectPlanTab({
  tasks,
  members,
  onAddTask,
  onToggleTask,
  onDeleteTask
}: ProjectPlanProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [dueDate, setDueDate] = useState("20.05.2024");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title: title,
      assignedTo: assignedTo || (members[0]?.name) || "Lider",
      completed: false,
      dueDate: dueDate || "20.05.2024"
    });

    setTitle("");
    setIsAdding(false);
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progressPercent = tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="space-y-6">
      
      {/* 1. Statistics Cards header for Plan */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-[#111111] p-4 rounded-xl border border-[#262626] shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#737373] font-mono uppercase font-bold">Toplam Görev</span>
            <span className="text-xl font-bold font-mono text-white block mt-1">{tasks.length} Adet</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
            <CheckSquare size={18} />
          </div>
        </div>

        <div className="bg-[#111111] p-4 rounded-xl border border-[#262626] shadow flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#737373] font-mono uppercase font-bold">Tamamlanan</span>
            <span className="text-xl font-bold font-mono text-amber-500 block mt-1">{completedCount} Adet</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
            <CheckCircle2 size={18} />
          </div>
        </div>

        <div className="bg-[#111111] p-4 rounded-xl border border-[#262626] shadow flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#737373] font-mono uppercase font-bold">Görev Başarı Oranı</span>
            <span className="text-xs font-mono font-bold text-white">%{Math.round(progressPercent)}</span>
          </div>
          <div className="w-full bg-[#0A0A0A] border border-[#262626]/40 rounded-full h-1.5 mt-2 overflow-hidden">
            <div 
              className="bg-amber-500 h-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

      </div>

      {/* 2. Main Tasks Management Arena */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl space-y-4">
        
        <div className="flex items-center justify-between border-b border-[#262626]/60 pb-3">
          <div>
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              PROJE PLANI VE GÖREV LİSTESİ
            </h3>
            <p className="text-[10px] text-[#737373] font-normal mt-0.5">Yönetici paneli üzerinden görev dağılımlarını kontrol edin</p>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-lg text-xs font-bold transition-all font-mono"
          >
            <Plus size={13} />
            <span>Yeni Görev Ekle</span>
          </button>
        </div>

        {/* Task formulation drawer */}
        {isAdding && (
          <form onSubmit={handleSubmit} className="bg-[#171717] border border-[#262626] p-4 rounded-xl space-y-3">
            <p className="text-xs font-bold text-white font-mono">YENİ GÖREV FORMU</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <input
                  type="text"
                  placeholder="Görev Başlığı"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="">Atanan Kişi Seçin</option>
                  {members.map(m => (
                    <option key={m.id} value={m.name}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Teslim Tarihi (Örn: 20.05.2024)"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="bg-[#262626] hover:bg-[#404040] text-slate-200 text-xs px-3 py-1.5 rounded-lg font-mono transition"
              >
                İptal
              </button>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs px-4 py-1.5 rounded-lg font-mono transition shadow-md shadow-amber-500/10"
              >
                Oluştur
              </button>
            </div>
          </form>
        )}

        {/* Real-time Checklist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 group ${
                task.completed 
                  ? 'bg-[#0A0A0A]/40 border-[#262626]/60 opacity-80' 
                  : 'bg-[#0A0A0A] border-[#262626] hover:border-[#404040]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Active Checkbox toggle matching real-time feeling */}
                <button
                  onClick={() => onToggleTask(task.id)}
                  className="text-slate-400 hover:text-amber-500 transition"
                >
                  {task.completed ? (
                    <CheckCircle2 size={18} className="text-amber-500 fill-amber-500/10" />
                  ) : (
                    <Square size={18} className="text-[#525252]" />
                  )}
                </button>

                <div className="min-w-0">
                  <span className={`text-[11.5px] font-bold block truncate transition-all ${
                    task.completed 
                      ? 'text-[#525252] line-through' 
                      : 'text-[#E0E0E0] hover:text-amber-500'
                  }`}>
                    {task.title}
                  </span>
                  <span className="text-[10px] text-[#737373] block truncate">
                    Sorumlu: {task.assignedTo}
                  </span>
                </div>
              </div>

              {/* Deadline & Erasers */}
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-[9px] font-mono text-amber-500 bg-[#171717] border border-[#262626] px-1.5 py-0.5 rounded">
                  S.T: {task.dueDate}
                </span>

                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#262626] text-[#737373] hover:text-red-500 rounded-md transition"
                  title="Görevi Sil"
                >
                  <Trash2 size={11} />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
