# AI Boost LMS — Baseline

Titik awal latihan Day 34: katalog dan detail course dengan data dummy. Belum ada auth.

## Cara menjalankan

Butuh Node.js 20+.

```bash
npm install
npm run dev
npm ls react react-dom react-router-dom   # pastikan react-router-dom@6.30.6
```

## Yang sudah ada

- Vite + React (JavaScript), `react-router-dom@6.30.6`.
- `BrowserRouter` di `src/main.jsx`.
- Route `/` (katalog) dan `/items/:id` (detail).
- Data dummy di `src/data/items.js`.

## Checklist yang perlu ditambahkan

- [ ] Navbar dengan `NavLink` (class `active` untuk link aktif).
- [ ] `/items/:id` dengan id tidak ada menampilkan "Item tidak ditemukan".
- [ ] `/login` — form login (controlled input, validasi kosong).
- [ ] `/dashboard` — hanya untuk user login.
- [ ] `/manage` — hanya untuk role `admin`.
- [ ] `/forbidden` — pesan akses ditolak.
- [ ] `*` — halaman 404.
- [ ] `AuthProvider` + `useAuth()` dengan `mockAuthService`.
- [ ] `ProtectedRoute` dan `RoleRoute`.
- [ ] `LoadingButton` untuk tombol submit login.
- [ ] Test dengan Vitest + Testing Library.
