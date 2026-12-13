import { useCallback, useState } from "react";
import { useFocusEffect, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { Appbar, Button, IconButton, List, Text } from "react-native-paper";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  getShoppingListItem,
  removeShoppingListItem,
  type ShoppingListItem,
} from "../database/repositories/shoppingListsItemsRepository";

interface ShoppingListProps {
  shoppingListId: number;
  shoppingListName: string;
}

// The list ID identifies which items to load from the database.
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
          // Ignore results when this screen loses focus before the query completes.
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
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Appbar.Header>
          <Appbar.Content title={shoppingListName} />
        </Appbar.Header>
        {error && <Text style={styles.errorText}>{error}</Text>}
        <View style={styles.listContainer}>
          {items.length === 0 && !error ? (
            <View style={styles.emptyState}>
              <Text>Ostoslistalla ei ole vielä tuotteita.</Text>
            </View>
          ) : (
            items.map((item) => (
              <List.Item
                style={styles.listItemContainer}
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

      <SafeAreaView edges={["bottom"]} style={styles.footer}>
        <Button
          mode="contained"
          icon="plus"
          accessibilityLabel="Lisää tuote ostoslistalle"
          style={styles.addButton}
          contentStyle={styles.addButtonContent}
          onPress={() => addToList(shoppingListId)}
        >
          Lisää
        </Button>
      </SafeAreaView>
    </View>
  );
};

export default ShoppingList;

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 16 },
  listContainer: {
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  listItemContainer: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  errorText: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  footer: {
    backgroundColor: "#FFFFFF",
    borderTopColor: "#E5E7EB",
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  addButton: {
    borderRadius: 12,
  },
  addButtonContent: {
    minHeight: 48,
  },
});
