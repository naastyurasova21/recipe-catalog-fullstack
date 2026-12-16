
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { categories } from "../../../../../lib/mock-data";

export default function EditCategoryPage() {
  const params = useParams<{ id: string }>();

  const category = categories.find(
    (item) => item.id === Number(params.id)
  );

  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(
    category?.description ?? ""
  );
  const [message, setMessage] = useState("");

  if (!category) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>Категория не найдена</h1>
          <p>Проверьте адрес страницы или вернитесь к списку категорий.</p>
        </header>

        <Link href="/admin/categories" className="admin-page-link">
          ← Назад к категориям
        </Link>
      </main>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!category) return;

    const updatedCategory = {
      id: category.id,
      name: name.trim(),
      description: description.trim(),
    };

    if (!updatedCategory.name || !updatedCategory.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    console.log("Изменённая категория:", updatedCategory);

    setMessage(
      "Изменения подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Редактировать категорию</h1>
        <p>Измените название или описание категории рецептов.</p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название категории
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label>
          Описание
          <textarea
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <button type="submit" className="details-button">
          Подготовить изменения
        </button>
      </form>

      {message && (
        <p className="results-count" role="status">
          {message}
        </p>
      )}

      <Link href="/admin/categories" className="admin-page-link">
        ← Назад к категориям
      </Link>
    </main>
  );
}
