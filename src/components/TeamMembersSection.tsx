import React, { useState } from 'react';
import { TeamMember } from '../types';
import { UserPlus, Edit2, Check, UserMinus, Plus, Trash2 } from 'lucide-react';

interface TeamMembersSectionProps {
  members: TeamMember[];
  onAddMember: (member: Omit<TeamMember, 'id'>) => void;
  onUpdateMember: (id: number, updatedFields: Partial<TeamMember>) => void;
  onDeleteMember: (id: number) => void;
}

export default function TeamMembersSection({
  members,
  onAddMember,
  onUpdateMember,
  onDeleteMember
}: TeamMembersSectionProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // New form fields
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newStatus, setNewStatus] = useState<'Tamamlandı' | 'Devam Ediyor' | 'Beklemede'>("Devam Ediyor");

  // Edit fields
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState("");
  const [editStatus, setEditStatus] = useState<'Tamamlandı' | 'Devam Ediyor' | 'Beklemede'>("Tamamlandı");
  const [editDate, setEditDate] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newRole.trim()) return;

    onAddMember({
      name: newName,
      role: newRole,
      photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(newName)}`,
      status: newStatus,
      lastDeliveryDate: newStatus === "Tamamlandı" ? "Bugün" : "Belirtilmedi",
      tasksCompleted: newStatus === "Tamamlandı" ? 1 : 0,
      totalTasks: 1
    });

    setNewName("");
    setNewRole("");
    setNewStatus("Devam Ediyor");
    setIsAdding(false);
  };

  const startEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setEditName(member.name);
    setEditRole(member.role);
    setEditStatus(member.status);
    setEditDate(member.lastDeliveryDate);
  };

  const saveEdit = (id: number) => {
    onUpdateMember(id, {
      name: editName,
      role: editRole,
      status: editStatus,
      lastDeliveryDate: editDate
    });
    setEditingId(null);
  };

  return (
    <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 backdrop-blur-sm shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div>
          <h3 className="text-xs font-bold text-slate-100 tracking-wider font-display uppercase">
            TAKIM ÜYELERİ VE GÖREV DAĞILIMI
          </h3>
          <p className="text-[10px] text-slate-400 font-normal">Takımın aktif rolleri ve katılım raporu</p>
        </div>
        
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
        >
          <Plus size={12} />
          <span>Ekle</span>
        </button>
      </div>

      {/* Add New Team Member form */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-slate-800/80 border border-indigo-500/30 p-4 rounded-xl mb-4 space-y-3">
          <p className="text-xs font-bold text-white mb-1">Yeni Takım Üyesi</p>
          
          <div>
            <input
              type="text"
              placeholder="Ad Soyad"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Görev/Rol (Örn: Geliştirici)"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          <div className="flex gap-2">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as any)}
              className="flex-1 bg-slate-900 text-white border border-slate-700 rounded-lg px-2 py-1 text-xs focus:outline-none"
            >
              <option value="Devam Ediyor">Devam Ediyor</option>
              <option value="Tamamlandı">Tamamlandı</option>
              <option value="Beklemede">Beklemede</option>
            </select>
            
            <button
              type="submit"
              className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-500 transition"
            >
              Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Members Scroll list */}
      <div className="space-y-2.5 overflow-y-auto max-h-[580px] pr-1">
        {members.map((member, index) => {
          const isEditing = editingId === member.id;

          return (
            <div 
              key={member.id} 
              className="p-3 bg-slate-950/40 rounded-xl border border-slate-800 hover:border-slate-700/80 transition-all flex items-center justify-between gap-3 group/item"
            >
              {isEditing ? (
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-slate-800 text-white border border-slate-600 rounded px-2 py-0.5 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full bg-slate-800 text-slate-300 border border-slate-600 rounded px-2 py-0.5 text-xs focus:outline-none"
                  />
                  <div className="flex gap-2 text-xs">
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as any)}
                      className="bg-slate-800 text-white border border-slate-600 rounded px-1.5 py-0.5"
                    >
                      <option value="Tamamlandı">Tamamlandı</option>
                      <option value="Devam Ediyor">Devam Ediyor</option>
                      <option value="Beklemede">Beklemede</option>
                    </select>
                    <input
                      type="text"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      placeholder="Son Teslim"
                      className="w-24 bg-slate-800 text-white border border-slate-600 rounded px-1.5 py-0.5"
                    />
                    <button
                      onClick={() => saveEdit(member.id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white px-2 py-0.5 rounded"
                    >
                      OK
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Index Bullet Number */}
                    <span className="w-5 h-5 flex items-center justify-center font-mono text-[11px] font-bold bg-slate-800 text-indigo-400 rounded-full shrink-0">
                      {index + 1}
                    </span>

                    {/* Avatar */}
                    <img
                      src={member.photo}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 select-none shrink-0"
                    />

                    {/* Member Details */}
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-100 block truncate hover:text-indigo-300 transition-colors">
                        {member.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium block truncate">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  {/* Status Badges & Controls */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0 text-right">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-1.5 py-0.5 text-[9px] font-bold rounded-md ${
                        member.status === 'Tamamlandı' 
                          ? 'bg-emerald-500/10 text-emerald-400' 
                          : member.status === 'Devam Ediyor'
                          ? 'bg-indigo-500/10 text-indigo-400'
                          : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        {member.status}
                      </span>
                      
                      {/* Action items shown on hover */}
                      <div className="opacity-0 group-hover/item:opacity-100 flex items-center gap-1 transition-opacity">
                        <button
                          onClick={() => startEdit(member)}
                          className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
                          title="Düzelt"
                        >
                          <Edit2 size={10} />
                        </button>
                        <button
                          onClick={() => onDeleteMember(member.id)}
                          className="p-1 hover:bg-red-950/40 text-slate-400 hover:text-red-400 rounded"
                          title="Sil"
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>

                    <span className="text-[9px] text-slate-500 font-mono">
                      S.T: {member.lastDeliveryDate}
                    </span>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
