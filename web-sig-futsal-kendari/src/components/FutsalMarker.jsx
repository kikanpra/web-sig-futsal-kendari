import { Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import { formatDistance } from '../utils/calculateDistance';

export default function FutsalMarker({ lapangan, jarak }) {
  const position = [parseFloat(lapangan.latitude), parseFloat(lapangan.longitude)];

  return (
    <Marker position={position}>
      <Popup>
        <div className="popup-info">
          <h3>{lapangan.nama}</h3>
          <p><strong>Alamat:</strong> {lapangan.alamat}</p>
          <p><strong>Harga:</strong> Rp {lapangan.harga_sewa}/jam</p>
          <p><strong>Fasilitas:</strong> {lapangan.fasilitas}</p>
          {jarak !== undefined && (
            <p><strong>Jarak dari Anda:</strong> {formatDistance(jarak)}</p>
          )}
          <Link to={`/lapangan/${lapangan.id}`} className="btn-detail">
            Lihat Detail
          </Link>
        </div>
      </Popup>
    </Marker>
  );
}
