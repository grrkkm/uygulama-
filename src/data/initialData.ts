import { TeamMember, ProjectOutput, ActivityLog, TeamNote, TaskItem } from '../types';

export const initialMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ayşe Yılmaz",
    role: "Problem Analisti",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 2,
    name: "Mehmet Kaya",
    role: "Araştırmacı Uzman",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehmet",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 3,
    name: "Zeynep Demir",
    role: "İş Modeli Uzmanı",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zeynep",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 4,
    name: "Ali Can",
    role: "AI Mimarı",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ali",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 5,
    name: "Elif Aydın",
    role: "Prompt Mühendisi",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elif",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 6,
    name: "Burak Yıldız",
    role: "Tasarımcı (Marka)",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Burak",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 7,
    name: "Selin Öz",
    role: "İçerik Tasarımcısı",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Selin",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 3,
    totalTasks: 4
  },
  {
    id: 8,
    name: "Emre Polat",
    role: "Video Yapımcısı",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emre",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 9,
    name: "Caner Tekin",
    role: "Prototip Geliştirici",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Caner",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  },
  {
    id: 10,
    name: "Duygu Arslan",
    role: "Sunum ve Yatırımcı İlişkileri",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Duygu",
    status: "Tamamlandı",
    lastDeliveryDate: "20.05.2024",
    tasksCompleted: 4,
    totalTasks: 4
  }
];

export const initialOutputs: ProjectOutput[] = [
  {
    id: 1,
    title: "1. PROBLEM ANALİZİ",
    author: "Ayşe Yılmaz",
    file: "problem-analizi.pdf",
    platforms: ["ChatGPT", "Notion"],
    type: "pdf",
    description: "Kariyer danışmanlığındaki temel yapısal sorunlar, öğrenci hedef belirleme zorlukları ve pazar boşlukları analizi.",
    timeAdded: "2 gün önce"
  },
  {
    id: 2,
    title: "2. ARAŞTIRMA RAPORU",
    author: "Mehmet Kaya",
    file: "arastirma-raporu.pdf",
    platforms: ["Perplexity", "Scholar"],
    type: "pdf",
    description: "Yapay zeka yönlendirmeli algoritmaların etkinliği ve mevcut EdTech kısıtlamaları hakkında literatür ve pazar araştırması.",
    timeAdded: "2 gün önce"
  },
  {
    id: 3,
    title: "3. İŞ MODELİ CANVASI",
    author: "Zeynep Demir",
    file: "is-modeli-canvas.pdf",
    platforms: ["Canvanizer", "Miro"],
    type: "pdf",
    description: "Gelir modelleri, temel maliyet kalemleri, değer önerisi ve AI Kariyer platformunun müşteri segmentleri analizi.",
    timeAdded: "1 gün önce"
  },
  {
    id: 4,
    title: "4. AI KULLANIM PLANI",
    author: "Ali Can",
    file: "ai-kullanim-plani.pdf",
    platforms: ["ChatGPT", "Whimsical"],
    type: "pdf",
    description: "Kariyer eşleştirme algoritmalarında kullanılacak LLM entegrasyon şeması ve Prompt zinciri mimarisi.",
    timeAdded: "1 gün önce"
  },
  {
    id: 5,
    title: "5. PROMPT KÜTÜPHANESİ",
    author: "Elif Aydın",
    file: "prompt-kutuphanesi.pdf",
    platforms: ["ChatGPT", "PromptBase"],
    type: "pdf",
    description: "Öğrencilerin ilgi alanlarına göre detaylı kariyer tavsiyeleri üreten test edilmiş, optimize AI promptları seti.",
    timeAdded: "1 gün önce"
  },
  {
    id: 6,
    title: "6. LOGO & MARKA KİTİ",
    author: "Burak Yıldız",
    file: "logo-marka-kiti.zip",
    platforms: ["Canva", "Looka"],
    type: "zip",
    description: "AI Nova markasına ait vektörel logo, renk şeması, tipografi setleri ve sosyal medya görsel şablonları.",
    timeAdded: "2 gün önce"
  },
  {
    id: 7,
    title: "7. İÇERİK DOSYASI",
    author: "Selin Öz",
    file: "icerik-dosyasi.pdf",
    platforms: ["ChatGPT", "Canva"],
    type: "pdf",
    description: "Lansman kampanya içerikleri, reklam metinleri ve öğrencilere yönelik bilgilendirici blog bülteni taslakları.",
    timeAdded: "2 gün önce"
  },
  {
    id: 8,
    title: "8. TANITIM VİDEOSU",
    author: "Emre Polat",
    file: "tanitim-videosu.mp4",
    platforms: ["Pictory", "CapCut"],
    type: "mp4",
    description: "Yapay zeka destekli seslendirme içeren, platformun çalışma mantığını ve öğrenci faydalarını anlatan 1 dakikalık teaser.",
    timeAdded: "3 saat önce"
  },
  {
    id: 9,
    title: "9. PROTOTİP / DEMO",
    author: "Caner Tekin",
    file: "prototip-demo.mp4",
    platforms: ["Lovable", "Bolt"],
    type: "mp4",
    description: "Öğrenci arayüzü, interaktif kariyer testi ve AI sohbet modülünü barındıran tam işlevsel Figma ve web prototipi.",
    timeAdded: "3 saat önce"
  },
  {
    id: 10,
    title: "10. PITCH DECK",
    author: "Duygu Arslan",
    file: "pitch-deck.pdf",
    platforms: ["Tome", "Canva"],
    type: "pdf",
    description: "Yatırımcılara sunulacak olan 10 slaytlık pazar büyüklüğü, finansal projeksiyonlar ve takım özetini içeren sunum dosyası.",
    timeAdded: "20.05.2024"
  }
];

export const initialActivities: ActivityLog[] = [
  {
    id: 1,
    user: "Ayşe Yılmaz",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse",
    text: "Problem analizi dosyasını yükledi.",
    time: "2026-06-18T10:30:00Z",
    relativeTime: "2 gün önce"
  },
  {
    id: 2,
    user: "Mehmet Kaya",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mehmet",
    text: "Araştırma raporunu güncelledi.",
    time: "2026-06-18T14:15:00Z",
    relativeTime: "2 gün önce"
  },
  {
    id: 3,
    user: "Lider (Siz)",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leader",
    text: "İş modeli canvas'ını onayladı.",
    time: "2026-06-19T09:00:00Z",
    relativeTime: "1 gün önce"
  },
  {
    id: 4,
    user: "Elif Aydın",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elif",
    text: "Prompt kütüphanesini ekledi.",
    time: "2026-06-19T17:45:00Z",
    relativeTime: "19 saat önce"
  },
  {
    id: 5,
    user: "Emre Polat",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emre",
    text: "Tanıtım videosunu yükledi.",
    time: "2026-06-20T02:20:00Z",
    relativeTime: "3 saat önce"
  }
];

export const initialNotes: TeamNote[] = [
  {
    id: 1,
    title: "Lider Notu",
    text: "Sunum için son provayı bugün 17:00'de yapacağız. Herkes hazır olsun.",
    date: "20.05.2024",
    type: "leader"
  },
  {
    id: 2,
    title: "Genel Not",
    text: "Pitch deck içeriği son kez gözden geçirildi, yatırımcı beklentilerine göre onaylandı.",
    date: "20.05.2024",
    type: "general"
  },
  {
    id: 3,
    title: "Önemli Hatırlatma",
    text: "Yatırımcı sunumu öncesi her üye kendi sunum kısmını test etmeli. Sunum 5 dk ile sınırlıdır.",
    date: "20.05.2024",
    type: "reminder"
  }
];

export const initialTasks: TaskItem[] = [
  { id: 1, title: "Hedef Analizi", assignedTo: "Ayşe Yılmaz", completed: true, dueDate: "20.05.2024" },
  { id: 2, title: "Pazar Büyüklüğü Araştırması", assignedTo: "Mehmet Kaya", completed: true, dueDate: "20.05.2024" },
  { id: 3, title: "Finansal Planlama", assignedTo: "Zeynep Demir", completed: true, dueDate: "20.05.2024" },
  { id: 4, title: "Sistem Mimarisi Çizimi", assignedTo: "Ali Can", completed: true, dueDate: "20.05.2024" },
  { id: 5, title: "Prompt Optimizasyonu", assignedTo: "Elif Aydın", completed: true, dueDate: "20.05.2024" },
  { id: 6, title: "Arayüz Tasarımı", assignedTo: "Burak Yıldız", completed: true, dueDate: "20.05.2024" },
  { id: 7, title: "Sosyal Medya Planı", assignedTo: "Selin Öz", completed: false, dueDate: "22.05.2024" },
  { id: 8, title: "Video Kurgusu", assignedTo: "Emre Polat", completed: true, dueDate: "20.05.2024" },
  { id: 9, title: "AI Modül Entegrasyonu", assignedTo: "Caner Tekin", completed: true, dueDate: "20.05.2024" },
  { id: 10, title: "Yatırımcı Dosyası Hazırlama", assignedTo: "Duygu Arslan", completed: true, dueDate: "20.05.2024" }
];
