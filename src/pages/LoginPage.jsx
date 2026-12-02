import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#6ea6cc] via-[#9fc6e2] to-[#d9e7f2] flex flex-col justify-between px-4 py-6 sm:px-8">
      {/* Efek Awan & Garis Orbit Halus di Latar Belakang */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 -left-20 h-96 w-[34rem] rounded-full bg-white/45 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-[26rem] w-[38rem] rounded-full bg-white/55 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-64 w-96 rounded-full bg-white/35 blur-2xl" />
        <div className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/4 rounded-full border border-white/35" />
        <div className="absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/4 rounded-full border border-white/20" />
      </div>

      {/* Brand Logo Pojok Kiri Atas */}
      <header className="relative z-10 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
          </svg>
        </div>
        <span className="text-base font-bold tracking-tight text-slate-900">AI Boost LMS</span>
      </header>

      {/* Kartu Login Utama */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[400px] rounded-[28px] border border-white/70 bg-gradient-to-b from-[#cbe5f6]/80 via-[#e8f2f9]/85 to-white/95 p-7 shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-8">
        {/* Ikon Kotak Atas */}
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/75 shadow-sm">
          <svg
            className="h-5 w-5 text-slate-800"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
        </div>

        {/* Judul & Subjudul */}
        <div className="mb-6 text-center">
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">Sign in with email</h1>
          <p className="mx-auto mt-1.5 max-w-[260px] text-xs leading-relaxed text-slate-500">
            Masuk untuk mengakses materi kelas, modul, dan dashboard pembelajaranmu.
          </p>
        </div>

        {/* Form Login */}
        <form className="space-y-3" onSubmit={handleSubmit} noValidate>
          {/* Input Email */}
          <div className="relative">
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </span>
            <input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-transparent bg-slate-200/75 py-2.5 pl-10 pr-3.5 text-sm text-slate-800 placeholder-slate-400 transition focus:border-slate-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>

          {/* Input Password */}
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Password
            </label>
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
            </span>
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-transparent bg-slate-200/75 py-2.5 pl-10 pr-10 text-sm text-slate-800 placeholder-slate-400 transition focus:border-slate-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
              className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600">
              {showPassword ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              )}
            </button>
          </div>

          {/* Link Forgot Password */}
          <div className="flex justify-end pt-0.5">
            <button
              type="button"
              onClick={() => setFormError("Silakan hubungi admin LMS untuk reset password.")}
              className="text-xs font-medium text-slate-600 hover:text-slate-900">
              Forgot password?
            </button>
          </div>

          {/* Pesan Error Validasi / AuthContext */}
          {message && (
            <div className="rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2 text-xs text-red-700" role="alert">
              <p className="error-message">{message}</p>
            </div>
          )}

          {/* Tombol Submit Utama */}
          <button
            type="submit"
            disabled={isLoading}
            className="mt-1 w-full rounded-xl bg-gradient-to-b from-slate-800 to-slate-950 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-slate-700 hover:to-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/30 disabled:cursor-not-allowed disabled:opacity-60">
            {isLoading ? "Memproses..." : "Get Started"}
          </button>
        </form>

        {/* Divider Social Login */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 border-t border-dashed border-slate-300" />
          <span className="text-[11px] font-medium text-slate-400">Or sign in with</span>
          <div className="h-px flex-1 border-t border-dashed border-slate-300" />
        </div>

        {/* Tombol Provider Sosial */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setFormError("Login Google belum diaktifkan pada mode demo.")}
            aria-label="Sign in with Google"
            className="flex h-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 shadow-xs transition hover:bg-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z" />
              <path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.8z" />
              <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.4 7.4 24 12 24z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setFormError("Login Facebook belum diaktifkan pada mode demo.")}
            aria-label="Sign in with Facebook"
            className="flex h-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 shadow-xs transition hover:bg-white">
            <svg className="h-4 w-4 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setFormError("Login Apple belum diaktifkan pada mode demo.")}
            aria-label="Sign in with Apple"
            className="flex h-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 shadow-xs transition hover:bg-white">
            <svg className="h-4 w-4 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Spacer Bawah agar Kartu Tetap Center Vertikal */}
      <div className="h-4" />
    </section>
  );
}
