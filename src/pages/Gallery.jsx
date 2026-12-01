import { useOutletContext } from "react-router";
import Card from "../components/Card";

export default function Gallery() {
  const { pokemons } = useOutletContext();

  if (pokemons.length === 0) {
    return (
      <p className="py-20 text-center text-matcha-dark">
        No Pokémon yet. Press Create to add one!
      </p>
    );
  }

  return (
    <section>
      <h1 className="mb-6 text-2xl font-extrabold">All Pokémon ({pokemons.length})</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {pokemons.map((pokemon) => (
          <Card key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </section>
  );
}
