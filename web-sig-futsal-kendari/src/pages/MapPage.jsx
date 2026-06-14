import { useState, useEffect, useMemo } from 'react';
import { getAllLapangan } from '../api/lapanganApi';
import MapView from '../components/MapView';
import useGeolocation from '../hooks/useGeolocation';
import { calculateDistance, formatDistance } from '../utils/calculateDistance';

export default function MapPage() {
  const [lapanganList, setLapanganList] = useState([]);
  const [loading, setLoading] = useState(true);

  const {
    latitude,
    longitude,
    userPosition,
    error: geoError,
    loading: geoLoading,
    isSupported,
    requestLocation,
  } = useGeolocation();

  useEffect(() => {
    getAllLapangan()
      .then((response) => {
        setLapanganList(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Gagal mengambil data lapangan:', error);
        setLoading(false);
      });
  }, []);

  const { jarakMap, lapanganTerdekat } = useMemo(() => {
    if (latitude === null || longitude === null) {
      return { jarakMap: {}, lapanganTerdekat: [] };
    }

    const withDistance = lapanganList.map((lapangan) => ({
      ...lapangan,
      jarak: calculateDistance(
        latitude,
        longitude,
        parseFloat(lapangan.latitude),
        parseFloat(lapangan.longitude),
      ),
    }));

    withDistance.sort((a, b) => a.jarak - b.jarak);

    const map = {};
    withDistance.forEach((item) => {
      map[item.id] = item.jarak;
    });

    return { jarakMap: map, lapanganTerdekat: withDistance };
  }, [latitude, longitude, lapanganList]);

  return (
    <div className="map-page-container">
      <h2>Peta Lokasi Lapangan Futsal Kota Kendari</h2>

      <div className="geo-controls">
        <button
          type="button"
          className="btn-primary"
          onClick={requestLocation}
          disabled={geoLoading || !isSupported}
        >
          {geoLoading ? 'Mengambil lokasi...' : 'Gunakan Lokasi Saya'}
        </button>

        {!isSupported && (
          <p className="geo-message geo-error">
            Fitur geolokasi tidak tersedia di browser ini.
          </p>
        )}

        {geoError && (
          <p className="geo-message geo-error">{geoError}</p>
        )}

        {userPosition && (
          <p className="geo-message geo-success">
            Lokasi Anda berhasil ditampilkan pada peta.
          </p>
        )}
      </div>

      {loading ? (
        <p>Sedang memuat peta...</p>
      ) : (
        <>
          <MapView
            dataLapangan={lapanganList}
            userPosition={userPosition}
            jarakMap={jarakMap}
          />

          {lapanganTerdekat.length > 0 && (
            <div className="nearest-list">
              <h3>Lapangan Terdekat</h3>
              <ol>
                {lapanganTerdekat.map((lapangan) => (
                  <li key={lapangan.id}>
                    <strong>{lapangan.nama}</strong>
                    <span> — {formatDistance(lapangan.jarak)}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}
    </div>
  );
}
