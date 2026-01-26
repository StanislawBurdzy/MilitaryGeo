// ---- IMPORTY ----
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import MilitaryOSMLayer from "./MilitaryLayer";

// ---- KOMPONENT SetView ----
// Ustawia widok mapy na center i zoom
function SetView({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);

  return null;
}

// ---- GŁÓWNY KOMPONENT APLIKACJI ----
export default function App() {
  // Środek mapy – Polska
  const center: [number, number] = [52.069167, 19.480556];

  // Poziom powiększenia
  const zoom = 7;

  return (
    <MapContainer style={{ height: "100vh", width: "100vw" }}>
      {/* Ustawienie widoku mapy */}
      <SetView center={center} zoom={zoom} />

      {/* Warstwa OpenStreetMap */}
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Warstwa wojskowa */}
      <MilitaryOSMLayer />
    </MapContainer>
  );
}

