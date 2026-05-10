export type Question = {
  prompt: string;
  // Convention: options[0] is the correct answer. The app shuffles for display.
  options: [string, string, string, string];
};

export type Category = {
  name: string;
  questions: Question[];
};

export type Board = {
  rowValues: number[];
  categories: Category[];
};

export type Team = { name: string; score: number };

export type Phase = "setup" | "play" | "done";

export type Outcome = "pending" | "won" | "lost";

export type GameState = {
  phase: Phase;
  teams: [Team, Team];
  activeTeam: 0 | 1;
  board: Board;
  usedCells: Record<string, true>;
  activeCell: { catIdx: number; rowIdx: number } | null;
  attemptTeam: 0 | 1;
  wrongPicks: number[];
  outcome: Outcome;
};
