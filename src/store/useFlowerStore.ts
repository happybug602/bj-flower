import { create } from "zustand";
import { flowers, Flower } from "@/data/flowers";

interface FlowerStore {
  selectedMonth: number;
  flowers: Flower[];
  setMonth: (month: number) => void;
  getFlowersByMonth: () => Flower[];
  getFlowerById: (id: string) => Flower | undefined;
}

const useFlowerStore = create<FlowerStore>((set, get) => ({
  selectedMonth: new Date().getMonth() + 1,
  flowers,
  setMonth: (month) => set({ selectedMonth: month }),
  getFlowersByMonth: () => {
    const { selectedMonth, flowers: allFlowers } = get();
    return allFlowers.filter((f) => f.months.includes(selectedMonth));
  },
  getFlowerById: (id) => get().flowers.find((f) => f.id === id),
}));

export default useFlowerStore;
