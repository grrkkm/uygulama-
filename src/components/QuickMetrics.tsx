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
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20"
    },
    {
      label: "Tamamlanan Görev",
      value: `${completedTasksCount}/${totalTasksCount}`,
      sub: "Proje Görevleri",
      icon: CheckCircle2,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      label: "Toplam Çıktı",
      value: `${totalOutputsCount}`,
      sub: "Üretilen Rapor/Dosya",
      icon: FolderOpen,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    },
    {
      label: "Proje Tamamlama",
      value: `%${Math.round(completionPercentage)}`,
      sub: "Genel İlerleme",
      icon: Sparkles,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon;
        return (
          <div 
            key={idx} 
            className={`p-4 rounded-xl border backdrop-blur-sm shadow-md transition-all duration-300 hover:-translate-y-1 ${metric.color}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase block">
                  {metric.label}
                </span>
                <span className="text-xl font-bold text-white font-mono block mt-1 tracking-tight">
                  {metric.value}
                </span>
                <span className="text-[10px] text-slate-400 font-normal mt-0.5 block">
                  {metric.sub}
                </span>
              </div>
              <div className="p-2 rounded-lg bg-slate-900/60 flex items-center justify-center shrink-0">
                <Icon size={18} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
