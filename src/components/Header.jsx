import { Link } from "react-router";
import Button from "./Button";

export default function Header({ onCreate }) {
  return (
    <header className="border-b-4 border-matcha-leaf bg-linear-to-r from-matcha-forest to-matcha-dark text-white shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="font-brand text-4xl tracking-wider">
          Pokédex
        </Link>
        <Button variance="positive" onClick={onCreate}>
          Create
        </Button>
      </div>
    </header>
  );
}
