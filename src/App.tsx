import React, { useState, useEffect } from 'react';
import { 
  initialMembers, 
  initialOutputs, 
  initialActivities, 
  initialNotes, 
  initialTasks 
} from './data/initialData';
import { TeamMember, ProjectOutput, ActivityLog, TeamNote, TaskItem } from './types';

// Importing custom designed modules
import Sidebar from './components/Sidebar';
import HeaderSteps from './components/HeaderSteps';
import ProjectHeaderCard from './components/ProjectHeaderCard';
import QuickMetrics from './components/QuickMetrics';
import TeamMembersSection from './components/TeamMembersSection';
import OutputsSection from './components/OutputsSection';
import RightSidebarPanel from './components/RightSidebarPanel';
import PresentationModeTab from './components/PresentationModeTab';
import RealTimeConsoleTab from './components/RealTimeConsoleTab';
import ProjectPlanTab from './components/ProjectPlanTab';

import BrandSettingsTab from './components/BrandSettingsTab';

// Importing additional icons for dashboard metrics
import { RefreshCcw, Activity, ShieldCheck, Clock, Layers } from 'lucide-react';

export default function App() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Real-time states
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([
    "SİSTEM ÇALIŞTIRILDI: AI Girişim Takım Lideri Panel Hizmetleri aktif.",
    "BİLGİ: Tüm 10 takım elemanı veri tabanına başarıyla yüklendi.",
    "BİLGİ: Proje planı ve 10 ana çıktı şeması doğrulandı.",
    "GÜVENLİK: SSL soketi ve Firestore replikasyon akışları başlatıldı."
  ]);

  // Project Information states (synchronized with localStorage)
  const [projectName, setProjectName] = useState(() => {
    return localStorage.getItem('novas_project_name') || "AI Destekli Kariyer Danışmanlık Platformu";
  });
  const [projectDesc, setProjectDesc] = useState(() => {
    return localStorage.getItem('novas_project_desc') || "Yapay zeka analiz gücüyle desteklenen, öğrencilerin doğru kariyer planlaması yapmasına ve rehberlik almasına yardımcı olan yenilikçi e-öğrenim ve gelişim platformu.";
  });
  const [projectTags, setProjectTags] = useState<string[]>(() => {
    const saved = localStorage.getItem('novas_project_tags');
    return saved ? JSON.parse(saved) : ["#AI", "#Kariyer", "#Danışmanlık", "#Web", "#Mobil"];
  });

  // Brand / Site Appearance settings
  const [siteLogoText, setSiteLogoText] = useState(() => {
    return localStorage.getItem('novas_site_logo_text') || "Nexus Girişim";
  });
  const [siteTagline, setSiteTagline] = useState(() => {
    return localStorage.getItem('novas_site_tagline') || "YÖNETİM PANELİ V4.0";
  });
  const [siteIconText, setSiteIconText] = useState(() => {
    return localStorage.getItem('novas_site_icon_text') || "AI";
  });
  const [siteFooterText, setSiteFooterText] = useState(() => {
    return localStorage.getItem('novas_site_footer_text') || "AI Girişim Takım Lideri Platformu © 2026";
  });
  const [brandColorTheme, setBrandColorTheme] = useState(() => {
    return localStorage.getItem('novas_brand_color_theme') || 'amber';
  });

  // Model states (loaded from data with safe localStorage persistence)
  const [members, setMembers] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem('novas_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });
  const [outputs, setOutputs] = useState<ProjectOutput[]>(() => {
    const saved = localStorage.getItem('novas_outputs');
    return saved ? JSON.parse(saved) : initialOutputs;
  });
  const [activities, setActivities] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('novas_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });
  const [notes, setNotes] = useState<TeamNote[]>(() => {
    const saved = localStorage.getItem('novas_notes');
    return saved ? JSON.parse(saved) : initialNotes;
  });
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('novas_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  // Effects to synchronize states with localStorage
  useEffect(() => {
    localStorage.setItem('novas_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('novas_outputs', JSON.stringify(outputs));
  }, [outputs]);

  useEffect(() => {
    localStorage.setItem('novas_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('novas_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('novas_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('novas_project_name', projectName);
  }, [projectName]);

  useEffect(() => {
    localStorage.setItem('novas_project_desc', projectDesc);
  }, [projectDesc]);

  useEffect(() => {
    localStorage.setItem('novas_project_tags', JSON.stringify(projectTags));
  }, [projectTags]);

  useEffect(() => {
    localStorage.setItem('novas_site_logo_text', siteLogoText);
  }, [siteLogoText]);

  useEffect(() => {
    localStorage.setItem('novas_site_tagline', siteTagline);
  }, [siteTagline]);

  useEffect(() => {
    localStorage.setItem('novas_site_icon_text', siteIconText);
  }, [siteIconText]);

  useEffect(() => {
    localStorage.setItem('novas_site_footer_text', siteFooterText);
  }, [siteFooterText]);

  useEffect(() => {
    localStorage.setItem('novas_brand_color_theme', brandColorTheme);
  }, [brandColorTheme]);

  // Time stamp state
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");

  // Periodically update time string
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTimeStr(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Periodic real-time simulator events
  useEffect(() => {
    if (!isSimulating) return;

    const sampleEvents = [
      { text: "Yeni kod deposu entegrasyonu başarıyla gözden geçirildi.", user: "Ali Can", avatar: "Ali" },
      { text: "Lansman slaydı üzerindeki son bütçe tabloları revize edildi.", user: "Duygu Arslan", avatar: "Duygu" },
      { text: "Problem analizi dokümanı güncellendi ve PDF olarak derlendi.", user: "Ayşe Yılmaz", avatar: "Ayse" },
      { text: "Miro iş modeli canva tahtası kilitlendi ve teslim edildi.", user: "Zeynep Demir", avatar: "Zeynep" },
      { text: "Teaser tanıtım videosu render işlemi başarıyla tamamlandı.", user: "Emre Polat", avatar: "Emre" },
      { text: "Kariyer testi arayüz prototipi Bolt.new üzerinden canlıya yüklendi.", user: "Caner Tekin", avatar: "Caner" },
      { text: "Pazarlama ve bülten içerikleri Canva paneline aktarıldı.", user: "Selin Öz", avatar: "Selin" },
      { text: "Yapay zeka prompt kütüphanesi optimize edildi ve testler başarıyla bitti.", user: "Elif Aydın", avatar: "Elif" }
    ];

    const sysMsgs = [
      "SİSTEM: Veri tabanı senkronizasyon kontrolleri yapıldı. Gecikme: 24 ms.",
      "SİSTEM: Cloud Run konteyner soket bağlantıları yenilendi.",
      "SİSTEM: CPU yük optimizasyon planı başarıyla devreye alındı.",
      "SİSTEM: Lider yetki tanımlama sertifikası güncellendi."
    ];

    const generateTimelineEvent = () => {
      // 30% chance for system message, 70% chance for user activity
      const isSys = Math.random() < 0.3;

      if (isSys) {
        const sysMsg = sysMsgs[Math.floor(Math.random() * sysMsgs.length)];
        setSimulationLogs(prev => [...prev, `[SİSTEM] - ${sysMsg}`]);
      } else {
        const randomEvent = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
        
        // 1. Terminal log
        const logMsg = `GÖREV - ${randomEvent.user} "${randomEvent.text}" işlemini gerçekleştirdi.`;
        setSimulationLogs(prev => [...prev, logMsg]);

        // 2. Activity stream list addition
        const newActivity: ActivityLog = {
          id: Date.now(),
          user: randomEvent.user,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomEvent.avatar}`,
          text: randomEvent.text,
          time: new Date().toISOString(),
          relativeTime: "Şimdi"
        };
        setActivities(prev => [newActivity, ...prev.slice(0, 12)]);
      }
    };

    // Run interval every 4.5 seconds
    const simulationTimer = setInterval(generateTimelineEvent, 4500);
    return () => clearInterval(simulationTimer);
  }, [isSimulating]);

  // Dynamically calculated percentages
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length || 10;
  const completionPercentage = (completedTasks / totalTasks) * 100;

  // CRUD actions for Team Members
  const handleAddMember = (newMem: Omit<TeamMember, 'id'>) => {
    const fresh: TeamMember = {
      ...newMem,
      id: members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1
    };
    setMembers(prev => [...prev, fresh]);
    
    // Log action to terminal
    const log = `TAKIM - Yeni ekip üyesi eklendi: ${fresh.name} (${fresh.role})`;
    setSimulationLogs(prev => [...prev, log]);

    // Add activity stream
    setActivities(prev => [{
      id: Date.now(),
      user: "Sistem (Siz)",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SystemAdmin",
      text: `Yeni ekip üyesi '${fresh.name}' başarıyla ekibe katıldı.`,
      time: new Date().toISOString(),
      relativeTime: "Şimdi"
    }, ...prev]);
  };

  const handleUpdateMember = (id: number, fields: Partial<TeamMember>) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...fields } : m));
    setSimulationLogs(prev => [...prev, `TAKIM - ${id} ID'li üye bilgileri revize edildi.`]);
  };

  const handleDeleteMember = (id: number) => {
    const deleted = members.find(m => m.id === id);
    setMembers(prev => prev.filter(m => m.id !== id));
    setSimulationLogs(prev => [...prev, `TAKIM - Üye takımdan ayrıldı: ${deleted?.name || 'Bilinmeyen'}`]);
  };

  // CRUD actions for Project Outputs
  const handleAddOutput = (newOut: Omit<ProjectOutput, 'id'>) => {
    const fresh: ProjectOutput = {
      ...newOut,
      id: outputs.length > 0 ? Math.max(...outputs.map(o => o.id)) + 1 : 1
    };
    setOutputs(prev => [...prev, fresh]);

    const log = `ÇIKTI - Projeye yeni çıktı belgesi eklendi: ${fresh.title} (${fresh.file})`;
    setSimulationLogs(prev => [...prev, log]);

    setActivities(prev => [{
      id: Date.now(),
      user: fresh.author,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Generative",
      text: `'${fresh.title}' projesinin yeni çıktısını başarıyla teslim etti.`,
      time: new Date().toISOString(),
      relativeTime: "Şimdi"
    }, ...prev]);
  };

  const handleDeleteOutput = (id: number) => {
    const deleted = outputs.find(o => o.id === id);
    setOutputs(prev => prev.filter(o => o.id !== id));
    setSimulationLogs(prev => [...prev, `ÇIKTI - Kaldırıldı: ${deleted?.title || 'Bilinmeyen'}`]);
  };

  // CRUD actions for Team Notes
  const handleAddNote = (newNote: Omit<TeamNote, 'id'>) => {
    const fresh: TeamNote = {
      ...newNote,
      id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1
    };
    setNotes(prev => [fresh, ...prev]);
    setSimulationLogs(prev => [...prev, `NOTLAR - "${fresh.title}" duyurusu panoya asıldı.`]);
  };

  const handleDeleteNote = (id: number) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    setSimulationLogs(prev => [...prev, `NOTLAR - Not panodan kaldırıldı.`]);
  };

  // CRUD actions for Tasks
  const handleAddTask = (newTask: Omit<TaskItem, 'id'>) => {
    const fresh: TaskItem = {
      ...newTask,
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1
    };
    setTasks(prev => [...prev, fresh]);
    setSimulationLogs(prev => [...prev, `GÖREVLER - Yeni iş paketi oluşturuldu: "${fresh.title}"`]);
  };

  const handleToggleTask = (id: number) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        setSimulationLogs(prevLogs => [
          ...prevLogs, 
          `GÖREVLER - "${t.title}" görevi ${nextState ? 'TAMAMLANDI' : 'DEVAM EDİYOR'} durumuna çekildi.`
        ]);
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  const handleDeleteTask = (id: number) => {
    const deleted = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    setSimulationLogs(prev => [...prev, `GÖREVLER - İş paketi iptal edildi: "${deleted?.title}"`]);
  };

  const handleSaveProjectInfo = (newName: string, newDesc: string, newTags: string[]) => {
    setProjectName(newName);
    setProjectDesc(newDesc);
    setProjectTags(newTags);
    
    setSimulationLogs(prev => [...prev, `AYARLAR - Proje başlık ve açıklaması güncellendi: ${newName}`]);
  };

  // Main UI Tab Router Render
  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column matching screenshot alignment */}
            <div className="lg:col-span-3">
              <TeamMembersSection
                members={members}
                onAddMember={handleAddMember}
                onUpdateMember={handleUpdateMember}
                onDeleteMember={handleDeleteMember}
              />
            </div>

            {/* Middle Grid Column matching screenshot outputs layout */}
            <div className="lg:col-span-6 space-y-6">
              <OutputsSection
                outputs={outputs}
                onAddOutput={handleAddOutput}
                onDeleteOutput={handleDeleteOutput}
                teamMembers={members.map(m => m.name)}
              />

              {/* Simple Project Summary block */}
              <div className="bg-[#111111] p-5 rounded-2xl border border-[#262626] shadow-xl">
                <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase font-bold block">
                  GENEL PROJE ÖZETİ
                </span>
                <p className="text-xs text-[#A3A3A3] leading-relaxed font-normal mt-2">
                  Bu çalışma alanı, liderlik ettiğiniz girişim projenizin tamamlanan tüm kısımlarını, analiz dokümanlarını, 
                  algoritmalarını ve sunum materyallerini tek elden yönetmenizi sağlar. Sol menü üzerinden proje görevlerini 
                  değiştirebilir, veri tabanı ve CPU simülatörünü aktif kalibre ederek canlı değişimleri takip edebilirsiniz.
                </p>
              </div>
            </div>

            {/* Right Column activity stream list and sticky notes */}
            <div className="lg:col-span-3">
              <RightSidebarPanel
                activities={activities}
                notes={notes}
                onAddNote={handleAddNote}
                onDeleteNote={handleDeleteNote}
                onClearActivities={() => setActivities([])}
              />
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="max-w-4xl mx-auto">
            <TeamMembersSection
              members={members}
              onAddMember={handleAddMember}
              onUpdateMember={handleUpdateMember}
              onDeleteMember={handleDeleteMember}
            />
          </div>
        );

      case 'tasks':
        return (
          <div className="max-w-4xl mx-auto">
            <ProjectPlanTab
              tasks={tasks}
              members={members}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          </div>
        );

      case 'outputs':
        return (
          <div className="max-w-5xl mx-auto">
            <OutputsSection
              outputs={outputs}
              onAddOutput={handleAddOutput}
              onDeleteOutput={handleDeleteOutput}
              teamMembers={members.map(m => m.name)}
            />
          </div>
        );

      case 'presentation':
        return (
          <div className="max-w-5xl mx-auto">
            <PresentationModeTab outputs={outputs} />
          </div>
        );

      case 'realtime':
        return (
          <div className="max-w-5xl mx-auto">
            <RealTimeConsoleTab
              isSimulating={isSimulating}
              setIsSimulating={setIsSimulating}
              simulationLogs={simulationLogs}
              onClearLogs={() => setSimulationLogs(["Terminal temizleme tetiklendi."])}
              completionRate={completionPercentage}
            />
          </div>
        );

      case 'brand-settings':
        return (
          <div className="max-w-5xl mx-auto">
            <BrandSettingsTab
              siteLogoText={siteLogoText}
              setSiteLogoText={setSiteLogoText}
              siteTagline={siteTagline}
              setSiteTagline={setSiteTagline}
              siteIconText={siteIconText}
              setSiteIconText={setSiteIconText}
              siteFooterText={siteFooterText}
              setSiteFooterText={setSiteFooterText}
              brandColorTheme={brandColorTheme}
              setBrandColorTheme={setBrandColorTheme}
              projectName={projectName}
              setProjectName={setProjectName}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E0E0E0] antialiased font-sans flex select-none">
      
      {/* Absolute Left Sidebar controller */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        completionRate={completionPercentage}
        completedTasksCount={completedTasks}
        totalTasksCount={totalTasks}
        isSimulating={isSimulating}
        siteLogoText={siteLogoText}
        siteTagline={siteTagline}
        brandColorTheme={brandColorTheme}
      />

      {/* Main Panel Area containing sliding gap content */}
      <main className="flex-1 pl-64 min-h-screen flex flex-col justify-between">
        
        {/* Top Header Navigation Panel */}
        <header className="px-8 py-5 bg-[#0A0A0A]/80 border-b border-[#262626] sticky top-0 backdrop-blur-md z-20 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-[#A3A3A3] font-mono tracking-widest uppercase font-bold">
              YÖNETİM KONTROL MERKEZİ
            </span>
            <h1 className="text-base font-serif italic text-white tracking-wide mt-0.5">
              {activeTab === 'dashboard' ? 'Ana Yönetim Paneli' : 
               activeTab === 'team' ? 'Takım Üyeleri Kataloğu' : 
               activeTab === 'tasks' ? 'Görev Dağıtımı & Proje Planı' : 
               activeTab === 'outputs' ? 'Proje Geliştirme Çıktıları' : 
               activeTab === 'presentation' ? 'Restoratif Sunum Slayt Odası' : 
               activeTab === 'brand-settings' ? 'Marka & Arayüz Logo Konfigüratörü' :
               'Sistem İzleme Frekans Konsolu'}
            </h1>
          </div>

          {/* Clock stats widget and Simulation Indicator on Right of Header */}
          <div className="flex items-center gap-4 text-xs font-mono">
            {isSimulating && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/25 text-amber-500 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[9px] font-bold">CANLI VERİ AKIŞI</span>
              </div>
            )}

            <div className="flex items-center gap-2 px-3 py-1 bg-[#121212] border border-[#262626] rounded-lg text-[#E0E0E0] text-[11px]">
              <Clock size={12} className="text-[#A3A3A3]" />
              <span>{currentTimeStr || "05:14:21"}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Workspace wrapper content */}
        <div className="p-8 space-y-6 flex-1 bg-[#0A0A0A]">
          {/* Always show the upper visual progress steps timeline on Main Dashboard */}
          {activeTab === 'dashboard' && (
            <>
              <HeaderSteps />
              
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
                <div className="xl:col-span-8">
                  <ProjectHeaderCard 
                    name={projectName} 
                    description={projectDesc} 
                    tags={projectTags} 
                    onSave={handleSaveProjectInfo}
                    siteIconText={siteIconText}
                    brandColorTheme={brandColorTheme}
                  />
                </div>
                <div className="xl:col-span-4">
                  <QuickMetrics
                    memberCount={members.length}
                    completedTasksCount={completedTasks}
                    totalTasksCount={totalTasks}
                    totalOutputsCount={outputs.length}
                    completionPercentage={completionPercentage}
                  />
                </div>
              </div>
            </>
          )}

          {/* Dynamic screen output based on route */}
          {renderTabContent()}
        </div>

        {/* Footer info brand */}
        <footer className="mx-8 py-5 border-t border-[#262626] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#525252] font-mono">
          <span>{siteFooterText}</span>
          <div className="flex items-center gap-3 mt-2 sm:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Kullanım Şartları</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer transition-colors">Veri Gizliliği</span>
          </div>
        </footer>

      </main>

    </div>
  );
}
