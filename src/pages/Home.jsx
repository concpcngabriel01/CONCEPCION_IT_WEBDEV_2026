import { useCallback, useEffect, useState } from "react";
import PokemonListAPI from "../api/PokemonListAPI";
import PokemonRetrieveAPI from "../api/PokemonRetrieveAPI";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";

const PAGE_SIZE = 20;

async function fetchPokemons(offset) {
  const list = await PokemonListAPI(PAGE_SIZE, offset);
  const details = await Promise.all(list.results.map((p) => PokemonRetrieveAPI(p.name)));
  return { count: list.count, details };
}

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  const addPage = ({ count, details }) => {
    setTotal(count);
    setPokemons((prev) => {
      const seen = new Set(prev.map((p) => p.id));
      return [...prev, ...details.filter((d) => !seen.has(d.id))];
    });
  };

  const showError = () => {
    setError("Couldn’t load Pokémon. Check your connection and try again.");
  };

  useEffect(() => {
    fetchPokemons(0)
      .then(addPage)
      .catch(showError)
      .finally(() => setLoading(false));
  }, []);

  const handleLoadMore = () => {
    setLoading(true);
    setError("");
    fetchPokemons(pokemons.length)
      .then(addPage)
      .catch(showError)
      .finally(() => setLoading(false));
  };

  const closeModal = useCallback(() => setSelected(null), []);

  const canLoadMore = pokemons.length < total || (error && pokemons.length === 0);

  return (
    <>
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-2xl font-extrabold">All Pokémon</h1>
        {total > 0 && (
          <p className="text-sm text-slate-500">
            Showing {pokemons.length} of {total}
          </p>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {pokemons.map((pokemon) => (
          <li key={pokemon.id}>
            <PokemonCard pokemon={pokemon} onSelect={setSelected} />
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
          {error}
        </p>
      )}

      <div className="mt-8 text-center">
        {loading && <p className="text-slate-500">Loading Pokémon…</p>}
        {!loading && canLoadMore && (
          <button
            type="button"
            onClick={handleLoadMore}
            className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {error ? "Try again" : "Load more"}
          </button>
        )}
      </div>

      {selected && <PokemonModal pokemon={selected} onClose={closeModal} />}
    </>
  );
}
