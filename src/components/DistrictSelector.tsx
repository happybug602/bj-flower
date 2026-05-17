import useFlowerStore from "@/store/useFlowerStore";
import { MapPin, ChevronDown, ChevronRight } from "lucide-react";

export default function DistrictSelector() {
  const { districts, expandedDistrict, toggleDistrict } = useFlowerStore();

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-4 h-4 text-stone-500" />
        <h2 className="text-lg font-serif font-semibold text-stone-800">
          北京各区
        </h2>
      </div>
      <div className="space-y-1">
        {districts.map((d) => {
          const isExpanded = expandedDistrict === d.name;
          return (
            <button
              key={d.id}
              onClick={() => toggleDistrict(d.name)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all duration-200 bg-white border border-stone-100 hover:border-stone-200 hover:shadow-sm text-left"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
              <span className="font-medium text-stone-700">{d.name}</span>
              <span className="text-stone-400 text-xs flex-1">
                {d.description}
              </span>
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-stone-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-stone-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
