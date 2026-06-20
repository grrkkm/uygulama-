import React from 'react';
import { Users2, CheckCircle2, FolderOpen, Sparkles } from 'lucide-react';

interface QuickMetricsProps {
  memberCount: number;
  completedTasksCount: number;
  totalTasksCount: number;
  totalOutputsCount: number;
  completionPercentage: number;
}

export default function QuickMetrics({
  memberCount,
  completedTasksCount,
  totalTasksCount,
  totalOutputsCount,
  completionPercentage
}: QuickMetricsProps) {
  const metrics = [
    {
      label: "Takım Üyesi",
      value: `${memberCount}`,
      sub: "Aktif Katılımcı",
      icon: Users2,
      accent: "text-amber-500"
    },
    {
      label: "Tamamlanan Görev",
      value: `${completedTasksCount}/${totalTasksCount}`,
      sub: "Proje Görevleri",
      icon: CheckCircle2,
      accent: "text-amber-500"
    },
    {
      label: "Toplam Çıktı",
      value: `${totalOutputsCount}`,
      sub: "Üretilen Rapor/Dosya",
      icon: FolderOpen,
      accent: "text-amber-500"
    },
    {
      label: "Proje Tamamlama",
      value: `%${Math.round(completionPercentage)}`,
      sub: "Genel İlerleme",
      icon: Sparkles,
      accent: "text-amber-500 animate-pulse"
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <div 
            key={idx} 
            className="p-4 bg-[#111111] border border-[#262626] rounded-xl shadow-lg transition-all duration-300 hover:border-amber-500/20"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] text-[#737373] font-mono tracking-wider uppercase block">
                  {metric.label}
                </span>
                <span className="text-lg font-serif italic text-white block mt-1 tracking-tight">
                  {metric.value}
                </span>
                <span className="text-[10px] text-[#525252] font-mono mt-0.5 block">
                  {metric.sub}
                </span>
              </div>
              <div className={`p-2 rounded-lg bg-[#171717] border border-[#262626] ${metric.accent} flex items-center justify-center shrink-0`}>
                <Icon size={14} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
