import {
  test,
  describe,
  before,
  beforeEach,
  after,
} from 'node:test';
import assert from 'node:assert/strict';

import {
  startTestServer,
  stopTestServer,
  clearDatabase,
  request,
} from './http-helper.js';

before(async () => {
  await startTestServer();
});

beforeEach(async () => {
  await clearDatabase();
});

after(async () => {
  try {
    await clearDatabase();
  } finally {
    await stopTestServer();
  }
});

describe('Cuisine API', () => {
  const cuisineData = {
    name: 'Italian',
    description: 'Italian cuisine',
  };

  async function createCuisine() {
    const response = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cuisineData),
    });

    assert.equal(response.status, 201);

    return response.json();
  }

  test('GET /cuisines returns an empty list', async () => {
    const response = await request('/cuisines');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });

  test('POST /cuisines creates a cuisine', async () => {
    const cuisine = await createCuisine();

    assert.ok(Number.isInteger(cuisine.id));
    assert.ok(cuisine.id > 0);
    assert.equal(cuisine.name, cuisineData.name);
    assert.equal(cuisine.description, cuisineData.description);
  });

  test('GET /cuisines returns created cuisines', async () => {
    const cuisine = await createCuisine();

    const response = await request('/cuisines');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), [cuisine]);
  });

  test('GET /cuisines/:id returns a cuisine', async () => {
    const cuisine = await createCuisine();

    const response = await request(
      `/cuisines/${cuisine.id}`,
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), cuisine);
  });

  test('PATCH /cuisines/:id updates a cuisine', async () => {
    const cuisine = await createCuisine();

    const response = await request(
      `/cuisines/${cuisine.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: 'Updated description',
        }),
      },
    );

    assert.equal(response.status, 200);

    const updated = await response.json();

    assert.deepEqual(updated, {
      ...cuisine,
      description: 'Updated description',
    });

    const savedResponse = await request(
      `/cuisines/${cuisine.id}`,
    );

    assert.equal(savedResponse.status, 200);
    assert.deepEqual(await savedResponse.json(), updated);
  });

  test('POST /cuisines rejects duplicate names', async () => {
    await createCuisine();

    const response = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cuisineData),
    });

    assert.equal(response.status, 409);

    const body = await response.json();

    assert.equal(body.error.code, 'CONFLICT');
  });

  test('POST /cuisines rejects invalid data', async () => {
    const response = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: '',
        description: 'Invalid cuisine',
      }),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('PATCH /cuisines/:id rejects empty updates', async () => {
    const cuisine = await createCuisine();

    const response = await request(
      `/cuisines/${cuisine.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      },
    );

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('GET /cuisines/:id returns 404 for missing cuisine', async () => {
    const response = await request('/cuisines/999999');

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });

  test('PATCH /cuisines/:id returns 404 for missing cuisine', async () => {
    const response = await request('/cuisines/999999', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: 'Updated description',
      }),
    });

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });
});

describe('Category API', () => {
  const categoryData = {
    name: 'Breakfast',
    description: 'Breakfast recipes',
  };

  async function createCategory() {
    const response = await request('/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData),
    });

    assert.equal(response.status, 201);

    return response.json();
  }

  test('GET /categories returns an empty list', async () => {
    const response = await request('/categories');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });

  test('POST /categories creates a category', async () => {
    const category = await createCategory();

    assert.ok(Number.isInteger(category.id));
    assert.ok(category.id > 0);
    assert.equal(category.name, categoryData.name);
    assert.equal(category.description, categoryData.description);
  });

  test('GET /categories returns created categories', async () => {
    const category = await createCategory();

    const response = await request('/categories');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), [category]);
  });

  test('GET /categories/:id returns a category', async () => {
    const category = await createCategory();

    const response = await request(
      `/categories/${category.id}`,
    );

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), category);
  });

  test('PATCH /categories/:id updates a category', async () => {
    const category = await createCategory();

    const response = await request(
      `/categories/${category.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: 'Updated description',
        }),
      },
    );

    assert.equal(response.status, 200);

    const updated = await response.json();

    assert.deepEqual(updated, {
      ...category,
      description: 'Updated description',
    });

    const savedResponse = await request(
      `/categories/${category.id}`,
    );

    assert.equal(savedResponse.status, 200);
    assert.deepEqual(await savedResponse.json(), updated);
  });

  test('POST /categories rejects duplicate names', async () => {
    await createCategory();

    const response = await request('/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(categoryData),
    });

    assert.equal(response.status, 409);

    const body = await response.json();

    assert.equal(body.error.code, 'CONFLICT');
  });

  test('POST /categories rejects invalid data', async () => {
    const response = await request('/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Breakfast',
        description: '',
      }),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('PATCH /categories/:id rejects empty updates', async () => {
    const category = await createCategory();

    const response = await request(
      `/categories/${category.id}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      },
    );

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('GET /categories/:id returns 404 for missing category', async () => {
    const response = await request('/categories/999999');

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });

  test('PATCH /categories/:id returns 404 for missing category', async () => {
    const response = await request('/categories/999999', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: 'Updated description',
      }),
    });

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });
});

describe('Recipe API', () => {
  async function createRelations() {
    const cuisineResponse = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Italian',
        description: 'Italian cuisine',
      }),
    });

    assert.equal(cuisineResponse.status, 201);

    const categoryResponse = await request('/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Dinner',
        description: 'Dinner recipes',
      }),
    });

    assert.equal(categoryResponse.status, 201);

    return {
      cuisine: await cuisineResponse.json(),
      category: await categoryResponse.json(),
    };
  }

  async function prepareRecipe() {
    const { cuisine, category } = await createRelations();

    const data = {
      name: 'Test Pizza',
      image: 'https://example.com/pizza.jpg',
      difficulty: 'Лёгкая',
      cookingTime: 30,
      ingredients: ['Tomatoes', 'Cheese'],
      instructions: ['Prepare ingredients', 'Bake pizza'],
      cuisineId: cuisine.id,
      categoryId: category.id,
    };

    return { data, cuisine, category };
  }

  async function createRecipe() {
    const { data, cuisine, category } = await prepareRecipe();

    const response = await request('/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    assert.equal(response.status, 201);

    const recipe = await response.json();

    return { recipe, data, cuisine, category };
  }

  test('GET /recipes returns an empty list', async () => {
    const response = await request('/recipes');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });

  test('POST /recipes creates a recipe with relations', async () => {
    const { recipe, data, cuisine, category } =
      await createRecipe();

    assert.ok(Number.isInteger(recipe.id));
    assert.ok(recipe.id > 0);

    assert.deepEqual(recipe, {
      id: recipe.id,
      ...data,
      cuisine,
      category,
    });
  });

  test('GET /recipes returns created recipes', async () => {
    const { recipe } = await createRecipe();

    const response = await request('/recipes');

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), [recipe]);
  });

  test('GET /recipes/:id returns a recipe', async () => {
    const { recipe } = await createRecipe();

    const response = await request(`/recipes/${recipe.id}`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), recipe);
  });

  test('PATCH /recipes/:id updates recipe fields', async () => {
    const { recipe } = await createRecipe();

    const changes = {
      cookingTime: 45,
      difficulty: 'Сложная',
    };

    const response = await request(`/recipes/${recipe.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(changes),
    });

    assert.equal(response.status, 200);

    const updated = await response.json();

    assert.deepEqual(updated, {
      ...recipe,
      ...changes,
    });

    const savedResponse = await request(
      `/recipes/${recipe.id}`,
    );

    assert.equal(savedResponse.status, 200);
    assert.deepEqual(await savedResponse.json(), updated);
  });

  test('PATCH /recipes/:id updates recipe relations', async () => {
    const { recipe } = await createRecipe();

    const cuisineResponse = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'French',
        description: 'French cuisine',
      }),
    });

    assert.equal(cuisineResponse.status, 201);

    const cuisine = await cuisineResponse.json();

    const categoryResponse = await request('/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Lunch',
        description: 'Lunch recipes',
      }),
    });

    assert.equal(categoryResponse.status, 201);

    const category = await categoryResponse.json();

    const response = await request(`/recipes/${recipe.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cuisineId: cuisine.id,
        categoryId: category.id,
      }),
    });

    assert.equal(response.status, 200);

    const updated = await response.json();

    assert.deepEqual(updated, {
      ...recipe,
      cuisineId: cuisine.id,
      categoryId: category.id,
      cuisine,
      category,
    });

    const savedResponse = await request(
      `/recipes/${recipe.id}`,
    );

    assert.equal(savedResponse.status, 200);
    assert.deepEqual(await savedResponse.json(), updated);
  });

  test('POST /recipes rejects invalid data', async () => {
    const { data } = await prepareRecipe();

    const response = await request('/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        cookingTime: -10,
      }),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('POST /recipes rejects missing cuisine', async () => {
    const { data } = await prepareRecipe();

    const response = await request('/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        cuisineId: 999999,
      }),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('POST /recipes rejects missing category', async () => {
    const { data } = await prepareRecipe();

    const response = await request('/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        categoryId: 999999,
      }),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('PATCH /recipes/:id rejects invalid relations', async () => {
    const { recipe } = await createRecipe();

    for (const changes of [
      { cuisineId: 999999 },
      { categoryId: 999999 },
    ]) {
      const response = await request(`/recipes/${recipe.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(changes),
      });

      assert.equal(response.status, 400);

      const body = await response.json();

      assert.equal(body.error.code, 'VALIDATION_ERROR');
    }

    const savedResponse = await request(
      `/recipes/${recipe.id}`,
    );

    assert.equal(savedResponse.status, 200);
    assert.deepEqual(await savedResponse.json(), recipe);
  });

  test('PATCH /recipes/:id rejects empty updates', async () => {
    const { recipe } = await createRecipe();

    const response = await request(`/recipes/${recipe.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });

  test('GET /recipes/:id returns 404 for missing recipe', async () => {
    const response = await request('/recipes/999999');

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });

  test('PATCH /recipes/:id returns 404 for missing recipe', async () => {
    const response = await request('/recipes/999999', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cookingTime: 45,
      }),
    });

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });
});

describe('Common API', () => {
  test('GET /health returns database connection status', async () => {
    const response = await request('/health');

    assert.equal(response.status, 200);

    assert.deepEqual(await response.json(), {
      status: 'ok',
      database: 'connected',
    });
  });

  test('Unknown route returns 404', async () => {
    const response = await request('/unknown');

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.error.code, 'NOT_FOUND');
  });

  test('API rejects invalid IDs', async () => {
    const resources = [
      'cuisines',
      'categories',
      'recipes',
    ];

    const invalidIds = [
      'abc',
      '0',
      '-1',
      '1.5',
      '2147483648',
    ];

    for (const resource of resources) {
      for (const id of invalidIds) {
        const response = await request(
          `/${resource}/${id}`,
        );

        assert.equal(response.status, 400);

        const body = await response.json();

        assert.equal(body.error.code, 'VALIDATION_ERROR');
      }
    }
  });

  test('API rejects malformed JSON', async () => {
    const response = await request('/cuisines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: '{"name":',
    });

    assert.equal(response.status, 400);

    const body = await response.json();

    assert.equal(body.error.code, 'VALIDATION_ERROR');
  });
});