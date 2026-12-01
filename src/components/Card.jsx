import { Link } from "react-router";
import Avatar from "./Avatar";
import TypeBadge from "./TypeBadge";

export default function Card({ pokemon }) {
  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      style={{ backgroundColor: pokemon.background }}
      className="flex flex-col items-center rounded-xl p-5 text-center shadow transition hover:-translate-y-1 hover:shadow-lg"
    >
      <Avatar src={pokemon.avatar} name={pokemon.name} variance="frame" className="h-28 w-28" />
      <h2 className="mt-3 text-lg font-bold">{pokemon.name}</h2>
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} variance={type} />
        ))}
      </div>
    </Link>
  );
}
