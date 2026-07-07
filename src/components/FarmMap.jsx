import FarmInfo from "./FarmInfo";
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polygon,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapClickHandler({ drawing, points, setPoints }) {
  useMapEvents({
    click(e) {
      if (!drawing) return;

      setPoints([
        ...points,
        [e.latlng.lat, e.latlng.lng],
      ]);
    },
  });

  return null;
}

export default function FarmMap() {
  const [drawing, setDrawing] = useState(false);
  const [points, setPoints] = useState([]);

  return (
    <div className="h-full w-full relative">

      {/* Toolbar */}
      <div className="absolute top-4 left-4 z-[1000] flex gap-2">

        <button
          onClick={() => {
            setDrawing(true);
            setPoints([]);
          }}
          className="bg-green-600 px-4 py-2 rounded-lg text-white hover:bg-green-700"
        >
          Draw Farm
        </button>

        <button
          onClick={() => setDrawing(false)}
          className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700"
        >
          Finish
        </button>

        <button
          onClick={() => {
            setPoints([]);
            setDrawing(false);
          }}
          className="bg-red-600 px-4 py-2 rounded-lg text-white hover:bg-red-700"
        >
          Clear
        </button>

      </div>

      <FarmInfo points={points} />

      <MapContainer
        center={[-1.2921, 36.8219]}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler
          drawing={drawing}
          points={points}
          setPoints={setPoints}
        />

        {points.map((position, index) => (
          <Marker key={index} position={position} />
        ))}

        {points.length >= 3 && (
          <Polygon positions={points} pathOptions={{ color: "green" }} />
        )}
      </MapContainer>
    </div>
  );
}