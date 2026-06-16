export interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  explanation: string;
}

export interface QuizState {
  score: number;
  currentQuestionIndex: number;
  answers: { [questionId: string]: number | null }; // index of chosen option, or null if skipped
  isAnswered: boolean;
  timeRemaining: number;
  isFinished: boolean;
  category: string | null;
  elapsedTime: number; // total duration of active quiz in seconds
}

export interface LeaderboardEntry {
  name: string;
  category: string;
  score: number;
  accuracy: number; // percentage
  date: string;
}

export type CategoryKey = 'Java' | 'Python' | 'JavaScript' | 'DSA' | 'General Knowledge';

export interface CategoryInfo {
  key: CategoryKey;
  title: string;
  iconName: string;
  description: string;
  color: string; // CSS color theme variable
}
