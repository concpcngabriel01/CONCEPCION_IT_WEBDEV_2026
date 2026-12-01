const STORAGE_KEY = "pokedex-pokemons-v2";

const defaultPokemons = [
  {
    id: 1,
    name: "Tinkaton",
    desc: "A hammer-wielding blacksmith Pokémon. It forges metal scraps into a heavy hammer and swings it with great force.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/959.png",
    background: "#fce7f3",
    types: ["rock"],
    stats: { level: 35, hp: 85, mp: 70, attack: 75, speed: 94 },
  },
  {
    id: 2,
    name: "Pikachu",
    desc: "Its cheeks store electricity. When it meets something new, it zaps it with a jolt to test how strong it is.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    background: "#fef9c3",
    types: ["fire"],
    stats: { level: 25, hp: 35, mp: 50, attack: 55, speed: 90 },
  },
  {
    id: 3,
    name: "Bulbasaur",
    desc: "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    background: "#dcfce7",
    types: ["grass"],
    stats: { level: 5, hp: 45, mp: 65, attack: 49, speed: 45 },
  },
  {
    id: 4,
    name: "Mewtwo",
    desc: "Created by a scientist after years of genetic experiments. It is said to have the most savage heart of all Pokémon.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png",
    background: "#ede9fe",
    types: ["flying"],
    stats: { level: 70, hp: 106, mp: 154, attack: 110, speed: 130 },
  },
  {
    id: 5,
    name: "Dragonite",
    desc: "A kindhearted dragon that can fly around the world in just sixteen hours. It is known to guide lost sailors to land.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
    background: "#ffedd5",
    types: ["flying"],
    stats: { level: 55, hp: 91, mp: 100, attack: 134, speed: 80 },
  },
  {
    id: 6,
    name: "Corviknight",
    desc: "A large raven that rules the skies. Its steel body is so tough that it takes on rival flyers without a scratch.",
    avatar: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/823.png",
    background: "#e2e8f0",
    types: ["flying", "rock"],
    stats: { level: 42, hp: 98, mp: 53, attack: 87, speed: 67 },
  },
];

export function loadPokemons() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    return defaultPokemons;
  }
  return defaultPokemons;
}

export function savePokemons(pokemons) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pokemons));
  } catch {
    return;
  }
}
