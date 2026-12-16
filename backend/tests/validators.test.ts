import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  createCuisineSchema,
  updateCuisineSchema,
} from '../src/validators/cuisine.validator.js';

import {
  createCategorySchema,
  updateCategorySchema,
} from '../src/validators/category.validator.js';

import {
  createRecipeSchema,
  updateRecipeSchema,
} from '../src/validators/recipe.validator.js';

const validRecipe = {
  name: 'Test recipe',
  image: 'https://example.com/recipe.jpg',
  difficulty: 'Лёгкая',
  cookingTime: 30,
  ingredients: ['Tomatoes', 'Salt'],
  instructions: ['Mix ingredients'],
  cuisineId: 1,
  categoryId: 1,
};

test('Cuisine: accepts valid data and trims strings', () => {
  const result = createCuisineSchema.parse({
    name: '  Italian  ',
    description: '  Italian recipes  ',
  });

  assert.deepEqual(result, {
    name: 'Italian',
    description: 'Italian recipes',
  });
});

test('Cuisine: rejects empty name', () => {
  const result = createCuisineSchema.safeParse({
    name: '   ',
    description: 'Description',
  });

  assert.equal(result.success, false);
});

test('Cuisine: rejects missing required fields', () => {
  assert.equal(
    createCuisineSchema.safeParse({
      name: 'Italian',
    }).success,
    false,
  );
});

test('Cuisine: rejects unknown fields', () => {
  assert.equal(
    createCuisineSchema.safeParse({
      id: 1,
      name: 'Italian',
      description: 'Description',
    }).success,
    false,
  );
});

test('Cuisine: accepts partial update', () => {
  assert.equal(
    updateCuisineSchema.safeParse({
      name: 'New name',
    }).success,
    true,
  );
});

test('Cuisine: rejects empty update', () => {
  assert.equal(
    updateCuisineSchema.safeParse({}).success,
    false,
  );
});

test('Category: accepts valid data', () => {
  assert.equal(
    createCategorySchema.safeParse({
      name: 'Dinner',
      description: 'Dinner recipes',
    }).success,
    true,
  );
});

test('Category: rejects empty description', () => {
  assert.equal(
    createCategorySchema.safeParse({
      name: 'Dinner',
      description: '',
    }).success,
    false,
  );
});

test('Category: rejects empty update', () => {
  assert.equal(
    updateCategorySchema.safeParse({}).success,
    false,
  );
});

test('Recipe: accepts valid data', () => {
  assert.equal(
    createRecipeSchema.safeParse(validRecipe).success,
    true,
  );
});

test('Recipe: rejects invalid difficulty', () => {
  assert.equal(
    createRecipeSchema.safeParse({
      ...validRecipe,
      difficulty: 'Easy',
    }).success,
    false,
  );
});

test('Recipe: rejects invalid image URL', () => {
  assert.equal(
    createRecipeSchema.safeParse({
      ...validRecipe,
      image: 'not-a-url',
    }).success,
    false,
  );
});

test('Recipe: rejects non-HTTP image URL', () => {
  assert.equal(
    createRecipeSchema.safeParse({
      ...validRecipe,
      image: 'ftp://example.com/image.jpg',
    }).success,
    false,
  );
});

test('Recipe: rejects invalid cooking time', () => {
  for (const cookingTime of [0, -10, 1.5, '30']) {
    assert.equal(
      createRecipeSchema.safeParse({
        ...validRecipe,
        cookingTime,
      }).success,
      false,
    );
  }
});

test('Recipe: rejects empty ingredients', () => {
  assert.equal(
    createRecipeSchema.safeParse({
      ...validRecipe,
      ingredients: [],
    }).success,
    false,
  );
});

test('Recipe: rejects empty instruction strings', () => {
  assert.equal(
    createRecipeSchema.safeParse({
      ...validRecipe,
      instructions: ['   '],
    }).success,
    false,
  );
});

test('Recipe: rejects invalid relation IDs', () => {
  for (const id of [0, -1, 1.5, 2147483648, '1']) {
    assert.equal(
      createRecipeSchema.safeParse({
        ...validRecipe,
        cuisineId: id,
      }).success,
      false,
    );

    assert.equal(
      createRecipeSchema.safeParse({
        ...validRecipe,
        categoryId: id,
      }).success,
      false,
    );
  }
});

test('Recipe: accepts partial update', () => {
  assert.equal(
    updateRecipeSchema.safeParse({
      cookingTime: 45,
    }).success,
    true,
  );
});

test('Recipe: rejects empty update', () => {
  assert.equal(
    updateRecipeSchema.safeParse({}).success,
    false,
  );
});

test('Recipe: rejects ID modification', () => {
  assert.equal(
    updateRecipeSchema.safeParse({
      id: 100,
    }).success,
    false,
  );
});