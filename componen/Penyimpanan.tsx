"use client";
import { useStore } from "@/lib/keranjang";
export default function penyimpanan() {
  const menyimpan = useStore((state) => state.waitingList);
  return (
    <div className="fixed bottom-0  w-full  bg-[#C60606]  ">
      <div className="p-5  flex justify-between  items-center">
        {" "}
        <h2 className="text-2xl text-white">
          {menyimpan.length} item telah ditambahkan
        </h2>{" "}
        <button className=" bg-white py-2 px-4 rounded-full">
          Lihat Keranjang
        </button>
      </div>
    </div>
  );
}
