import dotenv from 'dotenv';

const result = dotenv.config({
  path: '.env.test',
  override: true,
});

if (result.error) {
  throw new Error('Failed to load .env.test');
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('Test DATABASE_URL is missing');
}

const databaseName = new URL(databaseUrl).pathname;

if (databaseName !== '/recipe_catalog_test') {
  throw new Error(
    'Integration tests must use recipe_catalog_test',
  );
}