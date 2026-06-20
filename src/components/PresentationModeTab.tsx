import React, { useState, useEffect } from 'react';
import { ProjectOutput } from '../types';
import { 
  Check, 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  FileText, 
  Archive, 
  HelpCircle,
  ExternalLink,
  Presentation,
  Volume2,
  Maximize2,
  ZoomIn,
  FolderOpen
} from 'lucide-react';

interface PresentationModeProps {
  outputs: ProjectOutput[];
}

export default function PresentationModeTab({ outputs }: PresentationModeProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [pdfZoom, setPdfZoom] = useState(100);

  const activeOutput = outputs[currentSlideIndex] || outputs[0];

  useEffect(() => {
    // Reset play state when slide changes
    setIsVideoPlaying(false);
    setVideoProgress(0);
  }, [currentSlideIndex]);

  useEffect(() => {
    let interval: any = null;
    if (isVideoPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            setIsVideoPlaying(false);
            return 0;
          }
          return prev + 1.5;
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isVideoPlaying]);

  if (outputs.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
        Gösterilecek çıktı bulunamadı. Lütfen önce çıktı ekleyin.
      </div>
    );
  }

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % outputs.length);
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + outputs.length) % outputs.length);
  };

  const currentPercent = Math.round(((currentSlideIndex + 1) / outputs.length) * 100);

  return (
    <div className="bg-[#0b0f19] border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col items-stretch min-h-[580px] text-slate-300">
      
      {/* 1. Header Bar of Presentation */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <Presentation size={17} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 tracking-wider font-display uppercase">
              RESTORATİF SUNUM ODASI
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">
              Slayt {currentSlideIndex + 1} / {outputs.length} ({currentPercent}% Tamamlandı)
            </p>
          </div>
        </div>

        {/* Presentation progress dots */}
        <div className="hidden md:flex gap-1">
          {outputs.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`w-4 h-1 rounded-full transition-all ${
                idx === currentSlideIndex ? 'bg-indigo-500 w-8' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 2. Main Slides Arena */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Text Details on the Slide */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            <span className="text-[10px] font-bold text-indigo-400 font-mono tracking-wider block bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md w-fit">
              SUNUM ADIMI #{currentSlideIndex + 1}
            </span>

            <h1 className="text-xl font-extrabold text-white font-display tracking-tight leading-snug">
              {activeOutput.title}
            </h1>

            <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-xl flex items-center gap-2.5">
              <span className="text-[10.5px] text-slate-400">Üretici Sorumlu:</span>
              <span className="text-xs font-bold text-indigo-300">{activeOutput.author}</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-normal py-1 border-l-2 border-indigo-500/50 pl-3">
              {activeOutput.description}
            </p>

            {/* Platform Badges */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block">İş Ortağı Entegrasyonlar</span>
              <div className="flex flex-wrap gap-1.5">
                {activeOutput.platforms.map((platform, i) => (
                  <span 
                    key={i} 
                    className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-mono rounded"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Slayt Navigation Buttons */}
          <div className="flex items-center gap-2.5 pt-3">
            <button
              onClick={prevSlide}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition"
            >
              <ChevronLeft size={14} />
              <span>Geri Dön</span>
            </button>
            <button
              onClick={nextSlide}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition shadow-md shadow-indigo-600/20"
            >
              <span>Sonraki</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Right Side: Showcase Media Visual Container */}
        <div className="lg:col-span-7 bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between aspect-video min-h-[300px]">
          
          {/* Top Panel inside Screen */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-900 pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-[10px] uppercase font-bold text-slate-400">{activeOutput.file}</span>
            </div>
            <span className="text-[9.5px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-indigo-300">
              {activeOutput.type.toUpperCase()} Ekranı
            </span>
          </div>

          {/* Center Screen: Multi-type Player Simulation */}
          <div className="flex-1 my-3 flex items-center justify-center relative overflow-hidden bg-slate-950/80 rounded-xl border border-slate-900 p-4">
            
            {activeOutput.type === 'pdf' && (
              <div className="text-center space-y-3 p-4 flex flex-col items-center justify-center">
                <FileText size={44} className="text-red-400 animate-bounce" />
                <div className="bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono px-3 py-1 rounded">
                  DOKÜMAN BÖLÜMÜ • Yakınlaştırma: {pdfZoom}%
                </div>
                <p className="text-[10.5px] max-w-xs text-slate-400 leading-normal">
                  Yatırımcı kriterlerine uygun problem araştırma, analiz metinleri ve finansal grafikler.
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <button 
                    onClick={() => setPdfZoom(p => Math.max(50, p - 25))}
                    className="p-1 px-2 text-[10px] bg-slate-800 text-white hover:bg-slate-700 rounded transition"
                  >
                    -
                  </button>
                  <button 
                    onClick={() => setPdfZoom(p => Math.min(200, p + 25))}
                    className="p-1 px-2 text-[10px] bg-slate-800 text-white hover:bg-slate-700 rounded transition"
                  >
                    +
                  </button>
                  <button 
                    onClick={() => setPdfZoom(100)}
                    className="p-1 px-1.5 text-[10px] bg-slate-800 text-slate-300 hover:bg-slate-700 rounded transition"
                  >
                    Sıfırla
                  </button>
                </div>
              </div>
            )}

            {activeOutput.type === 'zip' && (
              <div className="text-center space-y-3 w-full p-2">
                <FolderOpen size={40} className="text-amber-400 mx-auto" />
                <h4 className="text-xs font-bold text-white font-mono">{activeOutput.file}</h4>
                
                {/* Simulated File List */}
                <div className="bg-slate-900 border border-slate-800/85 rounded-lg p-2.5 max-w-sm mx-auto text-left space-y-1.5 text-[10px] font-mono">
                  <div className="flex items-center justify-between text-emerald-400 border-b border-slate-850 pb-1 mb-1">
                    <span>İçerik Listesi</span>
                    <span>3 Dosya</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>📄 logo_main_vector.svg</span>
                    <span className="text-slate-500">2.1 MB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>📄 brand_book_color.pdf</span>
                    <span className="text-slate-500">4.5 MB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>📄 web_font_palette.json</span>
                    <span className="text-slate-500 font-bold">12 KB</span>
                  </div>
                </div>
              </div>
            )}

            {activeOutput.type === 'mp4' && (
              <div className="w-full flex flex-col items-center justify-center p-2 relative h-full">
                {/* Big pulse circle play button */}
                {!isVideoPlaying ? (
                  <button 
                    onClick={() => setIsVideoPlaying(true)}
                    className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white shadow-xl shadow-indigo-600/40 transform hover:scale-110 transition z-10"
                  >
                    <Play size={20} className="fill-white translate-x-0.5" />
                  </button>
                ) : (
                  <div className="text-center space-y-3">
                    {/* Simulated loading waveform */}
                    <div className="flex justify-center items-center gap-1.5 h-12">
                      {[1, 2, 3, 4, 5, 2, 1, 4, 2].map((val, idx) => (
                        <div 
                          key={idx} 
                          className="w-1 bg-indigo-500 rounded-full animate-pulse" 
                          style={{ 
                            height: `${val * 11}px`, 
                            animationDelay: `${idx * 150}ms` 
                          }} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono block">Video / Demo Akışı Sürüyor...</span>
                  </div>
                )}

                {/* Simulated progress tracker */}
                <span className="absolute bottom-1 right-2 text-[9px] font-mono text-slate-500">
                  {Math.round(videoProgress * 0.6)} saniyede 60s
                </span>
              </div>
            )}
          </div>

          {/* Bottom Controls panel mockup inside Screen */}
          <div className="flex items-center justify-between p-2.5 bg-slate-950/60 rounded-lg border border-slate-900/60 text-xs font-mono">
            {activeOutput.type === 'mp4' ? (
              <div className="flex items-center gap-3 w-full">
                <button 
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="text-white hover:text-indigo-400"
                >
                  {isVideoPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <div className="flex-1 bg-slate-800 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-100" 
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
                <button className="text-slate-400 hover:text-white">
                  <Volume2 size={13} />
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center w-full text-[10px] text-slate-400">
                <span>Durum: Hazır & Onaylandı</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <Check size={11} /> 100% Güvenli
                </span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
