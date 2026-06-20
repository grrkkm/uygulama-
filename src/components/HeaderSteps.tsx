import React from 'react';
import { ChevronRight, Clipboard, ArrowUpCircle, PenTool, LayoutGrid } from 'lucide-react';

export default function HeaderSteps() {
  const steps = [
    {
      num: "1",
      title: "Her Üye Görevini Yapar",
      desc: "Kendi sayfasında çalışmasını hazırlar.",
      icon: Clipboard,
      color: "from-purple-500 to-indigo-500",
      bgClr: "bg-purple-500/10 text-purple-400"
    },
    {
      num: "2",
      title: "Lider Çalışmaları Toplar",
      desc: "Tüm içerikler ana arayüze yüklenir.",
      icon: ArrowUpCircle,
      color: "from-blue-500 to-indigo-500",
      bgClr: "bg-blue-500/10 text-blue-400"
    },
    {
      num: "3",
      title: "Düzenler & Hazırlar",
      desc: "Lider tüm içerikleri birleştirir.",
      icon: PenTool,
      color: "from-pink-500 to-rose-500",
      bgClr: "bg-pink-500/10 text-pink-400"
    },
    {
      num: "4",
      title: "Sunum Modu",
      desc: "Tek sayfada sunuma hazır olur.",
      icon: LayoutGrid,
      color: "from-emerald-500 to-teal-500",
      bgClr: "bg-emerald-500/10 text-emerald-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800 backdrop-blur-sm shadow-xl">
      {steps.map((step, idx) => {
        const Icon = step.icon;
        return (
          <div key={idx} className="flex items-center gap-3 relative group">
            {/* Step Icon Accent */}
            <div className={`p-2.5 rounded-lg ${step.bgClr} flex items-center justify-center shrink-0`}>
              <Icon size={18} />
            </div>

            {/* Step Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs font-mono font-bold text-indigo-400">{step.num}</span>
                <h3 className="text-[12px] font-bold text-slate-100 truncate group-hover:text-indigo-300 transition-colors">
                  {step.title}
                </h3>
              </div>
              <p className="text-[10px] text-slate-400 font-normal truncate mt-0.5">
                {step.desc}
              </p>
            </div>

            {/* Divider arrow except last */}
            {idx < 3 && (
              <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none">
                <ChevronRight size={14} className="stroke-2" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
