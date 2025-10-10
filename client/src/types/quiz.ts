export type ProfileKey = "curador" | "mediador" | "martir" | "equilibrado";

export interface QuizOption {
  text: string;
  profile: ProfileKey;
  score: number;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: QuizOption[];
}

export interface QuizAnswer {
  questionId: number;
  optionIndex: number;
  profile: ProfileKey;
  score: number;
}

export interface QuizScores {
  curador: number;
  mediador: number;
  martir: number;
  equilibrado: number;
}

export interface ProfileData {
  title: string;
  emoji: string;
  description: string;
  insight: string;
  color: string;
}
