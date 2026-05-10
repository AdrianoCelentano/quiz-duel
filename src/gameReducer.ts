import type { Board, GameState } from "./types";

export type Action =
  | { type: "START_GAME"; teamNames: [string, string]; firstTeam: 0 | 1 }
  | { type: "PICK_TILE"; catIdx: number; rowIdx: number }
  | { type: "ANSWER"; originalIdx: number }
  | { type: "CONTINUE" }
  | { type: "CANCEL" }
  | { type: "RESET" };

const totalTiles = (board: Board) =>
  board.categories.length * board.rowValues.length;

export function initialState(board: Board): GameState {
  return {
    phase: "setup",
    teams: [
      { name: "Team A", score: 0 },
      { name: "Team B", score: 0 },
    ],
    activeTeam: 0,
    board,
    usedCells: {},
    activeCell: null,
    attemptTeam: 0,
    wrongPicks: [],
    outcome: "pending",
  };
}

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "START_GAME":
      return {
        ...state,
        phase: "play",
        teams: [
          { name: action.teamNames[0].trim() || "Team A", score: 0 },
          { name: action.teamNames[1].trim() || "Team B", score: 0 },
        ],
        activeTeam: action.firstTeam,
        usedCells: {},
        activeCell: null,
        attemptTeam: action.firstTeam,
        wrongPicks: [],
        outcome: "pending",
      };

    case "PICK_TILE": {
      const key = `${action.catIdx}-${action.rowIdx}`;
      if (state.usedCells[key]) return state;
      return {
        ...state,
        activeCell: { catIdx: action.catIdx, rowIdx: action.rowIdx },
        attemptTeam: state.activeTeam,
        wrongPicks: [],
        outcome: "pending",
      };
    }

    case "ANSWER": {
      if (!state.activeCell || state.outcome !== "pending") return state;
      const value = state.board.rowValues[state.activeCell.rowIdx];

      if (action.originalIdx === 0) {
        // Correct: award points to the attempting team, they get/keep control.
        const winner = state.attemptTeam;
        const teams: [GameState["teams"][0], GameState["teams"][1]] = [
          state.teams[0],
          state.teams[1],
        ];
        teams[winner] = { ...teams[winner], score: teams[winner].score + value };
        return {
          ...state,
          teams,
          activeTeam: winner,
          outcome: "won",
        };
      }

      // Wrong pick.
      const newWrong = [...state.wrongPicks, action.originalIdx];
      if (newWrong.length === 1) {
        // First wrong → other team gets a steal attempt.
        return {
          ...state,
          wrongPicks: newWrong,
          attemptTeam: (1 - state.attemptTeam) as 0 | 1,
          outcome: "pending",
        };
      }
      // Both teams missed.
      return {
        ...state,
        wrongPicks: newWrong,
        outcome: "lost",
      };
    }

    case "CONTINUE": {
      if (!state.activeCell) return state;
      const { catIdx, rowIdx } = state.activeCell;
      const key = `${catIdx}-${rowIdx}`;
      const newUsed: Record<string, true> = { ...state.usedCells, [key]: true };
      const done = Object.keys(newUsed).length === totalTiles(state.board);
      return {
        ...state,
        usedCells: newUsed,
        activeCell: null,
        wrongPicks: [],
        outcome: "pending",
        phase: done ? "done" : "play",
      };
    }

    case "CANCEL":
      return {
        ...state,
        activeCell: null,
        wrongPicks: [],
        outcome: "pending",
        attemptTeam: state.activeTeam,
      };

    case "RESET":
      return initialState(state.board);
  }
}
