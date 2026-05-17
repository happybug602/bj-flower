import { create } from "zustand";
import { flowers, Flower } from "@/data/flowers";
import { districts, District } from "@/data/districts";

interface FlowerStore {
  selectedMonth: number;
  expandedDistrict: string | null;
  flowers: Flower[];
  districts: District[];
  setMonth: (month: number) => void;
  toggleDistrict: (district: string) => void;
  getFlowersByDistrict: (district: string) => Flower[];
  getFlowerById: (id: string) => Flower | undefined;
}

const useFlowerStore = create<FlowerStore>((set, get) => ({
  selectedMonth: new Date().getMonth() + 1,
  expandedDistrict: null,
  flowers,
  districts,
  setMonth: (month) => set({ selectedMonth: month, expandedDistrict: null }),
  toggleDistrict: (district) =>
    set((state) => ({
      expandedDistrict:
        state.expandedDistrict === district ? null : district,
    })),
  getFlowersByDistrict: (district) => {
    const { selectedMonth, flowers: allFlowers } = get();
    return allFlowers.filter(
      (f) =>
        f.months.includes(selectedMonth) && f.districts.includes(district)
    );
  },
  getFlowerById: (id) => get().flowers.find((f) => f.id === id),
}));

export default useFlowerStore;
