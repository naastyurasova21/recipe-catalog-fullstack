import RecipeCard from "./RecipeCard";
import type { Recipe } from "../../lib/types";

type RecipeListProps = {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
};

export default function RecipeList({
  recipes,
  loading,
  error,
}: RecipeListProps) {
  if (loading) {
    return (
      <p className="results-count">
        Загружаем рецепты...
      </p>
    );
  }

  if (error) {
    return (
      <p className="results-count" role="alert">
        {error}
      </p>
    );
  }

  if (recipes.length === 0) {
    return (
      <p className="results-count">
        Рецепты не найдены.
      </p>
    );
  }

  return (
    <>
      <p className="results-count">
        Найдено рецептов: {recipes.length}
      </p>

      <section className="recipes-grid" aria-label="Список рецептов">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </section>
    </>
  );
}
