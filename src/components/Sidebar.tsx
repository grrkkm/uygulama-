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
  siteLogoText?: string;
  siteTagline?: string;
  brandColorTheme?: string;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  completionRate,
  completedTasksCount,
  totalTasksCount,
  isSimulating,
  siteLogoText = "Nexus Girişim",
  siteTagline = "YÖNETİM PANELİ V4.0",
  brandColorTheme = "amber"
}: SidebarProps) {
  
  const menuItems = [
    { id: 'dashboard', name: 'Ana Sayfa', icon: Home },
    { id: 'team', name: 'Takım Üyeleri ve Dağılımı', icon: Users },
    { id: 'tasks', name: 'Görevler & Proje Planı', icon: CheckSquare },
    { id: 'outputs', name: 'Tüm Çıktılar', icon: FolderOpen },
    { id: 'presentation', name: 'Sunum Modu', icon: Presentation },
    { id: 'realtime', name: 'Canlı Kontrol Paneli', icon: Activity },
    { id: 'brand-settings', name: 'Logo & Site Ayarları', icon: Settings },
  ];

  // Map theme to Tailwind classes
  const getThemeClasses = (theme: string) => {
    switch (theme) {
      case 'cyan': return { textSelected: 'text-cyan-500', bgSelected: 'bg-cyan-500', strokeSelected: 'stroke-[#06b6d4]' };
      case 'emerald': return { textSelected: 'text-emerald-500', bgSelected: 'bg-emerald-500', strokeSelected: 'stroke-[#10b981]' };
      case 'rose': return { textSelected: 'text-rose-500', bgSelected: 'bg-rose-500', strokeSelected: 'stroke-[#f43f5e]' };
      case 'purple': return { textSelected: 'text-purple-500', bgSelected: 'bg-purple-500', strokeSelected: 'stroke-[#a855f7]' };
      default: return { textSelected: 'text-amber-500', bgSelected: 'bg-amber-500', strokeSelected: 'stroke-[#f59e0b]' };
    }
  };

  const themeClasses = getThemeClasses(brandColorTheme);

  return (
    <aside className="w-64 bg-[#0A0A0A] text-[#E0E0E0] flex flex-col justify-between h-screen fixed top-0 left-0 border-r border-[#262626] shadow-2xl z-30">
      {/* Brand Logotype */}
      <div className="p-6 border-b border-[#262626] flex flex-col">
        <h1 className="text-2xl font-serif italic text-white tracking-tight truncate">{siteLogoText}</h1>
        <p className="text-[10px] uppercase tracking-widest text-[#737373] mt-1 font-mono truncate">{siteTagline}</p>
      </div>

      {/* Menu Options */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="text-[10px] uppercase font-semibold text-[#525252] font-mono tracking-wider px-3 mb-2">
          Gezinti Menüsü
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 text-left border ${
                isActive 
                  ? 'bg-[#171717] text-white border-[#404040]' 
                  : 'hover:bg-[#171717]/50 hover:text-white text-[#A3A3A3] border-transparent'
              }`}
            >
              <span className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                isActive ? themeClasses.bgSelected : 'bg-transparent border border-[#525252]'
              }`} />
              <Icon size={14} className={`shrink-0 ${isActive ? themeClasses.textSelected : 'text-[#737373]'}`} />
              <span className="flex-1 truncate">{item.name}</span>
              {item.id === 'realtime' && isSimulating && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Circular Progress Widget */}
      <div className="p-6 border-t border-[#262626] bg-[#111111]/45">
        <div className="bg-[#111111] border border-[#262626] rounded-xl p-4 text-center">
          <p className="text-[10px] text-[#737373] font-mono uppercase tracking-widest mb-3">
            PROJE TAMAMLAMA
          </p>
          
          <div className="relative inline-flex items-center justify-center mb-2">
            {/* SVG circle meter */}
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-[#1C1C1C]"
                strokeWidth="5"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                className={`${themeClasses.strokeSelected} transition-all duration-1000 ease-out-back`}
                strokeWidth="5"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - completionRate / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-sm font-bold text-white font-mono">
              {Math.round(completionRate)}%
            </span>
          </div>

          <div className="mt-1">
            <span className="text-[11px] text-[#A3A3A3] font-medium block">
              Tamamlanan Görev
            </span>
            <span className="text-xs font-bold text-white font-mono block mt-0.5">
              {completedTasksCount} / {totalTasksCount}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
