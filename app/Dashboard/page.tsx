"use client";
import { arrayBarang } from "@/data/barang";
import { useStore } from "@/lib/keranjang";
import Penyimpanan from "@/componen/Penyimpanan";
export default function Dashboard() {
  const addItem = useStore((state) => state.addItem);
  return (
    <div className="min-h-screen ">
      <div className=" mx-auto py-10 flex justify-center gap-10 flex-wrap">
        {arrayBarang.map((barang) => (
          <div
            key={barang.id}
            className="flex justify-center  items-center  rounded-[20] bg-[#F1F1F1] w-[450] h-[250] "
          >
            <div className="flex flex-col gap-y-2 ">
              <div className="w-[400] h-[150] flex justify-center rounded-[20] bg-[#FFFBFB]">
                <img src={barang.gambar} alt={barang.name} />
              </div>
              <div className="flex justify-between items-center">
                <span className="">
                  <h2 className="text-36 font-inter">{barang.name}</h2>
                  <h2 className="text-25 font-inter">Rp {barang.harga}</h2>
                </span>
                <button
                  key={barang.id}
                  onClick={() => addItem(barang)}
                  className="w-[80] h-[50] flex items-center justify-center rounded-[20] bg-[#C60606] text-white font-bold  cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Penyimpanan />
    </div>
  );
}
