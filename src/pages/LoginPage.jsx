import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    // validasi di sisi form dulu, service tidak dipanggil kalau kosong
    if (!email.trim() || !password) {
      setFormError("Email dan password wajib diisi");
      return;
    }
    setFormError(null);

    try {
      await login(email.trim(), password);
      navigate("/dashboard");
    } catch {
      // pesan error sudah disimpan di AuthContext
    }
  }

  const message = formError || error;

  return (
    <section className="login">
      <h1>Login</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />

        {/* --- Kelanjutan kode --- */}
        {message && (
          <p className="error-message" role="alert">
            {message}
          </p>
        )}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Memproses..." : "Login"}
        </button>
      </form>
    </section>
  );
}
