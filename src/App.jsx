import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ForbiddenPage from "./pages/ForbiddenPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ItemDetailPage from "./pages/ItemDetailPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ManagePage from "./pages/ManagePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";

export default function App() {
  const { pathname } = useLocation();
  const isLoginPage = pathname === "/login";

  return (
    <>
      {!isLoginPage && <Navbar />}
      <main className={isLoginPage ? "w-full" : "container"}>
        <Routes>
          {/* Rute Publik (bisa diakses siapa saja) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/items/:id" element={<ItemDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forbidden" element={<ForbiddenPage />} />

          {/* Rute Terproteksi (wajib login, role apa saja) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          {/* Rute Khusus Role Tertentu (wajib login & role harus admin) */}
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route path="/manage" element={<ManagePage />} />
          </Route>

          {/* Rute Catch-All jika URL tidak ditemukan */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
