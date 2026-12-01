import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export default function Button({
  children,
  variance = "default",
  disabled = false,
  className,
  ...props
}) {
  const variations = {
    default: "bg-slate-800 text-white hover:bg-slate-700",
    positive: "bg-matcha-forest text-white hover:bg-matcha-dark",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    muted: "bg-slate-200 text-slate-400",
  };

  const isMuted = variance === "muted" || disabled;

  return (
    <button
      disabled={isMuted}
      className={twMerge(
        clsx(
          "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
          isMuted ? variations.muted : variations[variance]
        ),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
