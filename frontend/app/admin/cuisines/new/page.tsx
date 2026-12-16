
"use client";

import { useState } from "react";
import Link from "next/link";

export default function NewCuisinePage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cuisine = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!cuisine.name || !cuisine.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    console.log("Новая кухня:", cuisine);

    setMessage(
      "Данные кухни подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Добавить кухню</h1>
        <p>Укажите название и краткое описание новой кухни.</p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название кухни
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Грузинская"
          />
        </label>

        <label>
          Описание
          <textarea
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Краткое описание кухни..."
          />
        </label>

        <button type="submit" className="details-button">
          Подготовить кухню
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
