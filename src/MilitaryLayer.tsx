// ---- IMPORTY ----
import { useEffect, useState, useRef } from "react";
import { GeoJSON, useMap } from "react-leaflet";
import axios from "axios";
import osmtogeojson from "osmtogeojson";
import L from "leaflet";
import Legend from "./components/Legend/Legend";
import StyleControls from "./components/StyleControls/StyleControls";

// ---- TYPY ----
type MilitaryType = "barracks" | "naval_base";

// ---- LISTA TYPÓW ----
const MILITARY_TYPES: MilitaryType[] = ["barracks", "naval_base"];

// ---- ETYKIETY ----
const MILITARY_LABELS: Record<MilitaryType, string> = {
  barracks: "Koszary",
  naval_base: "Baza morska",
};

// ---- KOMPONENT MilitaryOSMLayer ----
export default function MilitaryOSMLayer() {
  const [militaryType, setMilitaryType] = useState<MilitaryType>("barracks");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const layerRef = useRef<L.GeoJSON | null>(null);
  const map = useMap();

  const [color, setColor] = useState("#ff0000");
  const [weight, setWeight] = useState(3);
  const [opacity, setOpacity] = useState(0.45);

  // ---- FUNKCJA POBIERANIA DANYCH ----
  const fetchData = async (type: MilitaryType) => {
    setLoading(true);
    setData(null);

    const query = `
      [out:json][timeout:60];
      area["ISO3166-1"="PL"]->.a;
      (
        way["military"="${type}"](area.a);
        relation["military"="${type}"](area.a);
      );
      out geom;
    `;
    const requestUrl =
      "https://overpass.kumi.systems/api/interpreter?data=" +
      encodeURIComponent(query);

    try {
      const res = await axios.get(requestUrl);

      try {
        const geojson = osmtogeojson(res.data);

        if (!geojson || !geojson.features) {
          throw new Error("Niepoprawny GeoJSON z Overpass");
        }

        setData(geojson);
      } catch (convErr) {
        console.error("Błąd konwersji OSM → GeoJSON:", convErr);
        setData({
          type: "FeatureCollection",
          features: [],
        });
      }
    } catch (e) {
      console.error("Błąd Overpass:", e);
      setData({
        type: "FeatureCollection",
        features: [],
      });
    } finally {
      setLoading(false);
    }
  };

  // ---- useEffect: pobieranie danych po zmianie typu ----
  useEffect(() => {
    fetchData(militaryType);
  }, [militaryType]);

  // ---- useEffect: dopasowanie widoku mapy do danych ----
  useEffect(() => {
    if (!data || !layerRef.current) return;
    if (!data.features || data.features.length === 0) return;

    const bounds = layerRef.current.getBounds();
    if (bounds.isValid()) {
      map.fitBounds(bounds, { animate: true });
    }
  }, [data, map]);

  // ---- RENDER ----
  return (
    <>
      {/* LOADER */}
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          Ładowanie: {MILITARY_LABELS[militaryType]}
        </div>
      )}

      {/* PANEL PRZYCISKÓW */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 9999,
          background: "rgba(255,255,255,0.9)",
          padding: "10px",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
        }}
      >
        <div style={{ fontWeight: "bold", marginBottom: "6px" }}>
          Typ obiektu wojskowego:
        </div>

        {MILITARY_TYPES.map((type) => (
          <button
            key={type}
            onClick={() => setMilitaryType(type)}
            style={{
              margin: "4px",
              padding: "6px 10px",
              borderRadius: "6px",
              border: "1px solid #555",
              background: type === militaryType ? "#c62828" : "#eee",
              color: type === militaryType ? "#fff" : "#000",
              cursor: "pointer",
            }}
          >
            {MILITARY_LABELS[type]}
          </button>
        ))}

        {/* NOWY PRZYCISK: Pokaż wszystkie warstwy naraz */}
        <button
          onClick={() => {
            if (layerRef.current) {
              const bounds = layerRef.current.getBounds();
              if (bounds.isValid()) {
                map.fitBounds(bounds, { animate: true });
              }
            }
          }}
          style={{
            margin: "4px",
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #555",
            background: "#1976d2",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Pokaż wszystkie warstwy naraz
        </button>
      </div>

      {/* WARSTWA GEOJSON */}
      {data && (
        <GeoJSON
          key={militaryType}
          data={data}
          ref={layerRef}
          style={() => ({
            color: color,
            weight: weight,
            opacity: opacity,
            fillColor: color,
            fillOpacity: opacity,
          })}
        />
      )}

      {/* LEGENDA */}
      {data && data.features && (
        <Legend
          label={MILITARY_LABELS[militaryType] || militaryType}
          count={data.features.length}
        />
      )}

      {/* KONTROLA STYLU */}
      <StyleControls
        color={color}
        weight={weight}
        opacity={opacity}
        onChangeColor={setColor}
        onChangeWeight={setWeight}
        onChangeOpacity={setOpacity}
      />
    </>
  );
}




