import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export default function TypeBadge({ variance = "grass", className }) {
  const variations = {
    grass: "bg-green-100 text-green-700",
    water: "bg-blue-100 text-blue-700",
    fire: "bg-red-100 text-red-700",
    rock: "bg-gray-200 text-gray-700",
    flying: "bg-fuchsia-100 text-fuchsia-700",
  };

  return (
    <span
      className={twMerge(
        clsx(
          "inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize",
          variations[variance]
        ),
        className
      )}
    >
      {variance}
    </span>
  );
}
