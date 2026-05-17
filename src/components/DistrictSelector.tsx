import useFlowerStore from "@/store/useFlowerStore";
import { Flower2 } from "lucide-react";

export default function DistrictSelector() {
  const { selectedMonth, getFlowersByMonth } = useFlowerStore();
  const monthFlowers = getFlowersByMonth();

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Flower2 className="w-4 h-4 text-stone-500" />
        <h2 className="text-lg font-serif font-semibold text-stone-800">
          {selectedMonth}月花卉
        </h2>
      </div>
      {monthFlowers.length > 0 ? (
        <div className="space-y-2">
          {monthFlowers.map((f) => (
            <div
              key={f.id}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-stone-100 text-sm"
            >
              <span className="font-medium text-stone-700">{f.name}</span>
              <span className="text-stone-400 text-xs">{f.family}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-stone-400 text-sm">该月份暂无花卉记录</p>
      )}
    </div>
  );
}
