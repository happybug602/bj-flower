import useFlowerStore from "@/store/useFlowerStore";
import { useNavigate } from "react-router-dom";
import { Flower2, QrCode, Palette, TreePine, MapPin } from "lucide-react";
import MonthSelector from "@/components/MonthSelector";
import { QRCodeSVG } from "qrcode.react";
import { useState } from "react";

export default function Home() {
  const { selectedMonth, getFlowersByMonth } = useFlowerStore();
  const navigate = useNavigate();
  const [showQR, setShowQR] = useState(false);
  const monthFlowers = getFlowersByMonth();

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
            数据来源：北京市园林绿化局、国家植物园、市属公园官方发布
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <MonthSelector />

        <section>
          <div className="flex items-center gap-2 mb-5">
            <Flower2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-serif font-bold text-stone-800">
              {selectedMonth}月花卉
            </h2>
          </div>

          {monthFlowers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {monthFlowers.map((flower) => (
                <button
                  key={flower.id}
                  onClick={() => navigate(`/flower/${flower.id}`)}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-stone-100 text-left w-full"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={flower.image}
                      alt={flower.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                      }}
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs text-stone-600 flex items-center gap-1">
                      <Palette className="w-3 h-3" />
                      {flower.color}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-baseline gap-2 mb-1">
                      <h3 className="text-lg font-serif font-bold text-stone-800">
                        {flower.name}
                      </h3>
                      <span className="text-xs text-stone-400 italic">
                        {flower.latinName}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <TreePine className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-xs text-emerald-700 font-medium">
                        {flower.family}
                      </span>
                    </div>
                    <p className="text-stone-600 text-sm line-clamp-3 leading-relaxed mb-3">
                      {flower.briefIntro}
                    </p>
                    <div className="flex items-center gap-1 text-stone-400 text-xs">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      <span className="line-clamp-1">
                        {flower.viewingSpots.slice(0, 3).join("、")}
                        {flower.viewingSpots.length > 3 &&
                          `等${flower.viewingSpots.length}处`}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-stone-100 mb-6">
                <Flower2 className="w-10 h-10 text-stone-300" />
              </span>
              <h3 className="text-xl font-serif font-semibold text-stone-500 mb-2">
                暂无花卉
              </h3>
              <p className="text-stone-400 text-sm">
                该月份暂无花卉记录，请尝试其他月份
              </p>
            </div>
          )}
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

      <footer className="bg-stone-100 border-t border-stone-200 py-6 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-stone-400 text-sm">
          <p>北京花卉月历 · 发现身边的自然之美</p>
          <p className="text-xs mt-1">
            数据来源：北京市园林绿化局、国家植物园、市属公园官方发布
          </p>
        </div>
      </footer>
    </div>
  );
}
