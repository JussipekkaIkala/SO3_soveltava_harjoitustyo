import { useCallback, useState } from "react";
import { Icon, useFocusEffect, useRouter } from "expo-router";
import { SQLiteDatabase, useSQLiteContext } from "expo-sqlite";
import { Appbar, Button, IconButton, List, Text } from "react-native-paper";
import { ScrollView, View } from "react-native";
import {
  getShoppingListItem,
  removeShoppingListItem,
  type ShoppingListItem,
} from "../database/repositories/shoppingListsItemsRepository";

interface ShoppingListProps {
  shoppingListId: number;
  shoppingListName: string;
}
// Shopping list id only provides the id number for list. The rest are fetched from database.
const ShoppingList = ({
  shoppingListId,
  shoppingListName,
}: ShoppingListProps) => {
  const router = useRouter();
  const db = useSQLiteContext();
  const [items, setItems] = useState<ShoppingListItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<ShoppingListItem | null>();
  const addToList = (id: number) => {
    router.push(`/add-item/${id}`);
  };
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadItems() {
        try {
          const listItems = await getShoppingListItem(db, shoppingListId);
          if (isActive) {
            setItems(listItems);
            setError(null);
          }
        } catch {
          if (isActive) {
            setError("Ostoslistan tuotteiden lataaminen epäonnistui.");
          }
        }
      }

      void loadItems();

      return () => {
        isActive = false;
      };
    }, [db, shoppingListId]),
  );

  async function removeFromList(id: number) {
    try {
      await removeShoppingListItem(db, id);
      const updatedItems = await getShoppingListItem(db, shoppingListId);
      setItems(updatedItems);
    } catch (error) {
      setError("Tuotteen poistaminen epäonnistui");
    }
  }

  return (
    <>
      <ScrollView>
        <Appbar.Header>
          <Appbar.Content title={shoppingListName}></Appbar.Content>
        </Appbar.Header>
        <View>
          {error && <Text>{error}</Text>}

          {items.length === 0 && !error ? (
            <Text>Ostoslistalla ei ole vielä tuotteita.</Text>
          ) : (
            items.map((item) => (
              <List.Item
                key={item.id}
                title={item.product_name}
                onPress={() => setSelectedItem(item)}
                right={() => (
                  <IconButton
                    icon="cart-remove"
                    accessibilityLabel={`Poista ${item.product_name} ostoslistasta`}
                    disabled={selectedItem?.id !== item.id}
                    onPress={() => removeFromList(item.id)}
                  />
                )}
                description={`${item.quantity} ${item.unit}${
                  item.source_recipe_name ? ` / ${item.source_recipe_name}` : ""
                }`}
              />
            ))
          )}
        </View>
      </ScrollView>
      <Button
        mode="contained"
        icon="plus"
        onPress={() => addToList(shoppingListId)}
      >
        Lisää
      </Button>
    </>
  );
};

export default ShoppingList;
