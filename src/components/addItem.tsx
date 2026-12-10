import { ScrollView, View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { Appbar, List, Text } from "react-native-paper";

import {
  getAllProducts,
  getSingleProduct,
  addProduct,
  editProduct,
  removeProduct,
} from "../database/repositories/shoppingListsItemsRepository";

interface AddItemProps {
  shoppingListId: number;
}

export default function AddItem({ shoppingListId }: AddItemProps) {
  const [accordionExpanded, setAccordionExpanded] = useState<string | boolean>(
    false,
  );

  return (
    <ScrollView>
      <Appbar.Header>
        <Appbar.Content title="Tuotteen lisäys" />
      </Appbar.Header>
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
    </ScrollView>
  );
}
