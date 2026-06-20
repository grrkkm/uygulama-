import React from 'react';
import { 
  Home, 
  Users, 
  CheckSquare, 
  FolderOpen, 
  Calendar, 
  BarChart2, 
  Presentation, 
  Settings, 
  Terminal,
  Activity,
  Award
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  completionRate: number;
  completedTasksCount: number;
  totalTasksCount: number;
  isSimulating: boolean;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  completionRate,
  completedTasksCount,
  totalTasksCount,
  isSimulating
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard', name: 'Ana Sayfa', icon: Home },
    { id: 'team', name: 'Takım Üyeleri ve Dağılımı', icon: Users },
    { id: 'tasks', name: 'Görevler & Proje Planı', icon: CheckSquare },
    { id: 'outputs', name: 'Tüm Çıktılar', icon: FolderOpen },
    { id: 'presentation', name: 'Sunum Modu', icon: Presentation },
    { id: 'realtime', name: 'Canlı Kontrol Paneli', icon: Activity },
  ];

  return (
    <aside className="w-64 bg-[#0c1329] text-slate-300 flex flex-col justify-between h-screen fixed top-0 left-0 border-r border-[#1e2946] shadow-xl z-30">
      {/* Brand Logotype */}
      <div className="p-6 border-b border-[#1e2946] flex items-center gap-3">
        <div className="p-2 bg-indigo-600 rounded-lg text-white animate-pulse">
          <Terminal size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-white tracking-wider flex items-center gap-1 font-display">
            AI GİRİŞİM
          </h1>
          <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
            TAKIM LİDERİ PANELİ
          </p>
        </div>
      </div>

      {/* Menu Options */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <p className="text-[10px] uppercase font-semibold text-slate-500 font-mono tracking-wider px-3 mb-2">
          Gezinti Menüsü
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 text-left ${
                isActive 
                  ? 'bg-indigo-600/90 text-white shadow-lg shadow-indigo-600/20 translate-x-1' 
                  : 'hover:bg-slate-800/50 hover:text-white text-slate-400'
              }`}
            >
              <Icon size={16} className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
              <span>{item.name}</span>
              {item.id === 'realtime' && isSimulating && (
                <span className="ml-auto w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Circular Progress Widget */}
      <div className="p-6 border-t border-[#1e2946] bg-[#070b1a]/50">
        <div className="bg-[#111a36]/60 border border-[#1e2946] rounded-xl p-4 text-center">
          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-3">
            PROJE TAMAMLAMA
          </p>
          
          <div className="relative inline-flex items-center justify-center mb-2">
            {/* SVG circle meter */}
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-[#19254c]"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-indigo-500 transition-all duration-1000 ease-out-back"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - completionRate / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-base font-bold text-white font-mono">
              {Math.round(completionRate)}%
            </span>
          </div>

          <div className="mt-1">
            <span className="text-[11px] text-indigo-300 font-medium block">
              Tamamlanan Görev
            </span>
            <span className="text-sm font-bold text-white font-mono block mt-0.5">
              {completedTasksCount} / {totalTasksCount}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
