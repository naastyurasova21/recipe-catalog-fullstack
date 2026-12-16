import type { Recipe } from "../app/components/RecipeCard";
import type { Cuisine, Category } from "./mock-data";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

export type RecipeResponse = Recipe;
export type CuisineResponse = Cuisine;
export type CategoryResponse = Category;

export type RecipeInput = Omit<
  RecipeResponse,
  "id" | "cuisine" | "category"
>;

export type CuisineInput = Omit<CuisineResponse, "id">;
export type CategoryInput = Omit<CategoryResponse, "id">;

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.error?.message ??
        `Ошибка API: ${response.status}`
    );
  }

  return response.json();
}

async function getById<T>(
  path: string
): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Ошибка API: ${response.status}`);
  }

  return response.json();
}

async function sendRequest<T>(
  path: string,
  method: "POST" | "PATCH",
  data: unknown
): Promise<T> {
  return request<T>(path, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

// Recipes

export function getRecipes() {
  return request<RecipeResponse[]>("/recipes");
}

export function getRecipe(id: number) {
  return getById<RecipeResponse>(`/recipes/${id}`);
}

export function createRecipe(data: RecipeInput) {
  return sendRequest<RecipeResponse>(
    "/recipes",
    "POST",
    data
  );
}

export function updateRecipe(
  id: number,
  data: Partial<RecipeInput>
) {
  return sendRequest<RecipeResponse>(
    `/recipes/${id}`,
    "PATCH",
    data
  );
}

// Cuisines

export function getCuisines() {
  return request<CuisineResponse[]>("/cuisines");
}

export function getCuisine(id: number) {
  return getById<CuisineResponse>(`/cuisines/${id}`);
}

export function createCuisine(data: CuisineInput) {
  return sendRequest<CuisineResponse>(
    "/cuisines",
    "POST",
    data
  );
}

export function updateCuisine(
  id: number,
  data: Partial<CuisineInput>
) {
  return sendRequest<CuisineResponse>(
    `/cuisines/${id}`,
    "PATCH",
    data
  );
}

// Categories

export function getCategories() {
  return request<CategoryResponse[]>("/categories");
}

export function getCategory(id: number) {
  return getById<CategoryResponse>(`/categories/${id}`);
}

export function createCategory(data: CategoryInput) {
  return sendRequest<CategoryResponse>(
    "/categories",
    "POST",
    data
  );
}

export function updateCategory(
  id: number,
  data: Partial<CategoryInput>
) {
  return sendRequest<CategoryResponse>(
    `/categories/${id}`,
    "PATCH",
    data
  );
}