import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "./components/Header";
import Modal from "./components/Modal";
import PokemonForm from "./components/PokemonForm";
import { loadPokemons, savePokemons } from "./utils/storage";

export default function App() {
  const [pokemons, setPokemons] = useState(loadPokemons);
  const [isFormOpen, setFormOpen] = useState(false);

  useEffect(() => {
    savePokemons(pokemons);
  }, [pokemons]);

  const closeForm = useCallback(() => setFormOpen(false), []);

  const addPokemon = (pokemon) => {
    setPokemons([...pokemons, pokemon]);
    setFormOpen(false);
  };

  const deletePokemon = (id) => {
    setPokemons(pokemons.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-matcha-cream via-matcha-light to-matcha-leaf text-slate-900">
      <Header onCreate={() => setFormOpen(true)} />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet context={{ pokemons, deletePokemon }} />
      </main>

      <Modal isOpen={isFormOpen} onClose={closeForm} title="Create Pokémon">
        <PokemonForm onSave={addPokemon} onCancel={closeForm} />
      </Modal>
    </div>
  );
}
