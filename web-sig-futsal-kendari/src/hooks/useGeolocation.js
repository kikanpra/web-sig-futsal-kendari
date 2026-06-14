import { useState, useCallback } from 'react';

export default function useGeolocation() {
  const isSupported = typeof navigator !== 'undefined' && 'geolocation' in navigator;

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = useCallback(() => {
    if (!isSupported) {
      setError('Fitur geolokasi tidak tersedia di browser ini.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLoading(false);
      },
      (err) => {
        setLoading(false);

        if (err.code === err.PERMISSION_DENIED) {
          setError('Gagal mengambil lokasi. Izin akses lokasi ditolak.');
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setError('Gagal mengambil lokasi. Posisi tidak tersedia.');
        } else if (err.code === err.TIMEOUT) {
          setError('Gagal mengambil lokasi. Waktu permintaan habis.');
        } else {
          setError('Gagal mengambil lokasi. Silakan coba lagi.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }, [isSupported]);

  const userPosition = latitude !== null && longitude !== null
    ? [latitude, longitude]
    : null;

  return {
    latitude,
    longitude,
    userPosition,
    error,
    loading,
    isSupported,
    requestLocation,
  };
}
