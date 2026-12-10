import { Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import ShoppingList from "../../components/ShoppingList";

export default function ShoppingListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shoppingListId = Number(id);

  if (!Number.isInteger(shoppingListId) || shoppingListId < 1) {
    return <Text>Virheellinen ostoslistan tunniste.</Text>;
  }

  return <ShoppingList shoppingListId={shoppingListId} />;
}
