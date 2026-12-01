import { useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export default function Avatar({ src, name = "", variance = "default", className }) {
  const [failedSrc, setFailedSrc] = useState("");

  const variations = {
    default: "rounded-xl bg-white/60",
    frame: "rounded-md border-4 border-white bg-white/60 shadow-md ring-1 ring-slate-300",
    rounded: "rounded-full bg-white/60",
  };

  const showImage = src && failedSrc !== src;

  return (
    <div
      className={twMerge(
        clsx(
          "flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden",
          variations[variance]
        ),
        className
      )}
    >
      {showImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-3xl font-bold text-slate-500">
          {name.charAt(0).toUpperCase() || "?"}
        </span>
      )}
    </div>
  );
}
