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
  FolderOpen,
  Globe
} from 'lucide-react';

interface PresentationModeProps {
  outputs: ProjectOutput[];
}

export default function PresentationModeTab({ outputs }: PresentationModeProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pptxSlideIndex, setPptxSlideIndex] = useState(0);

  const activeOutput = outputs[currentSlideIndex] || outputs[0];

  useEffect(() => {
    // Reset play state when slide changes
    setIsVideoPlaying(false);
    setVideoProgress(0);
    setPptxSlideIndex(0);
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
    <div className="bg-[#111111] border border-[#262626] rounded-2xl p-6 shadow-2xl flex flex-col items-stretch min-h-[580px] text-[#E0E0E0]">
      
      {/* 1. Header Bar of Presentation */}
      <div className="flex items-center justify-between border-b border-[#262626] pb-4 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500 rounded-lg text-black">
            <Presentation size={17} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase">
              RESTORATİF SUNUM ODASI
            </h3>
            <p className="text-[10px] text-[#737373] font-mono">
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
                 idx === currentSlideIndex ? 'bg-amber-500 w-8' : 'bg-[#262626] hover:bg-[#404040]'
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
            <span className="text-[10px] font-bold text-amber-500 font-mono tracking-wider block bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded w-fit">
              SUNUM ADIMI #{currentSlideIndex + 1}
            </span>

            <h1 className="text-xl font-bold text-white font-serif italic tracking-wide leading-snug">
              {activeOutput.title}
            </h1>

            <div className="p-3 bg-[#171717]/60 border border-[#262626] rounded-xl flex items-center gap-2.5">
              <span className="text-[10.5px] text-[#737373]">Üretici Sorumlu:</span>
              <span className="text-xs font-bold text-amber-400">{activeOutput.author}</span>
            </div>

            <p className="text-xs text-[#A3A3A3] leading-relaxed font-normal py-1 border-l-2 border-amber-500/50 pl-3">
              {activeOutput.description}
            </p>

            {/* Platform Badges */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-[#525252] uppercase font-bold block">İş Ortağı Entegrasyonlar</span>
              <div className="flex flex-wrap gap-1.5">
                {activeOutput.platforms.map((platform, i) => (
                  <span 
                    key={i} 
                    className="px-2 py-0.5 bg-[#171717] border border-[#262626] text-[10px] text-amber-500 font-mono rounded"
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
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-[#171717] hover:bg-[#262626] border border-[#262626] text-[#E0E0E0] rounded-xl text-xs font-semibold transition"
            >
              <ChevronLeft size={14} />
              <span>Geri Dön</span>
            </button>
            <button
              onClick={nextSlide}
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded-xl text-xs font-bold transition shadow-md shadow-amber-500/10"
            >
              <span>Sonraki</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Right Side: Showcase Media Visual Container */}
        <div className="lg:col-span-7 bg-[#171717]/40 border border-[#262626] rounded-2xl p-4 flex flex-col justify-between aspect-video min-h-[300px]">
          
          {/* Top Panel inside Screen */}
          <div className="flex items-center justify-between text-xs font-mono text-[#737373] border-b border-[#262626] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-[10px] uppercase font-bold text-[#A3A3A3]">{activeOutput.file}</span>
            </div>
            <span className="text-[9.5px] bg-[#0A0A0A] border border-[#262626] px-2 py-0.5 rounded text-amber-500 font-mono font-bold">
              {activeOutput.type.toUpperCase()} EKRANI
            </span>
          </div>

          {/* Center Screen: Multi-type Player Simulation */}
          <div className="flex-1 my-3 flex items-center justify-center relative overflow-hidden bg-[#0A0A0A] rounded-xl border border-[#262626] p-4">
            
            {activeOutput.type === 'pdf' && (
              <div className="text-center space-y-3 p-4 flex flex-col items-center justify-center">
                <FileText size={44} className="text-amber-500 animate-pulse" />
                <div className="bg-[#171717] border border-[#262626] text-[10px] text-[#A3A3A3] font-mono px-3 py-1 rounded">
                  DOKÜMAN BÖLÜMÜ • Yakınlaştırma: {pdfZoom}%
                </div>
                <p className="text-[10.5px] max-w-xs text-[#737373] leading-normal font-sans">
                  Yatırımcı kriterlerine uygun problem araştırma, analiz metinleri ve finansal grafikler.
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <button 
                    onClick={() => setPdfZoom(p => Math.max(50, p - 25))}
                    className="p-1 px-2.5 text-[10px] bg-[#111111] text-white hover:bg-[#171717] border border-[#262626] rounded transition"
                  >
                    -
                  </button>
                  <button 
                    onClick={() => setPdfZoom(p => Math.min(200, p + 25))}
                    className="p-1 px-2.5 text-[10px] bg-[#111111] text-white hover:bg-[#171717] border border-[#262626] rounded transition"
                  >
                    +
                  </button>
                  <button 
                    onClick={() => setPdfZoom(100)}
                    className="p-1 px-2 text-[10px] bg-amber-500 text-black hover:bg-amber-400 rounded transition font-bold"
                  >
                    Sıfırla
                  </button>
                </div>
              </div>
            )}

            {activeOutput.type === 'pptx' && (
              <div className="w-full flex flex-col justify-between p-2 h-full min-h-[220px]">
                <div className="flex-1 flex flex-col justify-center items-center text-center p-4 relative bg-[#0C0C0C] bg-gradient-to-br from-[#121212]/30 to-[#0A0A0A]/40 rounded-xl border border-[#262626]/80 shadow-inner">
                  {/* PPTX Icon & Slide indicator */}
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[9px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    <Presentation size={11} />
                    <span>SLAYT {pptxSlideIndex + 1} / 5</span>
                  </div>

                  <div className="space-y-2 max-w-md my-auto">
                    <span className="text-[8.5px] font-mono font-bold tracking-widest text-[#737373] uppercase block">
                      {pptxSlideIndex === 0 ? "KAPAK SLAYTI" : `KAPSAM - SUNUM ÖZETİ BÖLÜM ${pptxSlideIndex}`}
                    </span>
                    <h4 className="text-sm font-bold text-white font-serif italic tracking-wide">
                      {pptxSlideIndex === 0 && activeOutput.title}
                      {pptxSlideIndex === 1 && "Problem Tanımı & Çözüm"}
                      {pptxSlideIndex === 2 && "Pazar Büyüklüğü ve Fırsatlar"}
                      {pptxSlideIndex === 3 && "Yapay Zeka Mimari Planı"}
                      {pptxSlideIndex === 4 && "Finansal Projeksiyon & Yol Haritası"}
                    </h4>
                    <p className="text-[11px] text-[#A3A3A3] leading-relaxed font-sans max-w-sm mt-1.5 h-16 flex items-center justify-center">
                      {pptxSlideIndex === 0 && activeOutput.description}
                      {pptxSlideIndex === 1 && "Sektördeki geleneksel kariyer danışmanlığı eksikliklerini ve bireysel rehberlik engellerini aşan yenilikçi analiz süzgeçleri."}
                      {pptxSlideIndex === 2 && "EdTech teknolojilerinin küresel pazardaki artışı, hedef kitle erişim bütçeleri ve 3 yıllık finansal büyüme tahminleri."}
                      {pptxSlideIndex === 3 && "Prompt zincirleri, LLM ajanları ve her bir öğrenciye özel kariyer başarı skorlaması yapan tescilli yapay zeka algoritmamız."}
                      {pptxSlideIndex === 4 && "Yatırım turu hedefleri, pazarlama bütçe kırılımları ve platformun 24 aylık kitlesel yayılım yol haritası analizi."}
                    </p>
                  </div>

                  {/* Little Slide dots indicator inside PPTX widget */}
                  <div className="flex gap-1.5 mt-2.5 justify-center">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <button
                        key={idx}
                        onClick={() => setPptxSlideIndex(idx)}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          idx === pptxSlideIndex ? 'bg-amber-500 w-3' : 'bg-neutral-800 hover:bg-neutral-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 px-1">
                  <button
                    onClick={() => setPptxSlideIndex(p => Math.max(0, p - 1))}
                    disabled={pptxSlideIndex === 0}
                    className="px-3 py-1 text-[10px] font-mono text-slate-300 disabled:text-[#404040] bg-[#111111] hover:bg-[#1c1c1c] disabled:bg-neutral-900/10 border border-[#262626] disabled:border-transparent roundedtransition"
                  >
                    ← Önceki Slayt
                  </button>
                  <button
                    onClick={() => setPptxSlideIndex(p => Math.min(4, p + 1))}
                    disabled={pptxSlideIndex === 4}
                    className="px-3 py-1 text-[10px] font-mono text-amber-500 disabled:text-[#404040] bg-[#111111] hover:bg-[#1c1c1c] disabled:bg-neutral-900/10 border border-[#262626] disabled:border-transparent rounded font-bold transition"
                  >
                    Sonraki Slayt →
                  </button>
                </div>
              </div>
            )}

            {activeOutput.type === 'link' && (
              <div className="text-center space-y-3.5 p-4 flex flex-col items-center justify-center">
                <Globe size={44} className="text-amber-500 animate-pulse" />
                <div className="bg-[#171717] border border-[#262626] text-[10px] text-[#A3A3A3] font-mono px-3 py-1 rounded max-w-xs truncate">
                  {activeOutput.file}
                </div>
                <p className="text-[10.5px] max-w-xs text-[#737373] leading-normal font-sans">
                  Proje canlı web arayüzü veya harici paylaşılan kaynak bağlantısı.
                </p>
                <a 
                  href={activeOutput.file.startsWith('http') ? activeOutput.file : `https://${activeOutput.file}`}
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded-lg transition-all font-mono"
                >
                  BAĞLANTIYI YENİ SEKMEDE AÇ
                </a>
              </div>
            )}

            {activeOutput.type === 'zip' && (
              <div className="text-center space-y-3 w-full p-2">
                <FolderOpen size={40} className="text-amber-500 mx-auto animate-pulse" />
                <h4 className="text-xs font-bold text-white font-mono">{activeOutput.file}</h4>
                
                {/* Simulated File List */}
                <div className="bg-[#111111] border border-[#262626] rounded-lg p-2.5 max-w-sm mx-auto text-left space-y-1.5 text-[10px] font-mono">
                  <div className="flex items-center justify-between text-amber-500 border-b border-[#262626] pb-1 mb-1 font-bold">
                    <span>İçerik Listesi</span>
                    <span>3 Dosya</span>
                  </div>
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>📄 logo_main_vector.svg</span>
                    <span className="text-[#525252]">2.1 MB</span>
                  </div>
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>📄 brand_book_color.pdf</span>
                    <span className="text-[#525252]">4.5 MB</span>
                  </div>
                  <div className="flex items-center justify-between text-[#A3A3A3]">
                    <span>📄 web_font_palette.json</span>
                    <span className="text-amber-500/80 font-bold">12 KB</span>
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
                    className="w-14 h-14 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-black shadow-xl shadow-amber-500/20 transform hover:scale-110 transition z-10"
                  >
                    <Play size={20} className="fill-black translate-x-0.5" />
                  </button>
                ) : (
                  <div className="text-center space-y-3">
                    {/* Simulated loading waveform */}
                    <div className="flex justify-center items-center gap-1.5 h-12">
                      {[1, 2, 3, 4, 5, 2, 1, 4, 2].map((val, idx) => (
                        <div 
                          key={idx} 
                          className="w-1 bg-amber-500 rounded-full animate-pulse" 
                          style={{ 
                            height: `${val * 11}px`, 
                            animationDelay: `${idx * 150}ms` 
                          }} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-[#737373] font-mono block">Video / Demo Akışı Sürüyor...</span>
                  </div>
                )}

                {/* Simulated progress tracker */}
                <span className="absolute bottom-1 right-2 text-[9px] font-mono text-[#525252]">
                  {Math.round(videoProgress * 0.6)} saniyede 60s
                </span>
              </div>
            )}
          </div>

          {/* Bottom Controls panel mockup inside Screen */}
          <div className="flex items-center justify-between p-2.5 bg-[#0A0A0A]/80 rounded-lg border border-[#262626] text-xs font-mono">
            {activeOutput.type === 'mp4' ? (
              <div className="flex items-center gap-3 w-full">
                <button 
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="text-white hover:text-amber-500"
                >
                  {isVideoPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <div className="flex-1 bg-neutral-800 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full transition-all duration-100" 
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
                <button className="text-[#A3A3A3] hover:text-white">
                  <Volume2 size={13} />
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center w-full text-[10px] text-[#737373]">
                <span>Durum: Hazır & Onaylandı</span>
                <span className="text-amber-500 flex items-center gap-1">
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
