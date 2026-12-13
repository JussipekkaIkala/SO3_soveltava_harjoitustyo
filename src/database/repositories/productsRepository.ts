import type { SQLiteDatabase } from "expo-sqlite";

export interface Product {
  id: number;
  name: string;
}

export interface ProductInput {
  name: string;
}

export const addProductToCatalogue = async (
  db: SQLiteDatabase,
  input: ProductInput,
): Promise<number> => {
  const productName = input.name.trim();

  if (!productName) {
    throw new Error("Tuotteen nimi ei voi olla tyhjä.");
  }

  const existingProduct = await db.getFirstAsync<{ id: number }>(
    "SELECT id FROM products WHERE name = ? COLLATE NOCASE LIMIT 1",
    productName,
  );

  if (existingProduct) {
    return existingProduct.id;
  }

  const result = await db.runAsync(
    "INSERT INTO products (name) VALUES (?)",
    productName,
  );

  return result.lastInsertRowId;
};

export const getAllProducts = async (
  db: SQLiteDatabase,
): Promise<Product[]> => {
  return db.getAllAsync<Product>(
    "SELECT id, name FROM products ORDER BY name COLLATE NOCASE",
  );
};

//Can only remove a product that's not tied to a recipe. Will need to be fixes in later iterations.
export const removeProduct = async (
  db: SQLiteDatabase,
  id: number,
): Promise<void> => {
  if (!Number.isInteger(id) || id < 1) {
    throw new Error("Virheellinen tuotteen tunniste.");
  }

  const recipeUse = await db.getFirstAsync<{ id: number }>(
    "SELECT id FROM recipe_ingredients WHERE product_id = ? LIMIT 1",
    id,
  );

  if (recipeUse) {
    throw new Error("Tuotetta käytetään tallennetussa reseptissä.");
  }

  const result = await db.runAsync(
    "DELETE FROM products WHERE id = ?",
    id,
  );

  if (result.changes === 0) {
    throw new Error("Poistettavaa tuotetta ei löytynyt.");
  }
};


