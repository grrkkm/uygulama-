import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Terminal, Cpu, Database, Eye, Activity, ShieldCheck, RefreshCcw } from 'lucide-react';

interface RealTimeConsoleProps {
  isSimulating: boolean;
  setIsSimulating: (s: boolean) => void;
  simulationLogs: string[];
  onClearLogs: () => void;
  completionRate: number;
}

export default function RealTimeConsoleTab({
  isSimulating,
  setIsSimulating,
  simulationLogs,
  onClearLogs,
  completionRate
}: RealTimeConsoleProps) {
  const [cpuUsage, setCpuUsage] = useState(32);
  const [dbConnections, setDbConnections] = useState(8);
  const [refreshInterval, setRefreshInterval] = useState(3); // in seconds
  const [chartData, setChartData] = useState<number[]>([12, 19, 3, 5, 2, 3, 9, 15, 22, 25, 18, 30]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal logs to bottom on changes
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [simulationLogs]);

  // Periodic random fluctuations for active stats
  useEffect(() => {
    let timer: any = null;
    if (isSimulating) {
      timer = setInterval(() => {
        setCpuUsage((prev) => {
          const delta = Math.floor(Math.random() * 15) - 7;
          return Math.min(95, Math.max(10, prev + delta));
        });
        setDbConnections((prev) => {
          const delta = Math.floor(Math.random() * 3) - 1;
          return Math.min(24, Math.max(2, prev + delta));
        });
        setChartData((prev) => {
          const nextVal = Math.floor(Math.random() * 30) + 10;
          return [...prev.slice(1), nextVal];
        });
      }, refreshInterval * 1000);
    }
    return () => clearInterval(timer);
  }, [isSimulating, refreshInterval]);

  // SVG Chart drawing helper
  const svgWidth = 500;
  const svgHeight = 120;
  const maxVal = Math.max(...chartData, 10);
  const points = chartData
    .map((val, idx) => {
      const x = (idx / (chartData.length - 1)) * (svgWidth - 20) + 10;
      const y = svgHeight - (val / maxVal) * (svgHeight - 20) - 10;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      
      {/* 1. Header Control Panel Row */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase flex items-center gap-2">
            <Cpu size={14} className="text-amber-500" />
            <span>GERÇEK ZAMANLI VERİ KONTROL PANELİ</span>
          </h3>
          <p className="text-[10px] text-[#737373] font-normal mt-0.5">
            Sistem aktivitelerini, simüle edilmiş veri akışlarını ve kaynak kullanım oranlarını görüntüleyin.
          </p>
        </div>

        {/* Action Toggle Switch */}
        <div className="flex items-center gap-3 self-end md:self-center">
          <label className="text-[10px] font-mono font-bold text-[#737373] uppercase">
            Hız (Saniye):
          </label>
          <select
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(Number(e.target.value))}
            className="bg-[#0A0A0A] border border-[#262626] rounded px-2 py-1 text-xs text-amber-500 font-mono focus:outline-none"
            disabled={!isSimulating}
          >
            <option value={1}>1 sn</option>
            <option value={3}>3 sn</option>
            <option value={5}>5 sn</option>
          </select>

          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition shadow-md font-mono ${
              isSimulating 
                ? 'bg-[#ef4444]/10 border border-[#ef4444]/30 hover:bg-[#ef4444]/20 text-red-500' 
                : 'bg-amber-500 hover:bg-amber-400 text-black font-bold'
            }`}
          >
            {isSimulating ? (
              <>
                <Pause size={12} className="fill-current" />
                <span>DURDUR</span>
              </>
            ) : (
              <>
                <Play size={12} className="fill-current" />
                <span>BAŞLAT</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Visual Resources Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left widget: Pulse Signal Line Chart */}
        <div className="lg:col-span-8 bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-3">
            <div>
              <span className="text-[10px] text-[#737373] uppercase font-bold font-mono tracking-wider block">
                SİSTEM AKTİVİTE FREKANSI
              </span>
              <span className="text-[11px] text-amber-500 font-mono">Live heartbeat tracker</span>
            </div>
            {isSimulating && (
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
            )}
          </div>

          {/* SVG Line Graph */}
          <div className="my-2 select-none relative bg-[#0A0A0A] border border-[#262626]/60 rounded-xl p-3 flex items-center justify-center">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-32 text-amber-500 overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="20" x2={svgWidth} y2="20" stroke="#262626" strokeWidth="0.5" strokeDasharray="3,3" />
              <line x1="0" y1="60" x2={svgWidth} y2="60" stroke="#262626" strokeWidth="0.5" strokeDasharray="3,3" />
              <line x1="0" y1="100" x2={svgWidth} y2="100" stroke="#262626" strokeWidth="0.5" strokeDasharray="3,3" />

              {/* Area path */}
              <path
                d={`M 10,${svgHeight - 10} L ${points} L ${svgWidth - 10},${svgHeight - 10} Z`}
                fill="url(#chartGrad)"
                className="transition-all duration-700 ease-in-out"
              />

              {/* Connecting Line */}
              <polyline
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                points={points}
                className="transition-all duration-700 ease-in-out"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data points bullet */}
              {chartData.map((val, idx) => {
                const x = (idx / (chartData.length - 1)) * (svgWidth - 20) + 10;
                const y = svgHeight - (val / maxVal) * (svgHeight - 20) - 10;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="3.5"
                    fill="#111111"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    className="hover:r-5 cursor-pointer transition-all"
                  />
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#525252] font-mono mt-2">
            <span>ÖNCEKİ AKIŞLAR</span>
            <span>ŞİMDİ (SENKRONİZE)</span>
          </div>
        </div>

        {/* Right side: Hardware utilization widgets */}
        <div className="lg:col-span-4 grid grid-rows-2 gap-4">
          
          {/* Card 1: CPU load */}
          <div className="bg-[#111111] p-4 rounded-2xl border border-[#262626] shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#737373] font-mono uppercase tracking-wider font-bold">Lider Sunucu CPU Yükü</span>
              <Cpu size={14} className="text-amber-500" />
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white font-mono">{cpuUsage}%</span>
              <span className="text-[10px] text-[#737373] font-mono uppercase">Isınma: Stabil</span>
            </div>
            <div className="w-full bg-[#0A0A0A] rounded-full h-1.5 overflow-hidden border border-[#262626]/40">
              <div 
                className="bg-amber-500 h-full transition-all duration-500" 
                style={{ width: `${cpuUsage}%` }}
              />
            </div>
          </div>

          {/* Card 2: DB connections */}
          <div className="bg-[#111111] p-4 rounded-2xl border border-[#262626] shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[#737373] font-mono uppercase tracking-wider font-bold">Veritabanı Soketleri</span>
              <Database size={14} className="text-amber-500" />
            </div>
            <div className="my-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white font-mono">{dbConnections} Adet</span>
              <span className="text-[10px] text-amber-500/80 font-mono">Soket: Aktif</span>
            </div>
            <div className="w-full bg-[#0A0A0A] rounded-full h-1.5 overflow-hidden border border-[#262626]/40">
              <div 
                className="bg-amber-500 h-full transition-all duration-550" 
                style={{ width: `${(dbConnections / 24) * 100}%` }}
              />
            </div>
          </div>

        </div>

      </div>

      {/* 3. Live System Terminal simulation */}
      <div className="bg-[#111111] border border-[#262626] p-5 rounded-2xl shadow-xl flex flex-col">
        <div className="flex items-center justify-between border-b border-[#262626] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-amber-500" />
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              SİSTEM TERMİNALİ (LOG AKIŞI)
            </h3>
          </div>
          <button
            onClick={onClearLogs}
            className="text-[10px] hover:text-red-400 text-[#737373] font-mono flex items-center gap-1 transition-colors"
          >
            <RefreshCcw size={10} />
            <span>Terminali Temizle</span>
          </button>
        </div>

        {/* Terminal logs print */}
        <div className="bg-[#0A0A0A] font-mono text-amber-400/90 text-[10.5px] p-4.5 rounded-xl border border-[#262626] h-64 overflow-y-auto space-y-1.5 leading-relaxed">
          {simulationLogs.map((log, idx) => (
            <p key={idx} className="transition-all duration-300">
              <span className="text-[#525252] select-none mr-2">&gt;</span>
              <span className="text-[#737373] select-all mr-1.5 font-bold">[{new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}]</span>
              <span>{log}</span>
            </p>
          ))}
          <div ref={terminalEndRef} />
        </div>
      </div>

    </div>
  );
}
