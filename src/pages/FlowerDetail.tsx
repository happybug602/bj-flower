import { useParams, useNavigate } from "react-router-dom";
import useFlowerStore from "@/store/useFlowerStore";
import { months } from "@/data/months";
import {
  ArrowLeft,
  MapPin,
  Leaf,
  Sun,
  BookOpen,
  TreePine,
  Heart,
  ChevronRight,
  Palette,
  Feather,
  Calendar,
} from "lucide-react";

export default function FlowerDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getFlowerById } = useFlowerStore();
  const flower = id ? getFlowerById(id) : undefined;

  if (!flower) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-stone-500 mb-4">
            花卉未找到
          </h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2.5 bg-emerald-700 text-white rounded-full text-sm font-medium hover:bg-emerald-800 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const monthLabels = flower.months
    .map((m) => months.find((mo) => mo.value === m)?.shortLabel)
    .join("、");

  const sections = [
    {
      icon: <Leaf className="w-5 h-5" />,
      title: "形态特征",
      content: flower.morphology,
      color: "emerald",
    },
    {
      icon: <Sun className="w-5 h-5" />,
      title: "生长习性",
      content: flower.habitat,
      color: "amber",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "文化寓意",
      content: flower.culture,
      color: "rose",
    },
    {
      icon: <TreePine className="w-5 h-5" />,
      title: "养护知识",
      content: flower.careTips,
      color: "sky",
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string; iconBg: string }> = {
    emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-100", iconBg: "bg-emerald-100" },
    amber: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100", iconBg: "bg-amber-100" },
    rose: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-100", iconBg: "bg-rose-100" },
    sky: { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-100", iconBg: "bg-sky-100" },
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="relative">
        <div className="aspect-[16/9] md:aspect-[21/9] relative">
          <img
            src={flower.image}
            alt={flower.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="max-w-5xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                {flower.name}
              </h1>
              <p className="text-white/70 text-lg italic mb-3">
                {flower.latinName}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-white/80 text-sm">
                <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1">
                  <Leaf className="w-3.5 h-3.5" />
                  {flower.family}
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1">
                  <Palette className="w-3.5 h-3.5" />
                  {flower.color}
                </span>
                <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {monthLabels}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <p className="text-stone-700 text-base leading-relaxed">
            {flower.briefIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.map((section) => {
            const c = colorMap[section.color];
            return (
              <div
                key={section.title}
                className={`${c.bg} border ${c.border} rounded-2xl p-6 transition-all hover:shadow-sm`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`w-9 h-9 flex items-center justify-center rounded-xl ${c.iconBg} ${c.text}`}
                  >
                    {section.icon}
                  </span>
                  <h3 className={`text-base font-serif font-bold ${c.text}`}>
                    {section.title}
                  </h3>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>

        {flower.poem && (
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Feather className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base font-serif font-bold text-amber-700">
                  古诗赏析
                </h3>
                <p className="text-xs text-amber-500">
                  〔{flower.poem.dynasty}〕{flower.poem.author}
                </p>
              </div>
            </div>
            <div className="bg-white/60 rounded-xl p-5">
              <h4 className="text-center font-serif font-bold text-stone-700 text-base mb-3">
                《{flower.poem.title}》
              </h4>
              <p className="text-center font-serif text-stone-600 text-sm leading-loose whitespace-pre-line">
                {flower.poem.content}
              </p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <Heart className="w-5 h-5" />
            </span>
            <h3 className="text-base font-serif font-bold text-rose-700">
              推荐观赏地点
            </h3>
          </div>
          <div className="space-y-2">
            {flower.viewingSpots.map((spot, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 hover:bg-stone-100 transition-colors"
              >
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span className="text-stone-700 text-sm">{spot}</span>
                <ChevronRight className="w-4 h-4 text-stone-300 ml-auto flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <MapPin className="w-5 h-5" />
            </span>
            <h3 className="text-base font-serif font-bold text-emerald-700">
              分布区域
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {flower.districts.map((d) => (
              <span
                key={d}
                className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm border border-emerald-100"
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-stone-100 border-t border-stone-200 py-6 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-stone-400 text-sm">
          <p>北京花卉月历 · 发现身边的自然之美</p>
        </div>
      </footer>
    </div>
  );
}
