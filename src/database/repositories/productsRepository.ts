import type { SQLiteDatabase } from "expo-sqlite";

export interface Product {
  id: number;
  name: string;
}

export interface ProductInput {
  name: string;
}

export const addProduct = async (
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
