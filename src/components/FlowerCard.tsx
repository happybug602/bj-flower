import { Flower } from "@/data/flowers";
import { useNavigate } from "react-router-dom";
import { MapPin, Palette, TreePine, Calendar } from "lucide-react";
import { months } from "@/data/months";

interface FlowerCardProps {
  flower: Flower;
  variant?: "default" | "featured";
}

export default function FlowerCard({
  flower,
  variant = "default",
}: FlowerCardProps) {
  const navigate = useNavigate();

  const monthLabels = flower.months
    .map((m) => months.find((mo) => mo.value === m)?.shortLabel)
    .join("、");

  if (variant === "featured") {
    return (
      <button
        onClick={() => navigate(`/flower/${flower.id}`)}
        className="group relative w-full rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 text-left"
      >
        <div className="aspect-[3/4] relative">
          <img
            src={flower.image}
            alt={flower.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="text-2xl font-serif font-bold text-white mb-1">
              {flower.name}
            </h3>
            <p className="text-white/70 text-sm italic mb-2">
              {flower.latinName}
            </p>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-white/80 text-xs">
                <TreePine className="w-3 h-3" />
                {flower.family}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-white/80 text-xs">
                <Palette className="w-3 h-3" />
                {flower.color}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-white/80 text-xs">
                <Calendar className="w-3 h-3" />
                {monthLabels}
              </span>
            </div>
            <p className="text-white/90 text-sm line-clamp-3 leading-relaxed">
              {flower.briefIntro}
            </p>
            <div className="flex items-center gap-1 mt-2 text-white/60 text-xs">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <span className="line-clamp-1">
                {flower.viewingSpots.slice(0, 3).join("、")}
                {flower.viewingSpots.length > 3 && `等${flower.viewingSpots.length}处`}
              </span>
            </div>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => navigate(`/flower/${flower.id}`)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-stone-100 text-left w-full"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={flower.image}
          alt={flower.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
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
        <div className="flex items-center gap-3 mb-2">
          <span className="flex items-center gap-1">
            <TreePine className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs text-emerald-700 font-medium">{flower.family}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs text-amber-700 font-medium">{monthLabels}</span>
          </span>
        </div>
        <p className="text-stone-600 text-sm line-clamp-3 leading-relaxed mb-3">
          {flower.briefIntro}
        </p>
        <div className="flex items-center gap-1 text-stone-400 text-xs">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="line-clamp-1">
            {flower.viewingSpots.slice(0, 3).join("、")}
            {flower.viewingSpots.length > 3 && `等${flower.viewingSpots.length}处`}
          </span>
        </div>
      </div>
    </button>
  );
}
