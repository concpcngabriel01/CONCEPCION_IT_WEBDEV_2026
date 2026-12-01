import { twMerge } from "tailwind-merge";
import { MAX_STAT, STAT_LABELS } from "../utils/pokemonOptions";

export default function Progress({ variance = "level", value = 0, max = MAX_STAT, className }) {
  const variations = {
    level: "bg-purple-500",
    hp: "bg-green-500",
    mp: "bg-blue-500",
    attack: "bg-red-500",
    speed: "bg-yellow-400",
  };

  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={twMerge("flex items-center gap-3 text-sm", className)}>
      <span className="w-14 shrink-0 text-slate-600">{STAT_LABELS[variance]}</span>
      <span className="w-8 shrink-0 text-right font-bold">{value}</span>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={twMerge("h-full rounded-full", variations[variance])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
