
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";

function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(event) {
      onLocationSelect([
        event.latlng.lat,
        event.latlng.lng,
      ]);
    },
  });

  return null;
}

function LocationPicker({ location, onLocationSelect }) {
  const defaultCenter = [17.385, 78.4867];

  return (
    <MapContainer
      center={location || defaultCenter}
      zoom={location ? 16 : 12}
      scrollWheelZoom={true}
      style={{
        height: "400px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapClickHandler onLocationSelect={onLocationSelect} />

      {location && (
        <Marker
          position={location}
          draggable={true}
          eventHandlers={{
            dragend(event) {
              const position = event.target.getLatLng();

              onLocationSelect([
                position.lat,
                position.lng,
              ]);
            },
          }}
        />
      )}
    </MapContainer>
  );
}

export default LocationPicker;
