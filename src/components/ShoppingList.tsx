import { Text, View, ScrollView } from "react-native";
import { Appbar, Button } from "react-native-paper";
import { useRouter } from "expo-router";

interface ShoppingListProps {
  shoppingListId: number;
}
// Shopping list id only provides the id number for list. The rest are fetched from database.
const ShoppingList = ({ shoppingListId }: ShoppingListProps) => {
  const router = useRouter();
  const addToList = (id: number) => {
    router.push(`/add-item/${id}`);
  };
  return (
    <>
      <ScrollView>
        <Appbar.Header>
          <Appbar.Content title="Tähän ostoslistan nimi"></Appbar.Content>
        </Appbar.Header>
        <View>
          <Text>Listan tunniste: {shoppingListId}</Text>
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
