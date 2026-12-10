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

//Find all
export const getAllProducts = async(
    db:SQLiteDatabase): Promise<ShoppingListItem[]> => {
return db.getAllAsync("SELECT * FROM shopping_list_items")
}

export const getSingleProduct = async(db:SQLiteDatabase, shoppingListId: number):Promise<ShoppingListItem[]> => {
    return db.getAllAsync("SELECT * FROM shopping_list_items WHERE shopping_list_id = ?", shoppingListId);
}

//Find by Id
  export const addProduct = async (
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
export const editProduct = async (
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
export const removeProduct = async(db:SQLiteDatabase, id:number) : Promise<void> => {
    if(!Number.isInteger(id) || id < 1) {throw new Error ("Virheellinen tuotteen tunniste.")}
    const result = await db.runAsync(`DELETE FROM shopping_list_items WHERE id = ?`, [id])
    if(result.changes === 0){throw new Error ("Poistettavaa tuotetta ei löytynyt")}
}