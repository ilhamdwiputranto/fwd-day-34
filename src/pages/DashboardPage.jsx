import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <section className="mx-auto my-12 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Akses Terbatas</h1>
        <p className="mt-2 text-sm text-slate-500">Kamu belum login.</p>
        <Link
          to="/login"
          className="mt-5 inline-block rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
          Ke Halaman Login
        </Link>
      </section>
    );
  }

  const isAdmin = user.role === "admin";

  const stats = [
    {
      label: "Total Modul Aktif",
      value: "12 Modul",
      note: "Full Stack Web Development",
      color: "bg-sky-50 text-sky-700 border-sky-100",
    },
    {
      label: "Progres Belajar",
      value: "78%",
      note: "9 dari 12 modul selesai",
      color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    {
      label: "Status Akun",
      value: user.role.toUpperCase(),
      note: isAdmin ? "Akses penuh kelola course" : "Akses peserta bootcamp",
      color: "bg-indigo-50 text-indigo-700 border-indigo-100",
    },
  ];

  const recentCourses = [
    {
      title: "Frontend Deployment & CI/CD",
      category: "Deployment",
      progress: 100,
      status: "Selesai",
    },
    {
      title: "Authentication & Role-Based Routing",
      category: "React Security",
      progress: 85,
      status: "Berjalan",
    },
    {
      title: "REST API Integration & State Management",
      category: "Frontend",
      progress: 60,
      status: "Berjalan",
    },
  ];

  return (
    <section className="space-y-6 py-4">
      {/* Hero Banner Sambutan */}
      <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-r from-[#6ea6cc] via-[#8bbbd9] to-[#cbe5f6] p-6 text-slate-900 shadow-sm sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-white/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-28 h-44 w-44 rounded-full bg-white/40 blur-xl" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              AI Boost LMS Workspace
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Halo, {user.name}!</h1>
            <p className="mt-1 text-sm text-slate-700">
              Selamat datang kembali di dashboard. Role kamu saat ini adalah{" "}
              <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">{user.role}</span>
            </p>
          </div>

          {/* Tombol Aksi Cepat */}
          <div className="flex flex-wrap gap-2.5">
            <Link to="/" className="rounded-xl bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:bg-white">
              Lihat Katalog
            </Link>
            {isAdmin && (
              <Link
                to="/manage"
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800">
                Kelola Course
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Kartu Ringkasan Statistik */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-slate-300">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <span className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${item.color}`}>Aktif</span>
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{item.value}</p>
            <p className="mt-1 text-xs text-slate-500">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Daftar Modul & Progres */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Ringkasan Modul Pembelajaran</h2>
            <p className="text-xs text-slate-500">Pantau progres materi kelas yang sedang kamu ikuti</p>
          </div>
          <Link to="/" className="text-xs font-semibold text-sky-700 hover:text-sky-800">
            Semua Katalog →
          </Link>
        </div>

        <div className="divide-y divide-slate-100">
          {recentCourses.map((course) => (
            <div key={course.title} className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-slate-800">{course.title}</p>
                <span className="text-xs text-slate-400">{course.category}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-32">
                  <div className="mb-1 flex justify-between text-[11px] text-slate-500">
                    <span>Progres</span>
                    <span className="font-semibold text-slate-700">{course.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-sky-600 transition-all" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    course.progress === 100 ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                  }`}>
                  {course.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
