import type { Board as BoardT } from "../types";
import { Tile } from "./Tile";

type Props = {
  board: BoardT;
  usedCells: Record<string, true>;
  onPick: (catIdx: number, rowIdx: number) => void;
};

export function Board({ board, usedCells, onPick }: Props) {
  return (
    <div
      className="board"
      style={{
        gridTemplateColumns: `repeat(${board.categories.length}, 1fr)`,
      }}
    >
      {board.categories.map((cat, catIdx) => (
        <div key={`cat-${catIdx}`} className="cat-header">
          {cat.name}
        </div>
      ))}

      {board.rowValues.map((value, rowIdx) =>
        board.categories.map((_, catIdx) => (
          <Tile
            key={`${catIdx}-${rowIdx}`}
            value={value}
            used={!!usedCells[`${catIdx}-${rowIdx}`]}
            onClick={() => onPick(catIdx, rowIdx)}
          />
        ))
      )}
    </div>
  );
}
