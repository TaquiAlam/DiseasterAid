import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapSection() {
  return (
    <div className="map-container">
      <MapContainer center={[28.6139, 77.209]} zoom={5} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={[28.6139, 77.209]}>
          <Popup>Delhi</Popup>
        </Marker>
        <Marker position={[19.076, 72.8777]}>
          <Popup>Mumbai</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
