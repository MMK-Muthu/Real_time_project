export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  technology: string;
  company?: string;
  experience: 'Intern' | 'Junior' | 'Mid' | 'Senior';
  tags: string[];
  prompt: string;
  aiAnswer: string;
  relatedIds: string[];
}

export interface CompanyStat {
  id: string;
  name: string;
  slug: string;
  logoLetter: string;
  accent: string;
  totalQuestions: number;
  recentInterviews: number;
  topTopics: { name: string; count: number }[];
  timeline: { month: string; count: number; sentiment: 'positive' | 'neutral' | 'mixed' }[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'pro' | 'admin';
  joined: string;
  status: 'active' | 'suspended';
}

export interface ChatThread {
  id: string;
  title: string;
  updatedAt: string;
}
