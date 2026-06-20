import React, { useState } from 'react';
import { 
  Settings, 
  Layout, 
  Image as ImageIcon, 
  Info, 
  RotateCcw, 
  Save, 
  Sparkles,
  Palette,
  CheckCircle,
  Link
} from 'lucide-react';

interface BrandSettingsProps {
  siteLogoText: string;
  setSiteLogoText: (val: string) => void;
  siteTagline: string;
  setSiteTagline: (val: string) => void;
  siteIconText: string;
  setSiteIconText: (val: string) => void;
  siteFooterText: string;
  setSiteFooterText: (val: string) => void;
  brandColorTheme: string;
  setBrandColorTheme: (val: string) => void;
  // Let's also synchronize with project info directly
  projectName: string;
  setProjectName: (val: string) => void;
}

export default function BrandSettingsTab({
  siteLogoText,
  setSiteLogoText,
  siteTagline,
  setSiteTagline,
  siteIconText,
  setSiteIconText,
  siteFooterText,
  setSiteFooterText,
  brandColorTheme,
  setBrandColorTheme,
  projectName,
  setProjectName
}: BrandSettingsProps) {
  // Local state for modifications (saves immediately or on button press)
  const [logoText, setLogoText] = useState(siteLogoText);
  const [tagline, setTagline] = useState(siteTagline);
  const [iconText, setIconText] = useState(siteIconText);
  const [footerText, setFooterText] = useState(siteFooterText);
  const [projName, setProjName] = useState(projectName);
  const [themeColor, setThemeColor] = useState(brandColorTheme);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteLogoText(logoText);
    setSiteTagline(tagline);
    setSiteIconText(iconText);
    setSiteFooterText(footerText);
    setProjectName(projName);
    setBrandColorTheme(themeColor);
    
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2500);
  };

  const handleReset = () => {
    if (window.confirm("Tüm site görünümü ve logo ayarlarını ön tanımlı değerlere sıfırlamak istiyor musunuz?")) {
      setLogoText("Nexus Girişim");
      setTagline("YÖNETİM PANELİ V4.0");
      setIconText("AI");
      setFooterText("AI Girişim Takım Lideri Platformu © 2026");
      setProjName("Nova Kariyer");
      setThemeColor("amber");

      setSiteLogoText("Nexus Girişim");
      setSiteTagline("YÖNETİM PANELİ V4.0");
      setSiteIconText("AI");
      setSiteFooterText("AI Girişim Takım Lideri Platformu © 2026");
      setProjectName("Nova Kariyer");
      setBrandColorTheme("amber");

      setShowSavedToast(true);
      setTimeout(() => setShowSavedToast(false), 2000);
    }
  };

  const colorPresets = [
    { id: 'amber', name: 'Kehribar Altını', bg: 'bg-amber-500', text: 'text-amber-500', border: 'border-amber-500/30' },
    { id: 'cyan', name: 'Okyanus Mavisi', bg: 'bg-cyan-500', text: 'text-cyan-500', border: 'border-cyan-500/30' },
    { id: 'emerald', name: 'Zümrüt Yeşili', bg: 'bg-emerald-500', text: 'text-emerald-500', border: 'border-emerald-500/30' },
    { id: 'rose', name: 'Kuvars Pembesi', bg: 'bg-rose-500', text: 'text-rose-500', border: 'border-rose-500/30' },
    { id: 'purple', name: 'Asil Mor', bg: 'bg-purple-500', text: 'text-purple-500', border: 'border-purple-500/30' }
  ];

  const activePreset = colorPresets.find(p => p.id === themeColor) || colorPresets[0];

  return (
    <div className="space-y-6">
      
      {/* Tab Header Info */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xs font-bold text-white tracking-wider font-mono uppercase flex items-center gap-2">
            <Layout size={14} className={activePreset.text} />
            <span>LOGO VE SİTE GÖRÜNÜM AYARLARI</span>
          </h3>
          <p className="text-[10px] text-[#737373] font-normal mt-0.5">
            Sitenin logosunu, ismini, simgesini ve altbilgi detaylarını gerçek zamanlı olarak buradan özelleştirin.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {showSavedToast && (
            <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1.5 animate-pulse">
              <CheckCircle size={11} />
              AYARLAR KAYDEDİLDİ
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Preferences Form */}
        <form onSubmit={handleSave} className="lg:col-span-7 bg-[#111111] p-6 rounded-2xl border border-[#262626] shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            
            <div className="border-b border-[#262626] pb-3 mb-2">
              <span className="text-[10px] text-zinc-400 uppercase font-bold font-mono tracking-wider flex items-center gap-1.5">
                <Sparkles size={11} className={activePreset.text} />
                SİTE KİMLİĞİ VE LOGO TANIMI
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Logo text field */}
              <div>
                <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1.5">
                  Sol Sidebar Logo Adı (Sert Vurgu)
                </label>
                <input
                  type="text"
                  value={logoText}
                  onChange={(e) => setLogoText(e.target.value)}
                  maxLength={24}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500 font-serif"
                  placeholder="Örn: Nexus Girişim"
                  required
                />
              </div>

              {/* Tagline / Subtitle */}
              <div>
                <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1.5">
                  Logo Alt Metni / Sürüm Bilgisi
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  maxLength={30}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-amber-500"
                  placeholder="Örn: YÖNETİM PANELİ V4.0"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Insignia / Initials icon text */}
              <div>
                <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1.5">
                  Proje Simge Harfleri (Maks 3 Harf)
                </label>
                <input
                  type="text"
                  value={iconText}
                  onChange={(e) => setIconText(e.target.value.toUpperCase())}
                  maxLength={3}
                  className="w-full bg-[#0A0A0A] text-center text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs font-mono font-bold focus:outline-none focus:border-amber-500"
                  placeholder="Örn: AI"
                  required
                />
              </div>

              {/* Project Title Synchronizator */}
              <div className="md:col-span-2">
                <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1.5">
                  Üst Header Proje Başlığı (Ana Sayfayla Senkronize)
                </label>
                <input
                  type="text"
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  maxLength={40}
                  className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500 font-sans"
                  placeholder="Örn: Nova Kariyer Planı"
                  required
                />
              </div>
            </div>

            {/* Brand Theme Colors Picker */}
            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-2">
                Arayüz Simge Vurgu Rengi Seçimi
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setThemeColor(preset.id)}
                    className={`flex items-center gap-1.5 p-2 rounded-lg border text-[10px] font-mono transition-all ${
                      themeColor === preset.id
                        ? `bg-[#0A0A0A] ${preset.border} text-white ring-1 ring-amber-500/20`
                        : 'bg-[#171717]/30 border-[#262626] hover:bg-[#171717] text-[#737373] hover:text-[#cbd5e1]'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${preset.bg}`} />
                    <span>{preset.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer custom brand text */}
            <div>
              <label className="block text-[9px] font-mono text-[#737373] uppercase font-bold mb-1.5">
                Site Altbilgi / Alt Marka Telif Hakları (Footer Metni)
              </label>
              <input
                type="text"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                maxLength={60}
                className="w-full bg-[#0A0A0A] text-white border border-[#262626] rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500"
                placeholder="AI Girişim Takım Lideri Platformu © 2026"
                required
              />
            </div>

          </div>

          {/* Action Triggers */}
          <div className="flex gap-3 justify-end pt-5 border-t border-[#262626] mt-4">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#171717] hover:bg-[#262626] text-[#A3A3A3] hover:text-white rounded-xl text-xs font-mono border border-[#262626] transition"
            >
              <RotateCcw size={12} />
              <span>Varsayılana Dön</span>
            </button>
            <button
              type="submit"
              className={`flex items-center gap-1.5 px-5 py-1.5 rounded-xl text-xs font-bold transition font-mono text-black ${
                themeColor === 'amber' ? 'bg-amber-500 hover:bg-amber-400' :
                themeColor === 'cyan' ? 'bg-cyan-500 hover:bg-cyan-400' :
                themeColor === 'emerald' ? 'bg-emerald-500 hover:bg-emerald-400' :
                themeColor === 'rose' ? 'bg-rose-500 hover:bg-rose-400' :
                'bg-purple-500 hover:bg-purple-400'
              }`}
            >
              <Save size={12} />
              <span>DEĞİŞİKLİKLERİ KAYDET</span>
            </button>
          </div>

        </form>

        {/* Right Side: Real-time Live Appearance Panel Model preview */}
        <div className="lg:col-span-5 bg-[#171717]/30 border border-[#262626] rounded-2xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4.5">
            <div className="border-b border-[#262626] pb-3 mb-1">
              <span className="text-[10px] text-zinc-400 uppercase font-bold font-mono tracking-wider flex items-center gap-1.5">
                <Palette size={11} className={activePreset.text} />
                GERÇEK ZAMANLI SİMÜLASYON KABİNİ
              </span>
            </div>

            <p className="text-[11px] text-[#737373] leading-relaxed">
              Yaptığınız değişikliklerin sol taraftaki menüde, üst başlıkta ve altbilgi alanında nasıl görüneceğini anında inceleyin:
            </p>

            {/* Sidebar Preview Component Frame */}
            <div className="border border-[#262626] bg-[#0A0A0A] rounded-xl p-4.5 space-y-3 shadow-inner">
              <span className="text-[8.5px] font-mono text-[#525252] block uppercase font-bold mb-1">Sol Sidebar Logo Bölümü</span>
              <div className="p-3.5 bg-[#111111]/70 border border-[#262626] rounded-lg">
                <h1 className="text-xl font-serif italic text-white tracking-tight truncate">
                  {logoText || "Nexus Girişim"}
                </h1>
                <p className="text-[8.5px] uppercase tracking-widest text-[#737373] mt-1.5 font-mono truncate">
                  {tagline || "YÖNETİM PANELİ V4.0"}
                </p>
              </div>
            </div>

            {/* Brand Initials Badge Frame */}
            <div className="border border-[#262626] bg-[#0A0A0A] rounded-xl p-4.5 space-y-3 shadow-inner">
              <span className="text-[8.5px] font-mono text-[#525252] block uppercase font-bold mb-1">Insignia Logo Simgesi</span>
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 bg-[#171717] border ${activePreset.border} rounded-xl flex items-center justify-center font-serif text-lg font-bold italic ${activePreset.text} tracking-wider shadow-md`}>
                  {iconText || "AI"}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono">{projName || "Nova Kariyer"}</h4>
                  <span className="text-[9px] text-[#737373] font-mono uppercase">Vurgu rengi: {activePreset.name}</span>
                </div>
              </div>
            </div>

            {/* Site footer mockup */}
            <div className="border border-[#262626] bg-[#0A0A0A] rounded-xl p-4.5 space-y-2 shadow-inner">
              <span className="text-[8.5px] font-mono text-[#525252] block uppercase font-bold mb-1">Alt Telif Alnı (Footer)</span>
              <p className="text-[9.5px] font-mono text-[#525252] truncate">
                {footerText || "AI Girişim Takım Lideri Platformu © 2026"}
              </p>
            </div>

          </div>

          <div className="bg-[#111111]/80 border border-[#262626] p-3.5 rounded-xl flex gap-2.5 items-start">
            <Info size={14} className={`${activePreset.text} shrink-0 mt-0.5`} />
            <p className="text-[10px] text-[#A3A3A3] leading-relaxed">
              <strong>Değişiklikleri Kaydet</strong> butonuna bastığınızda marka ayarlarınız tarayıcı çerezinize (local storage) kaydedilir ve her sayfa yenilendiğinde kalıcı olarak muhafaza edilir.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
