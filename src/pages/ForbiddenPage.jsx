import { Link } from "react-router-dom";

export default function ForbiddenPage() {
  return (
    <section>
      <h1>Akses ditolak</h1>
      <p>Akun kamu tidak punya izin untuk membuka halaman ini.</p>
      <Link to="/">Kembali ke beranda</Link>
    </section>
  );
}
