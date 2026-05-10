import type { Team } from "../types";

type Props = { teams: [Team, Team]; onReset: () => void };

export function Winner({ teams, onReset }: Props) {
  const [a, b] = teams;
  let headline: string;
  if (a.score > b.score) headline = `${a.name} wins!`;
  else if (b.score > a.score) headline = `${b.name} wins!`;
  else headline = "It's a tie!";

  return (
    <div className="winner">
      <h2>{headline}</h2>
      <div className="final-scores">
        <div>
          <div className="final-name team-0-text">{a.name}</div>
          <div className="final-score">{a.score}</div>
        </div>
        <div>
          <div className="final-name team-1-text">{b.name}</div>
          <div className="final-score">{b.score}</div>
        </div>
      </div>
      <button className="primary" onClick={onReset}>
        New game
      </button>
    </div>
  );
}
