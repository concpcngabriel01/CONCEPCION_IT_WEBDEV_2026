import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-matcha-dark">That page doesn’t exist in the Pokédex.</p>
      <Link to="/" className="mt-4 inline-block text-matcha-forest underline">
        Back to the gallery
      </Link>
    </div>
  );
}
