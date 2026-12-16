
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { recipes, cuisines, categories } from "../../../../../lib/mock-data";

type Difficulty = "Лёгкая" | "Средняя" | "Сложная";

export default function EditRecipePage() {
  const params = useParams<{ id: string }>();
  const recipe = recipes.find((item) => item.id === Number(params.id));

  const [name, setName] = useState(recipe?.name ?? "");
  const [image, setImage] = useState(recipe?.image ?? "");
  const [difficulty, setDifficulty] = useState<Difficulty>(
    recipe?.difficulty ?? "Лёгкая"
  );
  const [cookingTime, setCookingTime] = useState(
    String(recipe?.cookingTime ?? 30)
  );
  const [ingredients, setIngredients] = useState(
    recipe?.ingredients.join("\n") ?? ""
  );
  const [instructions, setInstructions] = useState(
    recipe?.instructions.join("\n") ?? ""
  );
  const [cuisineId, setCuisineId] = useState(
    String(recipe?.cuisineId ?? 1)
  );
  const [categoryId, setCategoryId] = useState(
    String(recipe?.categoryId ?? 1)
  );
  const [message, setMessage] = useState("");

  if (!recipe) {
    return (
      <main className="container">
        <header className="admin-header">
          <h1>Рецепт не найден</h1>
          <p>Проверьте адрес страницы или вернитесь к списку рецептов.</p>
        </header>

        <Link href="/admin/recipes" className="admin-page-link">
          ← Назад к рецептам
        </Link>
      </main>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!recipe) return;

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

    const updatedRecipe = {
      id: recipe.id,
      name: name.trim(),
      image: image.trim(),
      difficulty,
      cookingTime: Number(cookingTime),
      ingredients: ingredientList,
      instructions: instructionList,
      cuisineId: Number(cuisineId),
      categoryId: Number(categoryId),
    };

    console.log("Изменённый рецепт:", updatedRecipe);

    setMessage(
      "Изменения подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Редактировать рецепт</h1>
        <p>Измените нужные поля и подготовьте обновлённые данные.</p>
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

        <button type="submit" className="details-button">
          Подготовить изменения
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
