import useFlowerStore from "@/store/useFlowerStore";
import FlowerCard from "@/components/FlowerCard";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Flower2, Calendar } from "lucide-react";
import { months } from "@/data/months";

export default function FlowerList() {
  const { selectedMonth, getFlowersByMonth } = useFlowerStore();
  const navigate = useNavigate();
  const currentMonthData = months.find((m) => m.value === selectedMonth);
  const monthFlowers = getFlowersByMonth();

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-lg border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-stone-600" />
            </button>
            <div>
              <h1 className="text-lg font-serif font-bold text-stone-800">
                {currentMonthData?.label}花卉
              </h1>
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <Calendar className="w-3 h-3" />
                <span>{currentMonthData?.label}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {monthFlowers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {monthFlowers.map((flower, index) => (
              <div
                key={flower.id}
                style={{ animationDelay: `${index * 80}ms` }}
                className="animate-fadeInUp"
              >
                <FlowerCard flower={flower} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-stone-100 mb-6">
              <Flower2 className="w-10 h-10 text-stone-300" />
            </span>
            <h3 className="text-xl font-serif font-semibold text-stone-500 mb-2">
              暂无花卉
            </h3>
            <p className="text-stone-400 text-sm mb-6">
              该月份暂无花卉记录，请尝试其他月份
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2.5 bg-emerald-700 text-white rounded-full text-sm font-medium hover:bg-emerald-800 transition-colors"
            >
              返回首页
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
