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
    <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
        <div>
          <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
            TAKIM ÜYELERİ VE GÖREV DAĞILIMI
          </h3>
          <p className="text-[10px] text-[#737373] font-normal">Takımın aktif rolleri ve katılım raporu</p>
        </div>
        
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-black rounded-lg text-xs font-semibold transition"
        >
          <Plus size={12} />
          <span>Ekle</span>
        </button>
      </div>

      {/* Add New Team Member form */}
      {isAdding && (
        <form onSubmit={handleCreate} className="bg-[#171717] border border-[#262626] p-4 rounded-xl mb-4 space-y-3">
          <p className="text-xs font-bold text-white mb-1 font-mono">YENİ TAKIM ÜYESİ</p>
          
          <div>
            <input
              type="text"
              placeholder="Ad Soyad"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div>
            <input
              type="text"
              placeholder="Görev/Rol (Örn: Geliştirici)"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <div className="flex gap-2">
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as any)}
              className="flex-1 bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-2 py-1 text-xs focus:outline-none"
            >
              <option value="Devam Ediyor">Devam Ediyor</option>
              <option value="Tamamlandı">Tamamlandı</option>
              <option value="Beklemede">Beklemede</option>
            </select>
            
            <button
              type="submit"
              className="px-3 py-1 bg-amber-500 text-black text-xs font-bold rounded-lg hover:bg-amber-400 transition"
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
              className="p-3 bg-[#171717]/40 rounded-xl border border-[#262626] hover:border-[#404040] transition-all flex items-center justify-between gap-3 group/item"
            >
              {isEditing ? (
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded px-2 py-0.5 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full bg-[#0A0A0A] text-[#A3A3A3] border border-[#262626] rounded px-2 py-0.5 text-xs focus:outline-none"
                  />
                  <div className="flex gap-2 text-xs">
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as any)}
                      className="bg-[#0A0A0A] text-white border border-[#262626] rounded px-1.5 py-0.5"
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
                      className="w-24 bg-[#0A0A0A] text-white border border-[#262626] rounded px-1.5 py-0.5"
                    />
                    <button
                      onClick={() => saveEdit(member.id)}
                      className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-2 py-0.5 rounded"
                    >
                      OK
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Index Bullet Number */}
                    <span className="w-5 h-5 flex items-center justify-center font-mono text-[10px] font-bold bg-[#262626]/80 text-[#f59e0b] rounded-full shrink-0">
                      {index + 1}
                    </span>

                    {/* Avatar */}
                    <img
                      src={member.photo}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full bg-[#111111] border border-[#262626] select-none shrink-0"
                    />

                    {/* Member Details */}
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-white block truncate hover:text-[#f59e0b] transition-colors">
                        {member.name}
                      </span>
                      <span className="text-[10px] text-[#737373] font-medium block truncate">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  {/* Status Badges & Controls */}
                  <div className="flex flex-col items-end gap-1.5 shrink-0 text-right">
                    <div className="flex items-center gap-1.5">
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                        member.status === 'Tamamlandı' 
                          ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                          : member.status === 'Devam Ediyor'
                          ? 'bg-amber-500/10 text-[#f59e0b] border border-amber-500/20'
                          : 'bg-zinc-800 text-zinc-400 border border-zinc-700/40'
                      }`}>
                        {member.status.toUpperCase()}
                      </span>
                      
                      {/* Action items shown on hover */}
                      <div className="opacity-0 group-hover/item:opacity-100 flex items-center gap-1 transition-opacity">
                        <button
                          onClick={() => startEdit(member)}
                          className="p-1 hover:bg-[#262626] text-[#A3A3A3] hover:text-white rounded"
                          title="Düzelt"
                        >
                          <Edit2 size={10} />
                        </button>
                        <button
                          onClick={() => onDeleteMember(member.id)}
                          className="p-1 hover:bg-neutral-800 text-[#A3A3A3] hover:text-red-400 rounded"
                          title="Sil"
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>

                    <span className="text-[9px] text-[#525252] font-mono">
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
