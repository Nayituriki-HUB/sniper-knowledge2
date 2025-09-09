
export enum GameState {
  Start,
  Loading,
  Playing,
  RoundOver,
  GameOver,
  Upgrading,
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  realKnowledge: string;
}

export type Topic = 'General Knowledge' | 'Science & Nature' | 'History' | 'Movies' | 'Video Games';
