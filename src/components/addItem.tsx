import { ScrollView, View } from "react-native";
import { useState } from "react";
import {
  Appbar,
  List,
  Text,
  Button,
  Portal,
  Dialog,
  TextInput,
} from "react-native-paper";

import {
  addShoppingListItem,
  addRecipeToShoppingList,
} from "../database/repositories/shoppingListsItemsRepository";
import {
  createRecipe,
  getSingleRecipe,
  type Recipe,
} from "../database/repositories/recipesRepository";
import { useSQLiteContext } from "expo-sqlite";

interface AddItemProps {
  shoppingListId: number;
}

interface RecipeIngredientDraft {
  productName: string;
  quantity: number;
  unit: string;
}

export default function AddItem({ shoppingListId }: AddItemProps) {
  const [accordionExpanded, setAccordionExpanded] = useState<string | boolean>(
    false,
  );
  const [recipeSearch, setRecipeSearch] = useState("");
  const [foundRecipes, setFoundRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const db = useSQLiteContext();
  const [windowHandler, setWindowHandler] = useState<boolean>(false);
  const [recipeDialogOpen, setRecipeDialogOpen] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState("");
  const [productUnit, setProductUnit] = useState("");
  const [recipeName, setRecipeName] = useState<string>("");
  const [draftIngredients, setDraftIngredients] = useState<
    RecipeIngredientDraft[]
  >([]);
  const [ingredientName, setIngredientName] = useState("");
  const [ingredientQuantity, setIngredientQuantity] = useState("");
  const [ingredientUnit, setIngredientUnit] = useState("");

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
      await addShoppingListItem(db, {
        productName,
        quantity: Number(productQuantity.replace(",", ".")),
        unit: productUnit,
        shoppingListId,
      });
      setProductName("");
      setProductQuantity("");
      setProductUnit("");
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Tuotteen lisääminen epäonnistui.",
      );
    }
  }

  //Save recipe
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
  async function searchRecipes() {
    const searchTerm = recipeSearch.trim();

    if (!searchTerm) {
      setFoundRecipes([]);
      setSelectedRecipe(null);
      setSearchError("Kirjoita reseptin nimi.");
      return;
    }

    try {
      const results = await getSingleRecipe(db, searchTerm);
      setFoundRecipes(results);
      setSelectedRecipe(null);
      setSearchError(results.length === 0 ? "Reseptiä ei löytynyt." : null);
    } catch (error) {
      setSearchError(
        error instanceof Error ? error.message : "Reseptien haku epäonnistui.",
      );
    }
  }

  async function addSelectedRecipe() {
    if (!selectedRecipe) return;

    try {
      await addRecipeToShoppingList(db, shoppingListId, selectedRecipe.id);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Reseptin lisääminen ostoslistalle epäonnistui.",
      );
    }
  }
  return (
    <ScrollView>
      <Appbar.Header>
        <Appbar.Content title="Tuotteen lisäys" />
      </Appbar.Header>
      <View style={{ flexDirection: "row", gap: 10, justifyContent: "center" }}>
        <Button mode="contained" onPress={() => setWindowHandler(false)}>
          Lisää tuote
        </Button>
        <Button mode="contained" onPress={() => setWindowHandler(true)}>
          Lisää resepti
        </Button>
      </View>
      <View>
        {windowHandler === false ? (
          <View>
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
            <Button
              mode="contained"
              onPress={() => {
                void saveShoppingListItem();
              }}
            >
              Lisää ostoslistalle
            </Button>
          </View>
        ) : (
          <View>
            <Text>Annoksen lisäyslomake</Text>
            <TextInput
              label="Hae resepti nimellä"
              value={recipeSearch}
              onChangeText={setRecipeSearch}
            />
            <Button mode="outlined" onPress={() => void searchRecipes()}>
              Hae
            </Button>

            {searchError && <Text>{searchError}</Text>}

            {foundRecipes.map((recipe) => (
              <List.Item
                key={recipe.id}
                title={recipe.name}
                description={`${recipe.ingredients.length} ainesosaa`}
                onPress={() => setSelectedRecipe(recipe)}
                right={() =>
                  selectedRecipe?.id === recipe.id ? (
                    <List.Icon icon="check" />
                  ) : null
                }
              />
            ))}

            <Button
              mode="contained"
              disabled={selectedRecipe === null}
              onPress={() => void addSelectedRecipe()}
            >
              Lisää valittu resepti ostoslistalle
            </Button>
            <Button mode="contained" onPress={() => setRecipeDialogOpen(true)}>
              Lisää uusi annos.
            </Button>
          </View>
        )}
      </View>
      <View>
        <List.Accordion
          title="Tuotelista"
          expanded={accordionExpanded === "panel1"}
          onPress={() =>
            setAccordionExpanded((current) =>
              current === "panel1" ? false : "panel1",
            )
          }
        >
          {<Text>Tuotelista tähän</Text>}
        </List.Accordion>
      </View>
      <Portal>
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
            <Button onPress={() => void saveRecipe()}>Tallenna</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
}
