import { create } from "zustand";
import { barang } from "@/data/barang";

type Store = {
  waitingList: barang[];
  addItem: (item: barang) => void;
};

export const useStore = create<Store>((set) => ({
  waitingList: [],
  addItem: (item) =>
    set((state) => ({
      waitingList: [...state.waitingList, item],
    })),
}));
