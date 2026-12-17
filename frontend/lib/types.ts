export type Cuisine = {
  id: number;
  name: string;
  description: string;
};

export type Category = {
  id: number;
  name: string;
  description: string;
};

export type Recipe = {
  id: number;
  name: string;
  image: string;
  difficulty: "Лёгкая" | "Средняя" | "Сложная";
  cookingTime: number;
  ingredients: string[];
  instructions: string[];
  cuisineId: number;
  categoryId: number;
  cuisine: Cuisine;
  category: Category;
};