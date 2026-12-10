import { Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import AddItem from "../../components/AddItem";

export default function AddItemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shoppingListId = Number(id);

  if (!Number.isInteger(shoppingListId) || shoppingListId < 1) {
    return <Text>Virheellinen ostoslistan tunniste.</Text>;
  }
  return <AddItem shoppingListId={shoppingListId} />;
}
