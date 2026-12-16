"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getCategory, updateCategory } from "../../../../../lib/api";
import type { CategoryResponse } from "../../../../../lib/api";

export default function EditCategoryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const [category, setCategory] = useState<CategoryResponse | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCategory() {
      setIsLoading(true);
      setLoadError("");
      setCategory(null);

      try {
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
          return;
        }

        const data = await getCategory(id);

        if (cancelled) return;

        setCategory(data);

        if (data) {
          setName(data.name);
          setDescription(data.description);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Не удалось загрузить категорию."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadCategory();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <main className="container">
        <p className="results-count">Загрузка категории...</p>
      </main>
    );
  }

  if (loadError || !category) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>
            {loadError ? "Ошибка загрузки" : "Категория не найдена"}
          </h1>
          <p>
            {loadError ||
              "Проверьте адрес страницы или вернитесь к списку категорий."}
          </p>
        </header>

        <Link href="/admin/categories" className="admin-page-link">
          ← Назад к категориям
        </Link>
      </main>
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!category || isSubmitting) return;

    const updatedCategory = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!updatedCategory.name || !updatedCategory.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      await updateCategory(category.id, updatedCategory);

      router.push("/admin/categories");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Не удалось сохранить изменения."
      );
    } finally {
      setIsSubmitting(false);
    }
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

        <button
          type="submit"
          className="details-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Сохранение..." : "Сохранить изменения"}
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