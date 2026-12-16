
import Link from "next/link";

export type Recipe = {
  id: number;
  name: string;
  image: string;
  difficulty: "Лёгкая" | "Средняя" | "Сложная";
  cookingTime: number;
  ingredients: string[];
  instructions: string[];
  cuisineId: number;
  categoryId: number;
  cuisine: {
    id: number;
    name: string;
    description: string;
  };
  category: {
    id: number;
    name: string;
    description: string;
  };
};

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <img
        className="recipe-image"
        src={recipe.image}
        alt={recipe.name}
        loading="lazy"
      />

      <div className="recipe-content">
        <div className="card-topline">
          <span className="cuisine">{recipe.cuisine.name}</span>
          <span className="rating">{recipe.category.name}</span>
        </div>

        <h2>{recipe.name}</h2>

        <p className="difficulty">{recipe.difficulty}</p>

        <div className="recipe-meta">
          <span>Время приготовления: {recipe.cookingTime} мин.</span>
        </div>

        <div className="tags">
          {recipe.ingredients.slice(0, 3).map((ingredient) => (
            <span className="tag" key={ingredient}>
              {ingredient}
            </span>
          ))}
        </div>

        <Link
          className="details-button"
          href={`/recipes/${recipe.id}`}
        >
          Подробнее
        </Link>
      </div>
    </article>
  );
}
