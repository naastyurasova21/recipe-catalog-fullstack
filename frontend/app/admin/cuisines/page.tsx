import Link from "next/link";
import { getCuisines } from "../../../lib/api";

export const dynamic = "force-dynamic";

export default async function AdminCuisinesPage() {
  const cuisines = await getCuisines();
  return (
    <main className="container">
      <Link href="/admin" className="admin-back-button">
          ← Назад в панель управления
        </Link>
      <header className="admin-header">

        <h1>Управление кухнями</h1>
        <p>
          Добавляйте кухни мира и редактируйте информацию о них.
        </p>
        <p>Всего кухонь: {cuisines.length}</p>
      </header>

      <div className="admin-actions">
        <Link
          href="/admin/cuisines/new"
          className="details-button"
        >
          + Добавить кухню
        </Link>
      </div>

      <section className="recipes-grid">
        {cuisines.map((cuisine) => (
          <article className="admin-card" key={cuisine.id}>
            <div className="recipe-content">
              <h2>{cuisine.name}</h2>
              <p>{cuisine.description}</p>

              <Link
                href={`/admin/cuisines/${cuisine.id}/edit`}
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
