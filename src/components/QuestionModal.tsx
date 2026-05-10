import { useMemo } from "react";
import type { Board, Outcome, Team } from "../types";

type Props = {
  board: Board;
  cell: { catIdx: number; rowIdx: number };
  attemptTeam: 0 | 1;
  wrongPicks: number[];
  outcome: Outcome;
  teams: [Team, Team];
  onAnswer: (originalIdx: number) => void;
  onContinue: () => void;
  onCancel: () => void;
};

const LETTERS = ["A", "B", "C", "D"];

function shuffledIndices(): number[] {
  const arr = [0, 1, 2, 3];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuestionModal({
  board,
  cell,
  attemptTeam,
  wrongPicks,
  outcome,
  teams,
  onAnswer,
  onContinue,
  onCancel,
}: Props) {
  const value = board.rowValues[cell.rowIdx];
  const cat = board.categories[cell.catIdx];
  const question = cat.questions[cell.rowIdx];

  // Shuffle once per question (keyed on cell coords).
  const order = useMemo(
    () => shuffledIndices(),
    [cell.catIdx, cell.rowIdx]
  );

  const resolved = outcome !== "pending";
  const isSteal = wrongPicks.length === 1 && outcome === "pending";

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget && !resolved && wrongPicks.length === 0) {
          onCancel();
        }
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-meta">
          <span>{cat.name}</span>
          <span>{value} pts</span>
        </div>

        <div className="prompt">{question.prompt}</div>

        <div
          className={`status${
            outcome === "won"
              ? " status-won"
              : outcome === "lost"
                ? " status-lost"
                : isSteal
                  ? " status-steal"
                  : ""
          }`}
        >
          {outcome === "pending" && !isSteal && (
            <>
              <span className={`status-team team-${attemptTeam}-text`}>
                {teams[attemptTeam].name}
              </span>{" "}
              — pick an answer
            </>
          )}
          {isSteal && (
            <>
              Steal for{" "}
              <span className={`status-team team-${attemptTeam}-text`}>
                {teams[attemptTeam].name}
              </span>
            </>
          )}
          {outcome === "won" && (
            <>
              <span className={`status-team team-${attemptTeam}-text`}>
                {teams[attemptTeam].name}
              </span>{" "}
              wins +{value}!
            </>
          )}
          {outcome === "lost" && <>Nobody got it.</>}
        </div>

        <div className="options">
          {order.map((originalIdx, displayIdx) => {
            const isWrong = wrongPicks.includes(originalIdx);
            const isCorrectOption = originalIdx === 0;
            const showCorrect = resolved && isCorrectOption;
            const disabled = resolved || isWrong;

            let cls = "option";
            if (isWrong) cls += " option-wrong";
            if (showCorrect) cls += " option-correct";

            return (
              <button
                key={originalIdx}
                className={cls}
                disabled={disabled}
                onClick={() => onAnswer(originalIdx)}
              >
                <span className="option-letter">{LETTERS[displayIdx]}</span>
                <span className="option-text">
                  {question.options[originalIdx]}
                </span>
              </button>
            );
          })}
        </div>

        {resolved && (
          <button className="primary" onClick={onContinue}>
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
