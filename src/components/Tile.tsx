type Props = { value: number; used: boolean; onClick: () => void };

export function Tile({ value, used, onClick }: Props) {
  return (
    <button
      className={`tile${used ? " used" : ""}`}
      onClick={onClick}
      disabled={used}
      aria-label={used ? "Used tile" : `${value} points`}
    >
      {used ? "" : value}
    </button>
  );
}
