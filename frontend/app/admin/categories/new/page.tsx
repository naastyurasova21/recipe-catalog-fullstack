
"use client";

import { useState } from "react";
import Link from "next/link";

export default function NewCategoryPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const category = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!category.name || !category.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    console.log("Новая категория:", category);

    setMessage(
      "Данные категории подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Добавить категорию</h1>
        <p>
          Укажите название и краткое описание новой категории рецептов.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название категории
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Супы"
          />
        </label>

        <label>
          Описание
          <textarea
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Краткое описание категории..."
          />
        </label>

        <button type="submit" className="details-button">
          Подготовить категорию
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
