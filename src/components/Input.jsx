import { useRef } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export default function Input({
  variance = "default",
  value,
  onClear,
  className,
  ...props
}) {
  const inputRef = useRef(null);
  const hasClear = variance === "clear";

  const handleClear = () => {
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        value={value}
        className={twMerge(
          clsx(
            "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-matcha-leaf",
            hasClear && "pr-9"
          ),
          className
        )}
        {...props}
      />
      {hasClear && value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear"
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-1.5 text-slate-400 hover:text-slate-700"
        >
          ×
        </button>
      )}
    </div>
  );
}
