
import type { Recipe } from "../app/components/RecipeCard";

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

export const cuisines: Cuisine[] = [
  {
    id: 1,
    name: "Итальянская",
    description: "Блюда итальянской кухни",
  },
  {
    id: 2,
    name: "Азиатская",
    description: "Блюда азиатской кухни",
  },
  {
    id: 3,
    name: "Французская",
    description: "Блюда французской кухни",
  },
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Основные блюда",
    description: "Сытные блюда для обеда и ужина",
  },
  {
    id: 2,
    name: "Десерты",
    description: "Сладкие блюда",
  },
  {
    id: 3,
    name: "Завтраки",
    description: "Блюда для начала дня",
  },
];

export const recipes: Recipe[] = [
  {
    id: 1,
    name: "Паста Карбонара",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3",
    difficulty: "Средняя",
    cookingTime: 30,
    ingredients: ["Спагетти", "Яйца", "Сыр", "Бекон"],
    instructions: [
      "Отварить спагетти",
      "Приготовить соус",
      "Смешать ингредиенты",
    ],
    cuisineId: 1,
    categoryId: 1,
    cuisine: cuisines[0],
    category: categories[0],
  },
  {
    id: 2,
    name: "Французские блины",
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548",
    difficulty: "Лёгкая",
    cookingTime: 20,
    ingredients: ["Молоко", "Яйца", "Мука", "Сахар"],
    instructions: [
      "Смешать ингредиенты",
      "Подготовить тесто",
      "Обжарить блины",
    ],
    cuisineId: 3,
    categoryId: 3,
    cuisine: cuisines[2],
    category: categories[2],
  },
  {
    id: 3,
    name: "Азиатская лапша",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624",
    difficulty: "Средняя",
    cookingTime: 25,
    ingredients: ["Лапша", "Овощи", "Соевый соус"],
    instructions: [
      "Подготовить овощи",
      "Отварить лапшу",
      "Обжарить всё вместе",
    ],
    cuisineId: 2,
    categoryId: 1,
    cuisine: cuisines[1],
    category: categories[0],
  },
];
