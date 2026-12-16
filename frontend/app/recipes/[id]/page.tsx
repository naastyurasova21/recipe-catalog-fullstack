import { notFound } from "next/navigation";
import Link from "next/link";
import { recipes } from "../../../lib/mock-data";

type RecipePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipePage({
  params,
}: RecipePageProps) {
  const { id } = await params;
  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  if (!recipe) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="details-button">
        ← Назад к рецептам
      </Link>

      <article className="recipe-detail">
        <h1>{recipe.name}</h1>

        <img
          src={recipe.image}
          alt={recipe.name}
          className="recipe-image"
        />

        <p>Кухня: {recipe.cuisine.name}</p>
        <p>Категория: {recipe.category.name}</p>
        <p>Сложность: {recipe.difficulty}</p>
        <p>Время приготовления: {recipe.cookingTime} мин.</p>

        <h2>Ингредиенты</h2>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>

        <h2>Приготовление</h2>
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </article>
    </main>
  );
}