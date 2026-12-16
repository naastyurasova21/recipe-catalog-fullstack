import Header from "./components/Header";
import RecipeCatalog from "./components/RecipeCatalog";
import { getRecipes, getCuisines } from "../lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [recipes, cuisines] = await Promise.all([
    getRecipes(),
    getCuisines(),
  ]);

  return (
    <main className="container">
      <Header />
      <RecipeCatalog
        recipes={recipes}
        cuisines={cuisines}
      />
    </main>
  );
}