import type { SQLiteDatabase } from "expo-sqlite";

const DATABASE_VERSION = 3;

export async function initializeDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync("PRAGMA foreign_keys = ON;");
  await db.execAsync("PRAGMA journal_mode = WAL;");

  const result = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version"
  );
  const currentVersion = result?.user_version ?? 0;

  if (currentVersion === DATABASE_VERSION) {
    return;
  }

  if (currentVersion > DATABASE_VERSION) {
    throw new Error(
      `Database version ${currentVersion} is newer than supported version ${DATABASE_VERSION}.`
    );
  }

  if (currentVersion === 0) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS products (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS recipes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS recipe_ingredients (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          recipe_id INTEGER NOT NULL REFERENCES recipes(id),
          product_id INTEGER NOT NULL REFERENCES products(id),
          quantity REAL NOT NULL,
          unit TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS shopping_list (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS shopping_list_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          shopping_list_id INTEGER NOT NULL
            REFERENCES shopping_list(id) ON DELETE CASCADE,
          product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
          product_name TEXT NOT NULL,
          quantity REAL NOT NULL,
          unit TEXT NOT NULL,
          source_recipe_id INTEGER
            REFERENCES recipes(id) ON DELETE SET NULL,
          source_recipe_name TEXT,
          is_checked INTEGER NOT NULL DEFAULT 0
            CHECK (is_checked IN (0, 1))
        );
      `);

      await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION};`);
    });

    return;
  }

  if (currentVersion === 1 || currentVersion === 2) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        CREATE TABLE shopping_list_items_new (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          shopping_list_id INTEGER NOT NULL
            REFERENCES shopping_list(id) ON DELETE CASCADE,
          product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
          product_name TEXT NOT NULL,
          quantity REAL NOT NULL,
          unit TEXT NOT NULL,
          source_recipe_id INTEGER
            REFERENCES recipes(id) ON DELETE SET NULL,
          source_recipe_name TEXT,
          is_checked INTEGER NOT NULL DEFAULT 0
            CHECK (is_checked IN (0, 1))
        );

        INSERT INTO shopping_list_items_new (
          id,
          shopping_list_id,
          product_id,
          product_name,
          quantity,
          unit,
          source_recipe_id,
          source_recipe_name,
          is_checked
        )
        SELECT
          id,
          shopping_list_id,
          product_id,
          product_name,
          quantity,
          unit,
          source_recipe_id,
          source_recipe_name,
          is_checked
        FROM shopping_list_items;

        DROP TABLE shopping_list_items;

        ALTER TABLE shopping_list_items_new
          RENAME TO shopping_list_items;
      `);

      await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION};`);
    });

    return;
  }

  throw new Error(`No migration available from database version ${currentVersion}.`);
}
