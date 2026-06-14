import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        SIG Lapangan Futsal Kendari
      </Link>
      <ul className="navbar-menu">
        <li>
          <NavLink to="/">Beranda</NavLink>
        </li>
        <li>
          <NavLink to="/peta">Peta</NavLink>
        </li>
        <li>
          <NavLink to="/lapangan">Daftar Lapangan</NavLink>
        </li>
      </ul>
    </nav>
  );
}
