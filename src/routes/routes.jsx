import { createBrowserRouter } from "react-router";
import App from "../App";
import Gallery from "../pages/Gallery";
import PokemonDetail from "../pages/PokemonDetail";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Gallery /> },
      { path: "pokemon/:id", element: <PokemonDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
