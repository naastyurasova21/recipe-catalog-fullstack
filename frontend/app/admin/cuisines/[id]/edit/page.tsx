"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getCuisine, updateCuisine } from "../../../../../lib/api";
import type { CuisineResponse } from "../../../../../lib/api";

export default function EditCuisinePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const [cuisine, setCuisine] = useState<CuisineResponse | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCuisine() {
      setIsLoading(true);
      setLoadError("");
      setCuisine(null);

      try {
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
          return;
        }

        const data = await getCuisine(id);

        if (cancelled) return;

        setCuisine(data);

        if (data) {
          setName(data.name);
          setDescription(data.description);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Не удалось загрузить кухню."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadCuisine();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <main className="container">
        <p className="results-count">Загрузка кухни...</p>
      </main>
    );
  }

  if (loadError || !cuisine) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>
            {loadError ? "Ошибка загрузки" : "Кухня не найдена"}
          </h1>
          <p>
            {loadError ||
              "Проверьте адрес страницы или вернитесь к списку кухонь."}
          </p>
        </header>

        <Link href="/admin/cuisines" className="admin-page-link">
          ← Назад к кухням
        </Link>
      </main>
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!cuisine || isSubmitting) return;

    const updatedCuisine = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!updatedCuisine.name || !updatedCuisine.description) {
      setMessage("Заполните все поля формы.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      await updateCuisine(cuisine.id, updatedCuisine);

      router.push("/admin/cuisines");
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

      <Link href="/admin/cuisines" className="admin-page-link">
        ← Назад к кухням
      </Link>
    </main>
  );
}