import Link from "next/link";
import { getRecipes } from "../../../lib/api";

export const dynamic = "force-dynamic";

export default async function AdminRecipesPage() {
  const recipes = await getRecipes();
  return (
    <main className="container">
      <Link href="/admin" className="admin-back-button">
          ← Назад в панель управления
        </Link>
      <header className="admin-header">
        <h1>Управление рецептами</h1>
        <p>
          Добавляйте новые рецепты и редактируйте существующие.
        </p>
        <p>Всего рецептов: {recipes.length}</p>
      </header>

      <div className="admin-actions">
        <Link
          href="/admin/recipes/new"
          className="details-button"
        >
          + Добавить рецепт
        </Link>
      </div>

      <section className="recipes-grid">
        {recipes.map((recipe) => (
          <article className="admin-card" key={recipe.id}>
            <div className="recipe-content">
              <h2>{recipe.name}</h2>

              <p>Кухня: {recipe.cuisine.name}</p>
              <p>Категория: {recipe.category.name}</p>
              <p>Время приготовления: {recipe.cookingTime} мин.</p>

              <Link
                href={`/admin/recipes/${recipe.id}/edit`}
                className="details-button"
              >
                Редактировать
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
