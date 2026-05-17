import useFlowerStore from "@/store/useFlowerStore";
import { useNavigate } from "react-router-dom";
import { Flower2, MapPin, QrCode, ChevronDown, ChevronRight, Palette, TreePine, Calendar } from "lucide-react";
import MonthSelector from "@/components/MonthSelector";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";
import { months } from "@/data/months";

export default function Home() {
  const { selectedMonth, expandedDistrict, districts, getFlowersByDistrict, toggleDistrict } =
    useFlowerStore();
  const navigate = useNavigate();
  const [showQR, setShowQR] = useState(false);

  const monthLabel = `${selectedMonth}月`;

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-800/90 via-emerald-700/85 to-rose-800/80" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute top-20 right-20 w-48 h-48 rounded-full bg-rose-300/20 blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-40 h-40 rounded-full bg-emerald-300/20 blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <Flower2 className="w-8 h-8 text-emerald-200" />
            <span className="text-emerald-200 text-sm font-medium tracking-widest uppercase">
              Beijing Flower Calendar
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3 leading-tight">
            北京花卉月历
          </h1>
          <p className="text-white/70 text-lg max-w-xl leading-relaxed">
            选择月份，点击区域，探索北京当季花卉
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <MonthSelector />

        <section>
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-serif font-bold text-stone-800">
              北京各区
            </h2>
          </div>
          <div className="space-y-2">
            {districts.map((d) => {
              const isExpanded = expandedDistrict === d.name;
              const districtFlowers = getFlowersByDistrict(d.name);
              return (
                <div key={d.id} className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleDistrict(d.name)}
                    className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-stone-50 transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="font-serif font-bold text-stone-800 text-base">
                        {d.name}
                      </span>
                      <span className="text-stone-400 text-xs ml-2">
                        {d.description}
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-stone-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-stone-400 flex-shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="border-t border-stone-100 bg-[#FAF7F2]">
                      {districtFlowers.length > 0 ? (
                        <div className="p-4 space-y-3">
                          {districtFlowers.map((flower) => {
                            const flowerMonthLabels = flower.months
                              .map((m) => months.find((mo) => mo.value === m)?.shortLabel)
                              .join("、");
                            return (
                              <button
                                key={flower.id}
                                onClick={() => navigate(`/flower/${flower.id}`)}
                                className="w-full flex gap-4 bg-white rounded-xl border border-stone-200 p-3 hover:shadow-md transition-all text-left"
                              >
                                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-stone-100">
                                  <img
                                    src={flower.image}
                                    alt={flower.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                    onError={(e) => {
                                      const target = e.target as HTMLImageElement;
                                      target.style.display = "none";
                                      target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-stone-300"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.99-.09"/><path d="M12 5a3 3 0 1 1 5.99-.09"/><path d="M18.5 12c0 3.5-2.5 6.5-6.5 10-4-3.5-6.5-6.5-6.5-10a6.5 6.5 0 0 1 13 0Z"/></svg></div>`;
                                    }}
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-baseline gap-2 mb-1">
                                    <h3 className="text-base font-serif font-bold text-stone-800">
                                      {flower.name}
                                    </h3>
                                    <span className="text-xs text-stone-400 italic">
                                      {flower.latinName}
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                    <span className="inline-flex items-center gap-1 text-xs text-emerald-700">
                                      <TreePine className="w-3 h-3" />
                                      {flower.family}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs text-rose-600">
                                      <Palette className="w-3 h-3" />
                                      {flower.color}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs text-amber-600">
                                      <Calendar className="w-3 h-3" />
                                      {flowerMonthLabels}
                                    </span>
                                  </div>
                                  <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed">
                                    {flower.briefIntro}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-6 text-center">
                          <p className="text-stone-400 text-sm">
                            {monthLabel}该区暂无花卉记录，请尝试其他月份
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="text-center pb-4">
          <button
            onClick={() => setShowQR(!showQR)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-100 text-stone-600 rounded-full font-medium hover:bg-stone-200 transition-all"
          >
            <QrCode className="w-4 h-4" />
            二维码
          </button>
          {showQR && (
            <div className="mt-4 flex flex-col items-center gap-3">
              <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
                <QRCodeSVG
                  value={window.location.href}
                  size={180}
                  level="H"
                  includeMargin
                  imageSettings={{
                    src: "/favicon.svg",
                    height: 36,
                    width: 36,
                    excavate: true,
                  }}
                />
              </div>
              <p className="text-xs text-stone-400">
                扫描二维码访问北京花卉月历
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-6">
        <div className="max-w-5xl mx-auto px-6 text-center text-stone-400 text-sm">
          <p>北京花卉月历 · 发现身边的自然之美</p>
        </div>
      </footer>
    </div>
  );
}
