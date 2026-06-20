export interface TeamMember {
  id: number;
  name: string;
  role: string;
  photo: string;
  status: 'Tamamlandı' | 'Devam Ediyor' | 'Beklemede';
  lastDeliveryDate: string;
  tasksCompleted: number;
  totalTasks: number;
}

export interface ProjectOutput {
  id: number;
  title: string;
  author: string;
  file: string;
  platforms: string[];
  type: 'pdf' | 'zip' | 'mp4' | 'link' | 'pptx';
  description: string;
  previewImg?: string;
  timeAdded: string;
  fileData?: string; // Base64 data-url store
}

export interface ActivityLog {
  id: number;
  user: string;
  avatar: string;
  text: string;
  time: string; // ISO or readable string
  relativeTime: string;
}

export interface TeamNote {
  id: number;
  title: string;
  text: string;
  date: string;
  type: 'leader' | 'general' | 'reminder';
}

export interface TaskItem {
  id: number;
  title: string;
  assignedTo: string;
  completed: boolean;
  dueDate: string;
}
