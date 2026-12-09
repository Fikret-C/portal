export type UserRole = 'teacher' | 'student';

export type GradeLevel = 5 | 6 | 7 | 8;

export interface AuthUser {
  role: UserRole;
  name: string;
  grade?: GradeLevel;
  schoolName?: string;
}

export interface DailyQuote {
  id: string;
  text: string;
  author: string;
  theme: string;
}

export interface WeekPlan {
  week: number;
  term: 1 | 2;
  dateRange: string;
  unit: string;
  topic: string;
  outcomeCode: string;
  outcomeText: string;
  maarifSkill: string;
  activityTitle: string;
  activityDescription: string;
  methods: string;
  materials: string;
  assessment: string;
  hours: number;
}

export type ActivityCategory =
  | 'Algoritma & Akış'
  | 'Blok Kodlama'
  | 'Python'
  | 'Robotik & IoT'
  | 'Yapay Zeka'
  | 'Veri & Ofis'
  | 'Web & Tasarım'
  | 'Dijital Güvenlik';

export interface PracticeActivity {
  id: string;
  grade: GradeLevel;
  category: ActivityCategory;
  title: string;
  duration: string;
  summary: string;
  objectives: string[];
  steps: string[];
  codeLanguage?: string;
  codeSnippet?: string;
  teacherNote: string;
}

export interface MaarifQuestion {
  id: string;
  grade: GradeLevel;
  unit: string;
  type: 'multiple-choice' | 'maarif-open';
  context: string;
  question: string;
  options?: string[];
  correctIndex?: number;
  explanation: string;
  maarifCriteria?: string[];
  skillTag: string;
}

export interface CommunityMaterial {
  id: string;
  title: string;
  author: string;
  grade: GradeLevel | 'Tümü';
  category: 'Ders Planı' | 'Etkinlik Kağıdı' | 'Kod Projesi' | 'Sunum' | 'Sınav';
  description: string;
  contentSummary: string;
  likes: number;
  downloads: number;
  createdAt: string;
  shareCode: string;
}

export interface ForumReply {
  id: string;
  author: string;
  role: UserRole;
  content: string;
  createdAt: string;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  category: 'Maarif Modeli' | 'Robotik & Kodlama' | 'Yapay Zeka' | 'Sınıf Yönetimi' | 'Ölçme & Sınav';
  content: string;
  createdAt: string;
  solved: boolean;
  likes: number;
  replies: ForumReply[];
}

export interface QrPayload {
  title: string;
  subtitle: string;
  url: string;
}

export interface GameScoreEntry {
  player: string;
  game: string;
  score: number;
  date: string;
}

export type VisualDiagramType =
  | 'hardware'
  | 'files'
  | 'security'
  | 'network'
  | 'office'
  | 'flowchart'
  | 'blocks'
  | 'binary'
  | 'spreadsheet'
  | 'python'
  | 'crypto'
  | 'ai'
  | 'robotics'
  | 'web'
  | 'project';

export interface LessonVideoSlide {
  title: string;
  caption: string;
  narration: string;
  highlights: string[];
  codeOrFormula?: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  example?: string;
}

export interface WeeklyLessonContent {
  grade: GradeLevel;
  week: number;
  unit: string;
  topic: string;
  outcomeCode: string;
  diagramType: VisualDiagramType;
  introHook: string;
  didYouKnow: string;
  sections: LessonSection[];
  keyTerms: { term: string; definition: string }[];
  checkpointQuestion: string;
  checkpointAnswer: string;
  videoSlides: LessonVideoSlide[];
}

export interface TextbookChapter {
  id: string;
  grade: GradeLevel;
  unitNumber: number;
  title: string;
  subtitle: string;
  diagramType: VisualDiagramType;
  summary: string;
  didYouKnow: string;
  sections: LessonSection[];
  keyTerms: { term: string; definition: string }[];
  reviewQuestions: { q: string; a: string }[];
}

export type ActiveView =
  | 'dashboard'
  | 'curriculum'
  | 'textbook'
  | 'activities'
  | 'ai-workshop'
  | 'robotics'
  | 'tests'
  | 'games'
  | 'community'
  | 'forum';
