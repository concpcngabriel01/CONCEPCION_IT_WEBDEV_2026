import { useEffect, useRef } from "react";
import typeColors from "../utils/typeColors";
import TypeBadge from "./TypeBadge";

const statLabels = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

export default function PokemonModal({ pokemon, onClose }) {
  const closeButton = useRef(null);

  const image =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default;
  const mainColor = typeColors[pokemon.types[0]?.type.name] || "#9AA0A6";

  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${pokemon.name} details`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <div
          className="relative flex h-60 items-center justify-center"
          style={{ backgroundColor: mainColor + "40" }}
        >
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg font-bold shadow hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            ×
          </button>
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-4 text-8xl font-extrabold leading-none"
            style={{ color: mainColor + "66" }}
          >
            {String(pokemon.id).padStart(3, "0")}
          </span>
          {image && (
            <img src={image} alt={pokemon.name} className="relative h-52 w-52 object-contain" />
          )}
        </div>

        <div className="p-6">
          <h2 className="text-3xl font-extrabold capitalize">{pokemon.name}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pokemon.types.map((t) => (
              <li key={t.type.name}>
                <TypeBadge type={t.type.name} />
              </li>
            ))}
          </ul>

          <h3 className="mt-6 font-bold">Base stats</h3>
          <ul className="mt-2 space-y-2">
            {pokemon.stats.map((s) => (
              <li key={s.stat.name} className="flex items-center gap-3 text-sm">
                <span className="w-16 shrink-0 text-slate-500">
                  {statLabels[s.stat.name] || s.stat.name}
                </span>
                <span className="w-8 shrink-0 text-right font-bold">{s.base_stat}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
                      backgroundColor: mainColor,
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
