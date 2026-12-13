import { ScrollView, View } from "react-native";
import { useEffect, useState } from "react";
import {
  Appbar,
  List,
  Text,
  Button,
  Portal,
  Dialog,
  TextInput,
  IconButton,
} from "react-native-paper";

import {
  addShoppingListItem,
  addRecipeToShoppingList,
} from "../database/repositories/shoppingListsItemsRepository";
import {
  createRecipe,
  getAllRecipes,
  removeRecipe,
  type Recipe,
} from "../database/repositories/recipesRepository";
import { useSQLiteContext } from "expo-sqlite";

import {
  addProduct,
  getAllProducts,
  removeProduct,
  type Product,
} from "../database/repositories/productsRepository";

interface AddItemProps {
  shoppingListId: number;
}

interface RecipeIngredientDraft {
  productName: string;
  quantity: number;
  unit: string;
}

export default function AddItem({ shoppingListId }: AddItemProps) {
  const [loadError, setLoadError] = useState<string | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const db = useSQLiteContext();
  const [windowHandler, setWindowHandler] = useState<boolean>(false);
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [recipeDialogOpen, setRecipeDialogOpen] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [productName, setProductName] = useState<string>("");
  const [productQuantity, setProductQuantity] = useState<string>("");
  const [productUnit, setProductUnit] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recipeName, setRecipeName] = useState<string>("");
  const [draftIngredients, setDraftIngredients] = useState<
    RecipeIngredientDraft[]
  >([]);
  const [ingredientName, setIngredientName] = useState("");
  const [ingredientQuantity, setIngredientQuantity] = useState("");
  const [ingredientUnit, setIngredientUnit] = useState("");
  const [recipeList, setRecipeList] = useState<Recipe[]>([]);
  const [productsList, setProductsList] = useState<Product[]>([]);

  function addIngredientRow() {
    setSaveError(null);

    const productName = ingredientName.trim();
    const quantity = Number(ingredientQuantity.replace(",", "."));
    const unit = ingredientUnit.trim();

    if (!productName || !unit || !Number.isFinite(quantity) || quantity <= 0) {
      setSaveError("Täytä ainesosan nimi, positiivinen määrä ja yksikkö.");
      return;
    }

    setDraftIngredients((currentIngredients) => [
      ...currentIngredients,
      { productName, quantity, unit },
    ]);
    setIngredientName("");
    setIngredientQuantity("");
    setIngredientUnit("");
  }

  async function saveShoppingListItem() {
    setSaveError(null);
    try {
      await db.withTransactionAsync(async () => {
        const productId = await addProduct(db, { name: productName });
        await addShoppingListItem(db, {
          productName,
          productId,
          quantity: Number(productQuantity.replace(",", ".")),
          unit: productUnit,
          shoppingListId,
        });
      });
      await loadAllProducts();
      setProductName("");
      setProductQuantity("");
      setProductUnit("");
      setProductDialogOpen(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Tuotteen lisääminen epäonnistui.",
      );
    }
  }

  async function saveRecipe() {
    setSaveError(null);
    if (!recipeName.trim()) {
      setSaveError("Anna reseptin nimi.");
      return;
    }
    if (draftIngredients.length === 0) {
      setSaveError("Lisää reseptiin vähintään yksi ainesosa.");
      return;
    }
    try {
      await createRecipe(db, {
        name: recipeName,
        ingredients: draftIngredients,
      });
      await loadAllProducts();
      await loadAllRecipes();
      setRecipeName("");
      setDraftIngredients([]);
      setIngredientName("");
      setIngredientQuantity("");
      setIngredientUnit("");
      setRecipeDialogOpen(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Reseptin tallennus epäonnistui.",
      );
    }
  }
  async function addSelectedRecipe() {
    if (!selectedRecipe) return;

    try {
      await addRecipeToShoppingList(db, shoppingListId, selectedRecipe.id);
      void loadAllRecipes();
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Reseptin lisääminen ostoslistalle epäonnistui.",
      );
    }
  }

  async function removeExistingRecipe(id: number) {
    try {
      await removeRecipe(db, id);
      await loadAllRecipes();
    } catch (error) {
      setRemoveError("Reseptin poistaminen epäonnistui");
    }
  }

  async function removeExistingProduct(id: number) {
    try {
      await removeProduct(db, id);
      await loadAllProducts();
    } catch (error) {
      setRemoveError("Tuotteen poistaminen epäonnistui");
    }
  }
  async function loadAllProducts() {
    try {
      const products = await getAllProducts(db);
      setProductsList(products);
    } catch (error) {
      setLoadError("Tuotteiden lataaminen epäonnistui");
    }
  }

  async function loadAllRecipes() {
    try {
      const recipes = await getAllRecipes(db);
      setRecipeList(recipes);
    } catch (error) {
      setLoadError("Reseptien lataaminen epäonnistui");
    }
  }
  useEffect(() => {
    void loadAllRecipes();
    void loadAllProducts();
  }, [db]);

  return (
    <ScrollView>
      <Appbar.Header>
        <Appbar.Content title="Tuotteen lisäys" />
      </Appbar.Header>
      <View style={{ flexDirection: "row", gap: 10, justifyContent: "center" }}>
        <Button mode="contained" onPress={() => setWindowHandler(false)}>
          Lisää tuote
        </Button>
        <Button
          mode="contained"
          onPress={() => {
            setWindowHandler(true);
            setSelectedRecipe(null);
          }}
        >
          Lisää resepti
        </Button>
      </View>
      <View>
        {windowHandler === false ? (
          <View>
            <Button
              mode="contained"
              onPress={() => {
                setSaveError(null);
                setSelectedProduct(null);
                setProductName("");
                setProductQuantity("");
                setProductUnit("");
                setProductDialogOpen(true);
              }}
            >
              Lisää uusi tuote
            </Button>
            <View>
              {productsList.map((product) => (
                <List.Item
                  key={product.id}
                  title={product.name}
                  onLongPress={() => void removeExistingProduct(product.id)}
                  onPress={() => setSelectedProduct(product)}
                  right={() =>
                    selectedProduct?.id === product.id ? (
                      <IconButton
                        icon="cart-plus"
                        accessibilityLabel={`Lisää ${product.name} ostoslistalle`}
                        onPress={() => {
                          setProductName(product.name);
                          setProductQuantity("");
                          setProductUnit("");
                          setSaveError(null);
                          setProductDialogOpen(true);
                        }}
                      />
                    ) : null
                  }
                />
              ))}
            </View>
          </View>
        ) : (
          <View>
            <Button mode="contained" onPress={() => setRecipeDialogOpen(true)}>
              Lisää uusi resepti
            </Button>
            <View>
              {recipeList.map((recipe) => (
                <List.Item
                  key={recipe.id}
                  title={recipe.name}
                  onLongPress={() => {
                    void removeExistingRecipe(recipe.id);
                  }}
                  description={`${recipe.ingredients.length} ainesosaa`}
                  onPress={() => setSelectedRecipe(recipe)}
                  right={() =>
                    selectedRecipe?.id === recipe.id ? (
                      <List.Icon icon="check" />
                    ) : null
                  }
                />
              ))}
            </View>
            {recipeList.length > 0 && (
              <Button
                mode="contained"
                disabled={!selectedRecipe}
                icon="plus"
                onPress={() => {
                  void addSelectedRecipe();
                  setSelectedRecipe(null);
                }}
              >
                Lisää ostoslistaan
              </Button>
            )}
          </View>
        )}
      </View>

      <Portal>
        <Dialog
          visible={productDialogOpen}
          onDismiss={() => setProductDialogOpen(false)}
        >
          <Dialog.Title>Lisää tuote ostoslistalle</Dialog.Title>

          <Dialog.Content>
            <TextInput
              label="Tuotteen nimi"
              value={productName}
              onChangeText={setProductName}
            />
            <TextInput
              label="Määrä"
              value={productQuantity}
              onChangeText={setProductQuantity}
              keyboardType="decimal-pad"
            />
            <TextInput
              label="Yksikkö"
              value={productUnit}
              onChangeText={setProductUnit}
            />
            {saveError && <Text>{saveError}</Text>}
          </Dialog.Content>

          <Dialog.Actions>
            <Button onPress={() => setProductDialogOpen(false)}>Peruuta</Button>
            <Button onPress={() => void saveShoppingListItem()}>Lisää</Button>
          </Dialog.Actions>
        </Dialog>

        <Dialog
          visible={recipeDialogOpen}
          onDismiss={() => setRecipeDialogOpen(false)}
        >
          <Dialog.Title>Uusi resepti</Dialog.Title>

          <Dialog.Content>
            <TextInput
              label="Reseptin nimi"
              value={recipeName}
              onChangeText={setRecipeName}
            />

            <TextInput
              label="Ainesosa"
              value={ingredientName}
              onChangeText={setIngredientName}
            />
            <TextInput
              label="Määrä"
              value={ingredientQuantity}
              onChangeText={setIngredientQuantity}
              keyboardType="decimal-pad"
            />
            <TextInput
              label="Yksikkö"
              value={ingredientUnit}
              onChangeText={setIngredientUnit}
            />

            {draftIngredients.map((ingredient, index) => (
              <List.Item
                key={`${ingredient.productName}-${index}`}
                title={ingredient.productName}
                description={`${ingredient.quantity} ${ingredient.unit}`}
              />
            ))}

            {saveError && <Text>{saveError}</Text>}

            <Button mode="outlined" onPress={addIngredientRow}>
              Lisää ainesosa
            </Button>
          </Dialog.Content>

          <Dialog.Actions>
            <Button onPress={() => setRecipeDialogOpen(false)}>Peruuta</Button>
            <Button
              onPress={() => {
                void saveRecipe();
                setSelectedRecipe(null);
              }}
            >
              Tallenna
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}
