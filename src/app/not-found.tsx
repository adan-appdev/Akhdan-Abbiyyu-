import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-x grid min-h-[70dvh] place-content-center justify-items-center gap-5 text-center">
      <h1 className="text-3xl font-extrabold">Halaman tidak ditemukan</h1>
      <Link href="/" className="btn">Kembali ke beranda</Link>
    </div>
  );
}
