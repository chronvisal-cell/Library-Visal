export type GradeLevel = 'all' | 'primary' | 'junior' | 'high' | 'bacii';

export type MathTopic = 'all' | 'algebra' | 'geometry' | 'trigonometry' | 'calculus' | 'statistics';

export type DocumentCategory = 'all' | 'exam' | 'textbook' | 'worksheet' | 'user_upload';

export interface Lesson {
  id: string;
  title: string;
  level: GradeLevel;
  levelName: string;
  topic: MathTopic;
  topicName: string;
  author: string;
  desc: string;
  formulas: string[];
  example: string;
  fullContent?: string;
  isSaved?: boolean;
}

export interface DocumentItem {
  id: string;
  title: string;
  level: GradeLevel;
  levelName: string;
  category: DocumentCategory;
  categoryName: string;
  author: string;
  desc: string;
  fileType: 'pdf' | 'image' | 'doc';
  fileSize: string;
  price: number;
  priceFormatted: string;
  dateAdded: string;
  downloadUrl?: string;
  isUserUploaded?: boolean;
  isUnlocked?: boolean;
  pages?: {
    title: string;
    content: string;
  }[];
}

export interface QuizOption {
  text: string;
  correct: boolean;
}

export interface QuizQuestion {
  id: string;
  level: string;
  topic: string;
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface PasscodeItem {
  code: string;
  type: string;
  status: 'Active' | 'Used';
  isMaster: boolean;
  appliesTo: string; // 'all' or specific docId
  usedBy?: string | null;
  usedAt?: string | null;
  unlocksDocId?: string;
}

export interface StudentProfile {
  name: string;
  grade: string;
  school: string;
  avatar: string;
  xp: number;
}
