import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <NavLink to="/" end className="brand">
        AI Boost LMS
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" end>
          Katalog
        </NavLink>

        {/* Tampilkan Dashboard & Manage hanya jika sudah login (atau sesuaikan role-nya) */}
        {user && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user?.role === "admin" && <NavLink to="/manage">Manage</NavLink>}

        {/* Ganti link Login menjadi tombol Logout jika user sudah login */}
        {user ? (
          <button type="button" onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}
