export interface Month {
  value: number;
  label: string;
  shortLabel: string;
  season: string;
}

export const months: Month[] = [
  { value: 1, label: "一月", shortLabel: "1月", season: "冬" },
  { value: 2, label: "二月", shortLabel: "2月", season: "冬" },
  { value: 3, label: "三月", shortLabel: "3月", season: "春" },
  { value: 4, label: "四月", shortLabel: "4月", season: "春" },
  { value: 5, label: "五月", shortLabel: "5月", season: "春" },
  { value: 6, label: "六月", shortLabel: "6月", season: "夏" },
  { value: 7, label: "七月", shortLabel: "7月", season: "夏" },
  { value: 8, label: "八月", shortLabel: "8月", season: "夏" },
  { value: 9, label: "九月", shortLabel: "9月", season: "秋" },
  { value: 10, label: "十月", shortLabel: "10月", season: "秋" },
  { value: 11, label: "十一月", shortLabel: "11月", season: "秋" },
  { value: 12, label: "十二月", shortLabel: "12月", season: "冬" }
];

export const seasonColors: Record<string, { bg: string; text: string; border: string }> = {
  "春": { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
  "夏": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
  "秋": { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  "冬": { bg: "bg-sky-50", text: "text-sky-700", border: "border-sky-200" }
};
