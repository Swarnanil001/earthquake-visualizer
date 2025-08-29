import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import EarthquakeMarkers from "./EarthquakeMarkers";
import "leaflet/dist/leaflet.css";

const Legend = () => (
  <div
    style={{
      background: "white",
      padding: "10px",
      borderRadius: "5px",
      position: "absolute",
      bottom: 10,
      left: 10,
      zIndex: 1000,
      boxShadow: "0 0 5px rgba(0,0,0,0.3)",
    }}
  >
    <h6>Magnitude Legend</h6>
    <div>
      <span
        style={{
          backgroundColor: "#d73027",
          width: 15,
          height: 15,
          display: "inline-block",
          marginRight: 5,
        }}
      ></span>
      {"> 5.0"}
    </div>
    <div>
      <span
        style={{
          backgroundColor: "#fc8d59",
          width: 15,
          height: 15,
          display: "inline-block",
          marginRight: 5,
        }}
      ></span>
      {"3.1 - 5.0"}
    </div>
    <div>
      <span
        style={{
          backgroundColor: "#fee08b",
          width: 15,
          height: 15,
          display: "inline-block",
          marginRight: 5,
        }}
      ></span>
      {"1.1 - 3.0"}
    </div>
    <div>
      <span
        style={{
          backgroundColor: "#d9ef8b",
          width: 15,
          height: 15,
          display: "inline-block",
          marginRight: 5,
        }}
      ></span>
      {"0 - 1.0"}
    </div>
  </div>
);

// Component to move the map when searchTerm changes
function FlyToSearch({ earthquakes, searchTerm }) {
  const map = useMap();

  useEffect(() => {
    if (!searchTerm || earthquakes.length === 0) return;

    // Find first earthquake matching search term
    const match = earthquakes.find((eq) =>
      eq.properties.place.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (match) {
      const [lng, lat] = match.geometry.coordinates;
      map.flyTo([lat, lng], 6, { duration: 2 }); // zoom to level 6 smoothly
    }
  }, [searchTerm, earthquakes, map]);

  return null;
}

export default function EarthquakeMap({ earthquakes, searchTerm }) {
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <MapContainer
        center={[20, 0]}
        zoom={2}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Markers */}
        <EarthquakeMarkers earthquakes={earthquakes} />

        {/* Search zoom logic */}
        <FlyToSearch earthquakes={earthquakes} searchTerm={searchTerm} />
      </MapContainer>

      <Legend />
    </div>
  );
}

