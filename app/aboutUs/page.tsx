"use client";
import Link from "next/link";
import email from "@/public/img/email.png";
import cart from "@/public/img/shopping-cart.png";
import home from "@/public/img/home.png";
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden flex items-center">
      <div
        className="absolute left-0 bottom-0 w-[40%] h-[50%] bg-red-600"
        style={{
          clipPath: "polygon(0 100%, 0 40%, 60% 100%)",
        }}
      />

      <div
        className="absolute right-0 top-0 w-[45%] h-full bg-red-600"
        style={{
          clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0 70%)",
        }}
      />

      <div
        className="absolute right-0 top-0 w-[30%] h-[40%] bg-gray-800"
        style={{
          clipPath: "polygon(20% 0, 100% 0, 100% 100%)",
        }}
      />

      <div
        className="absolute right-0 bottom-0 w-[25%] h-[30%] bg-gray-800"
        style={{
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-4">
            KOPERASI <span className="text-red-600">MOKLET</span> MALANG
          </h1>

          <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-md">
            Platform peminjaman barang yang membantu pengelolaan inventaris
            secara efisien, cepat, dan transparan untuk semua pengguna.
          </p>

          <div className="flex gap-8">
            <Link
              href="/Dashboard"
              className="text-center flex flex-col items-center group"
            >
              <div className="w-12 h-12 bg-[#C60606] flex justify-center items-center rounded-full group-hover:scale-110 transition">
                <img src={home.src} alt="home icon" className="w-10 h-10" />
              </div>
              <p className="text-xs text-gray-500 group-hover:text-red-600">
                Dashboard
              </p>
            </Link>

            {/* HUBUNGI KAMI */}
            <Link
              href="#"
              className="text-center flex flex-col items-center group"
            >
              <div className="w-12 h-12 bg-[#C60606] flex justify-center items-center rounded-full group-hover:scale-110 transition">
                <img src={email.src} alt="email icon" className="w-10 h-10" />
              </div>
              <p className="text-xs text-gray-500 group-hover:text-red-600">
                Hubungi kami
              </p>
            </Link>

            {/* KERANJANG */}
            <Link
              href="/cart"
              className="text-center flex flex-col items-center group"
            >
              <div className="w-12 h-12 bg-[#C60606] flex justify-center items-center rounded-full group-hover:scale-110 transition">
                <img src={cart.src} alt="cart icon" className="w-10 h-10" />
              </div>
              <p className="text-xs text-gray-500 group-hover:text-red-600">
                Lihat keranjang
              </p>
            </Link>
          </div>
        </div>

        <div />
      </div>
    </div>
  );
}
