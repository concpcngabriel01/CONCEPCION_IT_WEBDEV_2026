import { Link, useNavigate, useOutletContext, useParams } from "react-router";
import Avatar from "../components/Avatar";
import Button from "../components/Button";
import Progress from "../components/Progress";
import TypeBadge from "../components/TypeBadge";
import { STAT_KEYS } from "../utils/pokemonOptions";

export default function PokemonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pokemons, deletePokemon } = useOutletContext();

  const pokemon = pokemons.find((p) => String(p.id) === id);

  if (!pokemon) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-extrabold">Pokémon not found</h1>
        <Link to="/" className="mt-4 inline-block text-matcha-forest underline">
          Back to the gallery
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    deletePokemon(pokemon.id);
    navigate("/");
  };

  return (
    <section>
      <Link to="/" className="text-sm font-semibold text-matcha-dark hover:text-matcha-forest">
        ← Back to the gallery
      </Link>

      <div
        style={{ backgroundColor: pokemon.background }}
        className="mt-4 rounded-2xl p-6 shadow sm:p-8"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <Avatar
            src={pokemon.avatar}
            name={pokemon.name}
            variance="rounded"
            className="h-40 w-40"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-extrabold">{pokemon.name}</h1>
            <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} variance={type} />
              ))}
            </div>
            {pokemon.desc && <p className="mt-3 max-w-prose text-slate-700">{pokemon.desc}</p>}
          </div>
        </div>

        <div className="mt-6 space-y-3 rounded-xl bg-white/70 p-5">
          {STAT_KEYS.map((key) => (
            <Progress key={key} variance={key} value={pokemon.stats[key]} />
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Button variance="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </section>
  );
}
