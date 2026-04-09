"use client";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <nav className="bg-[#C60606] text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="font-bold text-lg">Pinjam.in</h1>
        <div className="flex gap-6 items-center">
          <a href="#fitur">Fitur</a>
          <a href="#cara">Cara Kerja</a>
          <button className="bg-white text-[#C60606] px-4 py-1 rounded-full font-semibold">
            Login
          </button>
        </div>
      </nav>

      <section className="px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="px-14">
          <h2 className="text-4xl font-bold mb-4">
            Sistem Peminjaman <br /> Barang Lebih Mudah
          </h2>
          <p className="text-gray-600">
            Kelola peminjaman perlengkapan sekolah dengan cepat, praktis, dan
            modern.
          </p>
        </div>

        <div className="w-full  rounded-xl flex items-center justify-center ]">
          <img
            src="/img/LOGO telkom.png"
            alt="preview produk"
            className="w-[400] h-full drop-shadow-[10px_5px_2px_rgba(0,0,0,0.25)] object-cover"
          />
        </div>
      </section>

      <section id="fitur" className="bg-gray-50 px-6 py-16">
        <h3 className="text-2xl font-bold text-center mb-10">Fitur Utama</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="w-12 h-12 bg-[#C60606] mx-auto rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src="/img/bag.png"
                alt="icon"
                className="w-6 h-6 object-contain"
              />
            </div>
            <p className="font-semibold">Pilih Barang Mudah</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="w-12 h-12 bg-[#C60606] mx-auto rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img src="/img/cart.png" alt="icon" className="w-6 h-6 flex" />
            </div>
            <p className="font-semibold">Keranjang Otomatis</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="w-12 h-12 bg-[#C60606] mx-auto rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src="/img/time.png"
                alt="icon"
                className="w-6 h-6 object-contain"
              />
            </div>
            <p className="font-semibold">Pantau Waktu Pinjam</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <div className="w-12 h-12 bg-[#C60606] mx-auto rounded-full mb-4 flex items-center justify-center overflow-hidden">
              <img
                src="/img/wallet.png"
                alt="icon"
                className="w-6 h-6 object-contain"
              />
            </div>
            <p className="font-semibold">Pembayaran Cepat</p>
          </div>
        </div>
      </section>

      <section id="cara" className="px-6 py-16">
        <h3 className="text-2xl font-bold text-center mb-10">Cara Kerja</h3>

        <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-4 text-center">
          {[
            "Pilih Barang",
            "Tambah ke Keranjang",
            "Lihat detail",
            "Checkout",
            "Ambil Barang",
          ].map((step, i) => (
            <div key={i} className="flex justify-center items-center">
              <div className="flex flex-col items-center w-38">
                <div className="w-10 h-10 bg-[#C60606] text-white flex items-center justify-center rounded-full mx-auto mb-2">
                  {i + 1}
                </div>
                <p className="text-sm ">{step}</p>
              </div>

              {i !== 4 && (
                <div className="mx-2 text-[#C60606] text-xl font-bold">→</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#C60606] text-white text-center py-16">
        <h3 className="text-2xl font-bold mb-4">Siap Memulai?</h3>
        <Link href="/Dashboard">
          <button className="bg-white text-[#C60606] px-6 py-2 rounded-lg font-semibold cursor-pointer hover:bg-gray-50  hover:text-[#a20505] transition">
            Mulai Sekarang
          </button>
        </Link>
      </section>

      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 Pinjam.in - Sistem Peminjaman Sekolah</p>
      </footer>
    </div>
  );
}
