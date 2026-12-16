"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  getRecipe,
  getCuisines,
  getCategories,
  updateRecipe,
} from "../../../../../lib/api";
import type {
  RecipeResponse,
  CuisineResponse,
  CategoryResponse,
} from "../../../../../lib/api";

type Difficulty = "Лёгкая" | "Средняя" | "Сложная";

export default function EditRecipePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const [recipe, setRecipe] = useState<RecipeResponse | null>(null);
  const [cuisines, setCuisines] = useState<CuisineResponse[]>([]);
  const [categories, setCategories] = useState<CategoryResponse[]>([]);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Лёгкая");
  const [cookingTime, setCookingTime] = useState("30");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cuisineId, setCuisineId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setIsLoading(true);
      setLoadError("");
      setRecipe(null);
      setMessage("");

      try {
        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
          return;
        }

        const [recipeData, cuisineList, categoryList] =
          await Promise.all([
            getRecipe(id),
            getCuisines(),
            getCategories(),
          ]);

        if (cancelled) return;

        setRecipe(recipeData);
        setCuisines(cuisineList);
        setCategories(categoryList);

        if (recipeData) {
          setName(recipeData.name);
          setImage(recipeData.image);
          setDifficulty(recipeData.difficulty);
          setCookingTime(String(recipeData.cookingTime));
          setIngredients(recipeData.ingredients.join("\n"));
          setInstructions(recipeData.instructions.join("\n"));
          setCuisineId(String(recipeData.cuisineId));
          setCategoryId(String(recipeData.categoryId));
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Не удалось загрузить рецепт."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <main className="container">
        <p className="results-count">Загрузка рецепта...</p>
      </main>
    );
  }

  if (loadError || !recipe) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>
            {loadError ? "Ошибка загрузки" : "Рецепт не найден"}
          </h1>
          <p>
            {loadError ||
              "Проверьте адрес страницы или вернитесь к списку рецептов."}
          </p>
        </header>

        <Link href="/admin/recipes" className="admin-page-link">
          ← Назад к рецептам
        </Link>
      </main>
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!recipe || isSubmitting) return;

    const ingredientList = ingredients
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const instructionList = instructions
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (ingredientList.length === 0 || instructionList.length === 0) {
      setMessage(
        "Добавьте хотя бы один ингредиент и один шаг приготовления."
      );
      return;
    }

    if (!name.trim() || !image.trim() || !cuisineId || !categoryId) {
      setMessage("Заполните все поля формы.");
      return;
    }

    const updatedRecipe = {
      name: name.trim(),
      image: image.trim(),
      difficulty,
      cookingTime: Number(cookingTime),
      ingredients: ingredientList,
      instructions: instructionList,
      cuisineId: Number(cuisineId),
      categoryId: Number(categoryId),
    };

    setIsSubmitting(true);
    setMessage("");

    try {
      await updateRecipe(recipe.id, updatedRecipe);

      router.push("/admin/recipes");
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
        <h1>Редактировать рецепт</h1>
        <p>Измените нужные поля и сохраните обновлённые данные.</p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название рецепта
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Ссылка на изображение
          <input
            required
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </label>

        <label>
          Сложность
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          >
            <option value="Лёгкая">Лёгкая</option>
            <option value="Средняя">Средняя</option>
            <option value="Сложная">Сложная</option>
          </select>
        </label>

        <label>
          Время приготовления (минуты)
          <input
            required
            type="number"
            min="1"
            value={cookingTime}
            onChange={(e) => setCookingTime(e.target.value)}
          />
        </label>

        <label>
          Ингредиенты (каждый с новой строки)
          <textarea
            required
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
        </label>

        <label>
          Шаги приготовления (каждый с новой строки)
          <textarea
            required
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </label>

        <label>
          Кухня
          <select
            value={cuisineId}
            onChange={(e) => setCuisineId(e.target.value)}
          >
            {cuisines.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Категория
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="details-button"
          disabled={isSubmitting || !cuisineId || !categoryId}
        >
          {isSubmitting ? "Сохранение..." : "Сохранить изменения"}
        </button>
      </form>

      {message && (
        <p className="results-count" role="status">
          {message}
        </p>
      )}

      <Link href="/admin/recipes" className="admin-page-link">
        ← Назад к рецептам
      </Link>
    </main>
  );
}