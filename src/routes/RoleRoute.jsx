import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

// Guard frontend hanya mengatur navigasi (UX), bukan keamanan.
// Aplikasi dengan API nyata tetap wajib memvalidasi sesi dan izin di server.
export default function RoleRoute({ allowedRoles }) {
  const { user } = useAuth();

  // cek login lebih dulu, baru cek role
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}
