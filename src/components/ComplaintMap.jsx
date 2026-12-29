
import { MapContainer, TileLayer, Marker } from "react-leaflet";

function ComplaintMap({ location }) {
  if (!location?.coordinates || location.coordinates.length !== 2) {
    return (
      <p className="text-sm text-gray-500">
        Location information unavailable.
      </p>
    );
  }

  // GeoJSON order is [longitude, latitude].
  const [longitude, latitude] = location.coordinates;

  return (
    <MapContainer
      center={[latitude, longitude]}
      zoom={16}
      scrollWheelZoom={false}
      style={{
        height: "220px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[latitude, longitude]} />
    </MapContainer>
  );
}

export default ComplaintMap;
