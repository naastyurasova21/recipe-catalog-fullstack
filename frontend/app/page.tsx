import Header from "./components/Header";
import RecipeCatalog from "./components/RecipeCatalog";
import { recipes, cuisines } from "../lib/mock-data";

export const dynamic = "force-dynamic";

export default function Home() {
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