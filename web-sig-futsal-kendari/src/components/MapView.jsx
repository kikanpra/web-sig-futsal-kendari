import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import '../utils/leafletIcon';
import FutsalMarker from './FutsalMarker';

const kendariCenter = [-3.9722, 122.5149];

function MapFlyTo({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 14);
    }
  }, [position, map]);

  return null;
}

export default function MapView({ dataLapangan, userPosition, jarakMap = {} }) {
  const mapCenter = userPosition ?? kendariCenter;

  return (
    <MapContainer center={mapCenter} zoom={13} style={{ height: '500px', width: '100%' }}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {userPosition && (
        <>
          <MapFlyTo position={userPosition} />
          <CircleMarker
            center={userPosition}
            radius={12}
            pathOptions={{
              color: '#0d6efd',
              fillColor: '#0d6efd',
              fillOpacity: 0.9,
              weight: 2,
            }}
          >
            <Popup>
              <div className="popup-info">
                <h3>Posisi Anda</h3>
                <p>Latitude: {userPosition[0].toFixed(6)}</p>
                <p>Longitude: {userPosition[1].toFixed(6)}</p>
              </div>
            </Popup>
          </CircleMarker>
        </>
      )}

      {dataLapangan.map((lapangan) => (
        <FutsalMarker
          key={lapangan.id}
          lapangan={lapangan}
          jarak={jarakMap[lapangan.id]}
        />
      ))}
    </MapContainer>
  );
}
