import { useAuth } from "../auth/AuthContext.jsx";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>Dashboard</h1>
      {user ? (
        <p>
          Halo, {user.name}! Role kamu: <strong>{user.role}</strong>
        </p>
      ) : (
        <p>Kamu belum login.</p>
      )}
    </section>
  );
}
