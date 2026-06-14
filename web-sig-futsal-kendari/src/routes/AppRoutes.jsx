import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import MapPage from '../pages/MapPage';
import LapanganList from '../pages/LapanganList';
import LapanganDetail from '../pages/LapanganDetail';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/peta" element={<MapPage />} />
      <Route path="/lapangan" element={<LapanganList />} />
      <Route path="/lapangan/:id" element={<LapanganDetail />} />
    </Routes>
  );
}
