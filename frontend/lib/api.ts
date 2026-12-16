
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

import type { Recipe } from "../app/components/RecipeCard";
import type { Cuisine, Category } from "./mock-data";

export type RecipeResponse = Recipe;
export type CuisineResponse = Cuisine;
export type CategoryResponse = Category;

export async function getRecipes() {
  const response = await fetch(`${API_URL}/recipes`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить рецепты");
  }

  return response.json();
}

export async function getRecipe(id: number) {
  const response = await fetch(`${API_URL}/recipes/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Не удалось загрузить рецепт");
  }

  return response.json();
}

export async function getCuisines() {
  const response = await fetch(`${API_URL}/cuisines`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить кухни");
  }

  return response.json();
}

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить категории");
  }

  return response.json();
}

async function sendRequest(
  url: string,
  method: "POST" | "PATCH",
  data: unknown
) {
  const response = await fetch(`${API_URL}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.error?.message ?? "Ошибка при отправке данных"
    );
  }

  return response.json();
}

export async function createRecipe(data: Omit<RecipeResponse, "id" | "cuisine" | "category">) {
  return sendRequest("/recipes", "POST", data);
}

export async function updateRecipe(
  id: number,
  data: Partial<Omit<RecipeResponse, "id" | "cuisine" | "category">>
) {
  return sendRequest(`/recipes/${id}`, "PATCH", data);
}

export async function createCuisine(
  data: Omit<CuisineResponse, "id">
) {
  return sendRequest("/cuisines", "POST", data);
}

export async function updateCuisine(
  id: number,
  data: Partial<Omit<CuisineResponse, "id">>
) {
  return sendRequest(`/cuisines/${id}`, "PATCH", data);
}

export async function createCategory(
  data: Omit<CategoryResponse, "id">
) {
  return sendRequest("/categories", "POST", data);
}

export async function updateCategory(
  id: number,
  data: Partial<Omit<CategoryResponse, "id">>
) {
  return sendRequest(`/categories/${id}`, "PATCH", data);
}