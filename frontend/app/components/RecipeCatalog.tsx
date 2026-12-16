
"use client";

import { useMemo, useState } from "react";
import Toolbar from "./Toolbar";
import RecipeList from "./RecipeList";
import type { Recipe } from "./RecipeCard";

type Cuisine = {
  id: number;
  name: string;
};

type RecipeCatalogProps = {
  recipes: Recipe[];
  cuisines: Cuisine[];
};

export default function RecipeCatalog({
  recipes,
  cuisines,
}: RecipeCatalogProps) {
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("");

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesQuery = recipe.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());

      const matchesCuisine =
        cuisine === "" || recipe.cuisineId === Number(cuisine);

      return matchesQuery && matchesCuisine;
    });
  }, [recipes, query, cuisine]);

  return (
    <>
      <Toolbar
        query={query}
        setQuery={setQuery}
        cuisine={cuisine}
        setCuisine={setCuisine}
        cuisines={cuisines}
        onRefresh={() => {
          setQuery("");
          setCuisine("");
        }}
        onRandom={() => {
          if (filteredRecipes.length === 0) return;

          const randomIndex = Math.floor(
            Math.random() * filteredRecipes.length
          );

          window.location.href = `/recipes/${filteredRecipes[randomIndex].id}`;
        }}
        randomLoading={false}
        loading={false}
      />

      <RecipeList
        recipes={filteredRecipes}
        loading={false}
        error={null}
      />
    </>
  );
}
