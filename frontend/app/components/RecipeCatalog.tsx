"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Toolbar from "./Toolbar";
import RecipeList from "./RecipeList";
import type { Recipe } from "../../lib/types";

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
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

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

          startTransition(() => {
            router.refresh();
          });
        }}
        onRandom={() => {
          if (filteredRecipes.length === 0) return;

          const randomIndex = Math.floor(
            Math.random() * filteredRecipes.length
          );

          router.push(`/recipes/${filteredRecipes[randomIndex].id}`);
        }}
        randomLoading={false}
        loading={isPending}
      />

      <RecipeList
        recipes={filteredRecipes}
        loading={isPending}
        error={null}
      />
    </>
  );
}