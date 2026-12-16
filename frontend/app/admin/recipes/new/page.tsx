"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCuisines,
  getCategories,
  createRecipe,
} from "../../../../lib/api";
import type {
  CuisineResponse,
  CategoryResponse,
} from "../../../../lib/api";

type Difficulty = "Лёгкая" | "Средняя" | "Сложная";

export default function NewRecipePage() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Лёгкая");
  const [cookingTime, setCookingTime] = useState("30");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cuisineId, setCuisineId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const [cuisines, setCuisines] = useState<CuisineResponse[]>([]);
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadOptions() {
      try {
        const [cuisineList, categoryList] = await Promise.all([
          getCuisines(),
          getCategories(),
        ]);

        setCuisines(cuisineList);
        setCategories(categoryList);

        setCuisineId(String(cuisineList[0]?.id ?? ""));
        setCategoryId(String(categoryList[0]?.id ?? ""));

        if (!cuisineList.length || !categoryList.length) {
          setMessage("Сначала создайте кухню и категорию.");
        }
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Не удалось загрузить кухни и категории."
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadOptions();
  }, []);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting || isLoading) return;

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

    if (!name.trim() || !image.trim() || !cuisineId || !categoryId) {
      setMessage("Заполните все поля формы.");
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

    setIsSubmitting(true);
    setMessage("");

    try {
      await createRecipe(recipe);

      router.push("/admin/recipes");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Не удалось создать рецепт."
      );
    } finally {
      setIsSubmitting(false);
    }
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

        <button
          type="submit"
          className="details-button"
          disabled={
            isSubmitting ||
            isLoading ||
            !cuisineId ||
            !categoryId
          }
        >
          {isLoading
            ? "Загрузка данных..."
            : isSubmitting
              ? "Сохранение..."
              : "Сохранить рецепт"}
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
