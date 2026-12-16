import Link from "next/link";
import { getCategories } from "../../../lib/api";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return (
    <main className="container">
      <Link href="/admin" className="admin-back-button">
          ← Назад в панель управления
        </Link>
      <header className="admin-header">
        <h1>Управление категориями</h1>
        <p>
          Добавляйте категории рецептов и редактируйте их описание.
        </p>
        <p>Всего категорий: {categories.length}</p>
      </header>

      <div className="admin-actions">
        <Link
          href="/admin/categories/new"
          className="details-button"
        >
          + Добавить категорию
        </Link>
      </div>

      <section className="recipes-grid">
        {categories.map((category) => (
          <article className="admin-card" key={category.id}>
            <div className="recipe-content">
              <h2>{category.name}</h2>
              <p>{category.description}</p>

              <Link
                href={`/admin/categories/${category.id}/edit`}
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
