import React from 'react';
import { ChevronRight, Clipboard, ArrowUpCircle, PenTool, LayoutGrid } from 'lucide-react';

export default function HeaderSteps() {
  const steps = [
    {
      num: "1",
      title: "Her Üye Görevini Yapar",
      desc: "Kendi sayfasında çalışmasını hazırlar.",
      icon: Clipboard,
      bgClr: "bg-amber-500/10 text-[#f59e0b] border border-amber-500/20"
    },
    {
      num: "2",
      title: "Lider Çalışmaları Toplar",
      desc: "Tüm içerikler ana arayüze yüklenir.",
      icon: ArrowUpCircle,
      bgClr: "bg-zinc-800/40 text-[#A3A3A3] border border-zinc-700/20"
    },
    {
      num: "3",
      title: "Düzenler & Hazırlar",
      desc: "Lider tüm içerikleri birleştirir.",
      icon: PenTool,
      bgClr: "bg-zinc-800/40 text-[#A3A3A3] border border-zinc-700/20"
    },
    {
      num: "4",
      title: "Sunum Modu",
      desc: "Tek sayfada sunuma hazır olur.",
      icon: LayoutGrid,
      bgClr: "bg-zinc-800/40 text-[#A3A3A3] border border-zinc-700/20"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#111111] p-4 rounded-xl border border-[#262626] shadow-xl">
      {steps.map((step, idx) => {
        const Icon = step.icon;
        return (
          <div key={idx} className="flex items-center gap-3 relative group">
            {/* Step Icon Accent */}
            <div className={`p-2.5 rounded-lg ${step.bgClr} flex items-center justify-center shrink-0`}>
              <Icon size={16} />
            </div>

            {/* Step Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[10px] font-mono font-bold text-[#f59e0b]">{step.num}</span>
                <h3 className="text-[12px] font-semibold text-white truncate group-hover:text-amber-500 transition-colors">
                  {step.title}
                </h3>
              </div>
              <p className="text-[10px] text-[#737373] font-normal truncate mt-0.5">
                {step.desc}
              </p>
            </div>

            {/* Divider arrow except last */}
            {idx < 3 && (
              <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 text-zinc-850 pointer-events-none">
                <ChevronRight size={14} className="stroke-2 text-[#262626]" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
