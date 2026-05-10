import type { Team } from "../types";

type Props = { teams: [Team, Team]; activeTeam: 0 | 1 };

export function Scoreboard({ teams, activeTeam }: Props) {
  return (
    <div className="scoreboard">
      {teams.map((t, i) => (
        <div
          key={i}
          className={`team team-${i}${activeTeam === i ? " active" : ""}`}
        >
          <div className="team-info">
            <div className="team-name">{t.name}</div>
            {activeTeam === i && <div className="team-tag">picks next</div>}
          </div>
          <div className="team-score">{t.score}</div>
        </div>
      ))}
    </div>
  );
}
