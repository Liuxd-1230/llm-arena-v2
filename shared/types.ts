export interface Entry {
  id: number;
  blindId: string;
  dim: string;
  diff: string;
  questionName: string;
  model: string;
  answer: string;
  score?: ScoreResult;
  timestamp: string;
}

export interface ScoreResult {
  total_score: number;
  max_score: number;
  breakdown: Record<string, boolean | number>;
  comment?: string;
  auto?: boolean;
}

export interface ArenaExport {
  version: number;
  entries: Entry[];
  nextId: number;
  revealed: boolean;
  exportedAt?: string;
}

export interface Dimension {
  id: string;
  name: string;
  icon: string;
  color: string;
  desc: string;
  autoScore: boolean;
  scoreFn?: string;
  isCode?: boolean;
}

export interface Difficulty {
  id: string;
  name: string;
  emoji: string;
  max: number;
}

export interface Question {
  dim: string;
  diff: string;
  name: string;
  prompt: string;
  isCode?: boolean;
  rubric_profile?: string;
}
