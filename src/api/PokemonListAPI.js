import BASE_URL from "./config";

export default async function PokemonListAPI(limit = 20, offset = 0) {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );
  if (!response.ok) throw new Error("Failed to fetch the Pokémon list");
  return response.json();
}
