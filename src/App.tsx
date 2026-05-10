import { useReducer } from "react";
import boardData from "./data/questions.json";
import type { Board } from "./types";
import { gameReducer, initialState } from "./gameReducer";
import { Setup } from "./components/Setup";
import { Board as BoardView } from "./components/Board";
import { Scoreboard } from "./components/Scoreboard";
import { QuestionModal } from "./components/QuestionModal";
import { Winner } from "./components/Winner";

const board = boardData as Board;

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, board, initialState);

  return (
    <div className="app">
      <h1 className="app-title">Quiz Duel</h1>

      {state.phase === "setup" && (
        <Setup
          onStart={(teamNames, firstTeam) =>
            dispatch({ type: "START_GAME", teamNames, firstTeam })
          }
        />
      )}

      {state.phase === "play" && (
        <>
          <Scoreboard teams={state.teams} activeTeam={state.activeTeam} />
          <BoardView
            board={state.board}
            usedCells={state.usedCells}
            onPick={(catIdx, rowIdx) =>
              dispatch({ type: "PICK_TILE", catIdx, rowIdx })
            }
          />
          {state.activeCell && (
            <QuestionModal
              board={state.board}
              cell={state.activeCell}
              attemptTeam={state.attemptTeam}
              wrongPicks={state.wrongPicks}
              outcome={state.outcome}
              teams={state.teams}
              onAnswer={(originalIdx) =>
                dispatch({ type: "ANSWER", originalIdx })
              }
              onContinue={() => dispatch({ type: "CONTINUE" })}
              onCancel={() => dispatch({ type: "CANCEL" })}
            />
          )}
        </>
      )}

      {state.phase === "done" && (
        <Winner teams={state.teams} onReset={() => dispatch({ type: "RESET" })} />
      )}
    </div>
  );
}
