import type {SQLiteDatabase} from "expo-sqlite";


export interface ShoppingListItem {
  id: number;
  shopping_list_id: number;
  product_id: number | null;
  product_name: string;
  quantity: number;
  unit: string;
  source_recipe_id: number | null;
  source_recipe_name: string | null;
  is_checked: 0 | 1;
}

// Database row fields use snake_case to match SQLite columns; input fields use camelCase for TypeScript conventions.

export interface ShoppingListItemInput {
    productName : string; 
    quantity: number;
    unit: string;
    shoppingListId: number;
    productId?: number | null;
    sourceRecipeId? : number | null;
    sourceRecipeName?:string | null;
    isChecked?: 0 | 1
}

interface RecipeIngredientRow {
  productId: number;
  productName: string;
  quantity: number;
  unit: string;
}




//Find all
export const getAllShoppingListItems = async(
    db:SQLiteDatabase): Promise<ShoppingListItem[]> => {
return db.getAllAsync("SELECT * FROM shopping_list_items")
}

export const getShoppingListItem = async(db:SQLiteDatabase, shoppingListId: number):Promise<ShoppingListItem[]> => {
    return db.getAllAsync(
      `SELECT *
       FROM shopping_list_items
       WHERE shopping_list_id = ?
       ORDER BY product_name COLLATE NOCASE ASC`,
      shoppingListId,
    );
}

//Find by Id
  export const addShoppingListItem = async (
  db: SQLiteDatabase,
  item: ShoppingListItemInput
): Promise<number> => {
  const productName = item.productName.trim();
  const unit = item.unit.trim();

  if (!productName) {
    throw new Error("Tuotteelle tulee antaa nimi.");
  }

  if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
    throw new Error("Määrän tulee olla positiivinen luku.");
  }

  if (!unit) {
    throw new Error("Tuotteelle tulee antaa yksikkö.");
  }

  if (!Number.isInteger(item.shoppingListId) || item.shoppingListId < 1) {
    throw new Error("Virheellinen ostoslistan tunniste.");
  }

  //Insert into database
  const result = await db.runAsync(
    `INSERT INTO shopping_list_items (
      shopping_list_id,
      product_id,
      product_name,
      quantity,
      unit,
      source_recipe_id,
      source_recipe_name,
      is_checked
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      item.shoppingListId,
      item.productId ?? null,
      productName,
      item.quantity,
      unit,
      item.sourceRecipeId ?? null,
      item.sourceRecipeName?.trim() || null,
      item.isChecked ?? 0,
    ]
  );

  return result.lastInsertRowId;
};

//Edit product details
export const editShoppingListItem = async (
  db: SQLiteDatabase,
  item: ShoppingListItem
): Promise<void> => {
  const productName = item.product_name.trim();
  const unit = item.unit.trim();

  if (!productName) {
    throw new Error("Tuotteelle tulee antaa nimi.");
  }

  if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
    throw new Error("Määrän tulee olla positiivinen luku.");
  }

  if (!unit) {
    throw new Error("Tuotteelle tulee antaa yksikkö.");
  }

  if (!Number.isInteger(item.id) || item.id < 1) {
    throw new Error("Virheellinen tuotteen tunniste.");
  }

  await db.runAsync(
    `UPDATE shopping_list_items
     SET product_name = ?, quantity = ?, unit = ?
     WHERE id = ?`,
    [productName, item.quantity, unit, item.id]
  );
};



//Delete product. 
export const removeShoppingListItem = async(db:SQLiteDatabase, id:number) : Promise<void> => {
    if(!Number.isInteger(id) || id < 1) {throw new Error ("Virheellinen tuotteen tunniste.")}
    const result = await db.runAsync(`DELETE FROM shopping_list_items WHERE id = ?`, [id])
    if(result.changes === 0){throw new Error ("Poistettavaa tuotetta ei löytynyt")}
}


export const addRecipeToShoppingList = async (
  db: SQLiteDatabase,
  shoppingListId: number,
  recipeId: number,
): Promise<number> => {
  if (!Number.isInteger(shoppingListId) || shoppingListId < 1) {
    throw new Error("Virheellinen ostoslistan tunniste.");
  }

  if (!Number.isInteger(recipeId) || recipeId < 1) {
    throw new Error("Virheellinen reseptin tunniste.");
  }

  let addedCount = 0;

  await db.withTransactionAsync(async () => {
    const recipe = await db.getFirstAsync<{ id: number; name: string }>(
      "SELECT id, name FROM recipes WHERE id = ?",
      recipeId,
    );

    if (!recipe) {
      throw new Error("Reseptiä ei löytynyt.");
    }

    const ingredients = await db.getAllAsync<RecipeIngredientRow>(
      `
      SELECT
        products.id AS productId,
        products.name AS productName,
        recipe_ingredients.quantity,
        recipe_ingredients.unit
      FROM recipe_ingredients
      INNER JOIN products
        ON products.id = recipe_ingredients.product_id
      WHERE recipe_ingredients.recipe_id = ?
      ORDER BY recipe_ingredients.id
      `,
      recipeId,
    );

    if (ingredients.length === 0) {
      throw new Error("Reseptissä ei ole ainesosia.");
    }

    for (const ingredient of ingredients) {
      await db.runAsync(
        `
        INSERT INTO shopping_list_items (
          shopping_list_id,
          product_id,
          product_name,
          quantity,
          unit,
          source_recipe_id,
          source_recipe_name,
          is_checked
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 0)
        `,
        [
          shoppingListId,
          ingredient.productId,
          ingredient.productName,
          ingredient.quantity,
          ingredient.unit,
          recipe.id,
          recipe.name,
        ],
      );
    }

    addedCount = ingredients.length;
  });

  return addedCount;
};