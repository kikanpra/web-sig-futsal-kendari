import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page-container">
      <h1>Sistem Informasi Geografis Lapangan Futsal Kota Kendari</h1>
      <p>Temukan lokasi lapangan futsal di Kota Kendari dengan mudah.</p>
      <div className="home-actions">
        <Link to="/peta" className="btn-primary">
          Lihat Peta
        </Link>
        <Link to="/lapangan" className="btn-secondary">
          Daftar Lapangan
        </Link>
      </div>
    </div>
  );
}
