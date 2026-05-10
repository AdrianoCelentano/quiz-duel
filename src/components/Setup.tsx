import { useState } from "react";

type Props = {
  onStart: (teamNames: [string, string], firstTeam: 0 | 1) => void;
};

export function Setup({ onStart }: Props) {
  const [a, setA] = useState("Team A");
  const [b, setB] = useState("Team B");
  const [first, setFirst] = useState<0 | 1>(0);

  return (
    <div className="setup">
      <h2>New Game</h2>

      <label>
        Team 1 name
        <input value={a} onChange={(e) => setA(e.target.value)} />
      </label>

      <label>
        Team 2 name
        <input value={b} onChange={(e) => setB(e.target.value)} />
      </label>

      <fieldset className="first-team">
        <legend>Who picks first?</legend>
        <label>
          <input
            type="radio"
            name="first"
            checked={first === 0}
            onChange={() => setFirst(0)}
          />
          {a.trim() || "Team 1"}
        </label>
        <label>
          <input
            type="radio"
            name="first"
            checked={first === 1}
            onChange={() => setFirst(1)}
          />
          {b.trim() || "Team 2"}
        </label>
      </fieldset>

      <button className="primary" onClick={() => onStart([a, b], first)}>
        Start Game
      </button>
    </div>
  );
}
