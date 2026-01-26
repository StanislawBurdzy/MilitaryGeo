import "./StyleControls.css";

type Props = {
  color: string;
  weight: number;
  opacity: number;
  onChangeColor: (value: string) => void;
  onChangeWeight: (value: number) => void;
  onChangeOpacity: (value: number) => void;
};

export default function StyleControls({
  color,
  weight,
  opacity,
  onChangeColor,
  onChangeWeight,
  onChangeOpacity,
}: Props) {
  return (
    <div className="style-controls">
      <div className="style-controls-title">Styl warstwy</div>

      <div className="style-controls-row">
        <label>Kolor:</label>
        <input
          type="color"
          value={color}
          onChange={(e) => onChangeColor(e.target.value)}
        />
      </div>

      <div className="style-controls-row">
        <label>Grubość:</label>
        <input
          type="range"
          min={1}
          max={10}
          value={weight}
          onChange={(e) => onChangeWeight(Number(e.target.value))}
        />
        <span>{weight}</span>
      </div>

      <div className="style-controls-row">
        <label>Przezr.:</label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={opacity}
          onChange={(e) => onChangeOpacity(Number(e.target.value))}
        />
        <span>{opacity.toFixed(2)}</span>
      </div>
    </div>
  );
}





