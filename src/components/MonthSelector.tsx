import useFlowerStore from "@/store/useFlowerStore";
import { months, seasonColors } from "@/data/months";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";

export default function MonthSelector() {
  const { selectedMonth, setMonth } = useFlowerStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = direction === "left" ? -120 : 120;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  const currentMonthValue = new Date().getMonth() + 1;

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-3">
        <Calendar className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-serif font-semibold text-stone-800">
          选择月份
        </h2>
        <span className="text-xs text-stone-400">
          当前：{months.find((m) => m.value === selectedMonth)?.label}
        </span>
      </div>
      <div className="relative group">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm hover:bg-white"
        >
          <ChevronLeft className="w-4 h-4 text-stone-600" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm hover:bg-white"
        >
          <ChevronRight className="w-4 h-4 text-stone-600" />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-1"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {months.map((m) => {
            const colors = seasonColors[m.season];
            const isSelected = selectedMonth === m.value;
            const isCurrentMonth = currentMonthValue === m.value;
            return (
              <button
                key={m.value}
                onClick={() => setMonth(m.value)}
                className={`
                  flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center gap-1
                  transition-all duration-300 ease-out border-2
                  ${
                    isSelected
                      ? `${colors.bg} ${colors.text} ${colors.border} shadow-md scale-105`
                      : "bg-white text-stone-500 border-stone-100 hover:border-stone-200 hover:shadow-sm"
                  }
                `}
              >
                <span className="text-xs font-medium">{m.season}</span>
                <span className="text-base font-bold">{m.value}</span>
                {isCurrentMonth && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                )}
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
