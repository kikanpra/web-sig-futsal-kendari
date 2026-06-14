import { useParams } from 'react-router-dom';

export default function LapanganDetail() {
  const { id } = useParams();

  return (
    <div className="page-container">
      <h2>Detail Lapangan</h2>
      <p>Halaman detail lapangan ID: {id} akan diisi pada tahap berikutnya.</p>
    </div>
  );
}
