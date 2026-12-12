import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { SQLiteDatabase, useSQLiteContext } from "expo-sqlite";
import { Appbar, Button, List, Text } from "react-native-paper";
import { ScrollView, View } from "react-native";
import {
  getShoppingListItem,
  type ShoppingListItem,
} from "../database/repositories/shoppingListsItemsRepository";

interface ShoppingListProps {
  shoppingListId: number;
}
// Shopping list id only provides the id number for list. The rest are fetched from database.
const ShoppingList = ({ shoppingListId }: ShoppingListProps) => {
  const router = useRouter();
  const db = useSQLiteContext();
  const [items, setItems] = useState<ShoppingListItem[]>([]);
  const [error, setError] = useState<string | null>(null);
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

  return (
    <>
      <ScrollView>
        <Appbar.Header>
          <Appbar.Content title="Tähän ostoslistan nimi"></Appbar.Content>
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
