import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
    </>
  );
}
