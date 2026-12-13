import type { SQLiteDatabase } from "expo-sqlite";

//Single ingredient
export interface RecipeIngredient {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unit: string;
}
//Recipe with ingredients included
export interface Recipe {
  id: number;
  name: string;
  ingredients: RecipeIngredient[];
}
//Id for ingredient and product name
export interface RecipeIngredientInput {
  productId?: number;
  quantity: number;
  unit: string;
  productName: string;
}
//input for a recipe
export interface RecipeInput {
  name: string;
  ingredients: RecipeIngredientInput[];
}
// used for searching recipe with ingredients included
interface RecipeQueryRow {
  recipeId: number;
  recipeName: string;
  ingredientId: number | null;
  productId: number | null;
  productName: string | null;
  quantity: number | null;
  unit: string | null;
}

export const getAllRecipes = async (db: SQLiteDatabase): Promise<Recipe[]> => {
  const rows = await db.getAllAsync<RecipeQueryRow>(`
    SELECT
      recipes.id AS recipeId,
      recipes.name AS recipeName,
      recipe_ingredients.id AS ingredientId,
      products.id AS productId,
      products.name AS productName,
      recipe_ingredients.quantity,
      recipe_ingredients.unit
    FROM recipes
    LEFT JOIN recipe_ingredients
      ON recipe_ingredients.recipe_id = recipes.id
    LEFT JOIN products
      ON products.id = recipe_ingredients.product_id
    ORDER BY recipes.id, recipe_ingredients.id
  `);

  const recipes = new Map<number, Recipe>();

  for (const row of rows) {
    let recipe = recipes.get(row.recipeId);

    if (!recipe) {
      recipe = {
        id: row.recipeId,
        name: row.recipeName,
        ingredients: [],
      };
      recipes.set(recipe.id, recipe);
    }

    if (
      row.ingredientId !== null &&
      row.productId !== null &&
      row.productName !== null &&
      row.quantity !== null &&
      row.unit !== null
    ) {
      recipe.ingredients.push({
        id: row.ingredientId,
        productId: row.productId,
        productName: row.productName,
        quantity: row.quantity,
        unit: row.unit,
      });
    }
  }

  return Array.from(recipes.values());
};

export const createRecipe = async (
  db: SQLiteDatabase,
  input: RecipeInput,
): Promise<number> => {
  const recipeName = input.name.trim();

  if (!recipeName) {
    throw new Error("Reseptin nimi ei voi olla tyhjä.");
  }

  if (input.ingredients.length === 0) {
    throw new Error("Reseptissä tulee olla vähintään yksi ainesosa.");
  }

  const ingredients = input.ingredients.map((ingredient) => {
    const productName = ingredient.productName.trim();
    const unit = ingredient.unit.trim();

    if (!productName) {
      throw new Error("Ainesosan nimi ei voi olla tyhjä.");
    }

    if (!Number.isFinite(ingredient.quantity) || ingredient.quantity <= 0) {
      throw new Error("Ainesosan määrän tulee olla positiivinen luku.");
    }

    if (!unit) {
      throw new Error("Ainesosalle tulee antaa yksikkö.");
    }

    return {
      productName,
      quantity: ingredient.quantity,
      unit,
    };
  });

  let recipeId: number | undefined;

  await db.withTransactionAsync(async () => {
    const recipeResult = await db.runAsync(
      "INSERT INTO recipes (name) VALUES (?)",
      recipeName,
    );
    const newRecipeId = recipeResult.lastInsertRowId;
    recipeId = newRecipeId;

    for (const ingredient of ingredients) {
      const existingProduct = await db.getFirstAsync<{ id: number }>(
        "SELECT id FROM products WHERE name = ? COLLATE NOCASE LIMIT 1",
        ingredient.productName,
      );

      let productId: number;

      if (existingProduct) {
        productId = existingProduct.id;
      } else {
        const productResult = await db.runAsync(
          "INSERT INTO products (name) VALUES (?)",
          ingredient.productName,
        );
        productId = productResult.lastInsertRowId;
      }

      await db.runAsync(
        `INSERT INTO recipe_ingredients
          (recipe_id, product_id, quantity, unit)
         VALUES (?, ?, ?, ?)`,
        [newRecipeId, productId, ingredient.quantity, ingredient.unit],
      );
    }
  });

  if (recipeId === undefined) {
    throw new Error("Reseptin tallennus ei palauttanut tunnistetta.");
  }

  return recipeId;
};

export const getSingleRecipe = async (
  db: SQLiteDatabase,
  searchParam: string,
): Promise<Recipe[]> => {
  const recipeName = searchParam.trim();

  if (!recipeName) {
    throw new Error("Reseptiä on haettava nimellä.");
  }

  const rows = await db.getAllAsync<RecipeQueryRow>(
    `
    SELECT
      recipes.id AS recipeId,
      recipes.name AS recipeName,
      recipe_ingredients.id AS ingredientId,
      products.id AS productId,
      products.name AS productName,
      recipe_ingredients.quantity,
      recipe_ingredients.unit
    FROM recipes
    LEFT JOIN recipe_ingredients
      ON recipe_ingredients.recipe_id = recipes.id
    LEFT JOIN products
      ON products.id = recipe_ingredients.product_id
    WHERE recipes.name = ? COLLATE NOCASE
    ORDER BY recipes.id, recipe_ingredients.id
    `,
    recipeName,
  );

  const recipes = new Map<number, Recipe>();

  for (const row of rows) {
    let recipe = recipes.get(row.recipeId);

    if (!recipe) {
      recipe = {
        id: row.recipeId,
        name: row.recipeName,
        ingredients: [],
      };
      recipes.set(recipe.id, recipe);
    }

    if (
      row.ingredientId !== null &&
      row.productId !== null &&
      row.productName !== null &&
      row.quantity !== null &&
      row.unit !== null
    ) {
      recipe.ingredients.push({
        id: row.ingredientId,
        productId: row.productId,
        productName: row.productName,
        quantity: row.quantity,
        unit: row.unit,
      });
    }
  }

  return Array.from(recipes.values());
};


export const removeRecipe = async(db: SQLiteDatabase, id: number) : Promise<void> => {
  if(!id || id < 1){
    throw new Error("Virheellinen reseptin tunniste")
  } 
  await db.withTransactionAsync(async ()=> {
    await db.runAsync(
      "DELETE from recipe_ingredients WHERE recipe_id = ?", id,
    )
    const result = await db.runAsync(
      "DELETE FROM recipes WHERE id = ?", id
    );
    if(result.changes === 0){
      throw new Error("Poistettavaa reseptiä ei löytynyt.")
    }
  });
};