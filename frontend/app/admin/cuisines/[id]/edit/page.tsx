
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cuisines } from "../../../../../lib/mock-data";

export default function EditCuisinePage() {
  const params = useParams<{ id: string }>();
  const cuisine = cuisines.find(
    (item) => item.id === Number(params.id)
  );

  const [name, setName] = useState(cuisine?.name ?? "");
  const [description, setDescription] = useState(
    cuisine?.description ?? ""
  );
  const [message, setMessage] = useState("");

  if (!cuisine) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>Кухня не найдена</h1>
          <p>Проверьте адрес страницы или вернитесь к списку кухонь.</p>
        </header>
      </main>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!cuisine) return;

    const updatedCuisine = {
      id: cuisine.id,
      name: name.trim(),
      description: description.trim(),
    };

    if (!updatedCuisine.name || !updatedCuisine.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    console.log("Изменённая кухня:", updatedCuisine);

    setMessage(
      "Изменения подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Редактировать кухню</h1>
        <p>Измените название или описание кухни.</p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название кухни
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

      <Link href="/admin/cuisines" className="admin-page-link">
        ← Назад к кухням
      </Link>
    </main>
  );
}
