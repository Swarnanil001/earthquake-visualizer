import { CircleMarker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

const getColor = (mag) => {
  if (mag > 5) return "#d73027";
  if (mag > 3) return "#fc8d59";
  if (mag > 1) return "#fee08b";
  return "#d9ef8b";
};

export default function EarthquakeMarkers({ earthquakes }) {
  return (
    <MarkerClusterGroup chunkedLoading>
      {earthquakes.map(({ id, geometry, properties }) => {
        if (!geometry || !geometry.coordinates) return null;

        const [lng, lat, depth] = geometry.coordinates;
        const mag = properties?.mag ?? 0;
        const title = properties?.title || "Unknown location";
        const place = properties?.place || "N/A";
        const time = properties?.time
          ? new Date(properties.time).toLocaleString()
          : "Unknown time";
        const url = properties?.url || "#";
        const color = getColor(mag);

        return (
          <CircleMarker
            key={id}
            center={[lat, lng]}
            radius={3 + mag * 2}
            pathOptions={{
              color,
              fillColor: color,
              fillOpacity: 0.6,
              weight: 1,
            }}
          >
            <Popup>
              <div>
                <strong>{title}</strong>
                <br />
                Location: {place}
                <br />
                Magnitude: {mag || "N/A"}
                <br />
                Depth: {depth != null ? `${depth} km` : "Unknown"}
                <br />
                Time: {time}
                <br />
                {url !== "#" && (
                  <a href={url} target="_blank" rel="noreferrer">
                    More Info
                  </a>
                )}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MarkerClusterGroup>
  );
}
