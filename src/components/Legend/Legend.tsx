import "./Legend.css";

type Props = {
  label: string;
  count: number;
};

export default function Legend({ label, count }: Props) {
  return (
    <div className="legend">
      <div className="legend-title">{label}</div>
      <div className="legend-count">
        Liczba obiektów: <strong>{count}</strong>
      </div>
    </div>
  );
}





