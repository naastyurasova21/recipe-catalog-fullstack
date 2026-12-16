"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createCuisine } from "../../../../lib/api";

export default function NewCuisinePage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    const cuisine = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!cuisine.name || !cuisine.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      await createCuisine(cuisine);

      router.push("/admin/cuisines");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Не удалось создать кухню."
      );
    } finally {
      setIsSubmitting(false);
    }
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

        <button
          type="submit"
          className="details-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Сохранение..." : "Сохранить кухню"}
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
