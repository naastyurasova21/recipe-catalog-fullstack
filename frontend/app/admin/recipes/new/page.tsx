
"use client";

import { useState } from "react";
import Link from "next/link";
import { cuisines, categories } from "../../../../lib/mock-data";

type Difficulty = "Лёгкая" | "Средняя" | "Сложная";

export default function NewRecipePage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Лёгкая");
  const [cookingTime, setCookingTime] = useState("30");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cuisineId, setCuisineId] = useState("1");
  const [categoryId, setCategoryId] = useState("1");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const ingredientList = ingredients
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const instructionList = instructions
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (ingredientList.length === 0 || instructionList.length === 0) {
      setMessage("Добавьте хотя бы один ингредиент и один шаг приготовления.");
      return;
    }

    const recipe = {
      name: name.trim(),
      image: image.trim(),
      difficulty,
      cookingTime: Number(cookingTime),
      ingredients: ingredientList,
      instructions: instructionList,
      cuisineId: Number(cuisineId),
      categoryId: Number(categoryId),
    };

    console.log("Новый рецепт:", recipe);

    setMessage(
      "Данные рецепта подготовлены! Сохранение подключим к API позже."
    );
  }

  return (
    <main className="container">
      <header className="admin-header">
        <h1>Добавить рецепт</h1>
        <p>
          Заполните информацию о новом блюде.
          Ингредиенты и шаги приготовления указывайте каждый с новой строки.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>
          Название рецепта
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Например, Паста Карбонара"
          />
        </label>

        <label>
          Ссылка на изображение
          <input
            required
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/image.jpg"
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
            placeholder={"Спагетти\nЯйца\nСыр"}
          />
        </label>

        <label>
          Шаги приготовления (каждый с новой строки)
          <textarea
            required
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder={"Отварить спагетти\nПриготовить соус\nСмешать ингредиенты"}
          />
        </label>

        <label>
          Кухня
          <select
            value={cuisineId}
            onChange={(e) => setCuisineId(e.target.value)}
          >
            {cuisines.map((cuisine) => (
              <option key={cuisine.id} value={cuisine.id}>
                {cuisine.name}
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
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="details-button">
          Подготовить рецепт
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
