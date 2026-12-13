import { ScrollView, View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import {
  Appbar,
  IconButton,
  List,
  Text,
  Dialog,
  Portal,
  Button,
  TextInput,
} from "react-native-paper";
import {
  getShoppingLists,
  createShoppingList,
  removeShoppingList,
  renameShoppingList,
} from "../database/repositories/shoppingListsRepository";
import { useSQLiteContext } from "expo-sqlite";
import { type ShoppingListInterface } from "../database/repositories/shoppingListsRepository";
import { useRouter } from "expo-router";

interface NewListDialog {
  open: boolean;
  listName: string;
}

interface EditListDialog {
  open: boolean;
  listName: string;
  id: number | null;
}

interface RemoveListDialog {
  open: boolean;
  id: number | null;
}

export default function FrontPage() {
  const db = useSQLiteContext();
  const router = useRouter();

  const openSelectedList = (id: number, name: string) => {
    router.push({
      pathname: "/shopping-list/[id]",
      params: { id: String(id), name },
    });
  };

  const [shoppingLists, setShoppingLists] = useState<ShoppingListInterface[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);

  const [listAddDialog, setListAddDialog] = useState<NewListDialog>({
    open: false,
    listName: "",
  });

  const [listRenameDialog, setListRenameDialog] = useState<EditListDialog>({
    open: false,
    listName: "",
    id: null,
  });

  const [listRemoveDialog, setListRemoveDialog] = useState<RemoveListDialog>({
    open: false,
    id: null,
  });

  async function removeExistingList(id: number) {
    try {
      await removeShoppingList(db, id);
      setListRemoveDialog((prev) => ({ ...prev, open: false, id: null }));
      await loadShoppingLists();
    } catch (error) {
      setError("Listan poistaminen epäonnistui");
    }
  }

  async function loadShoppingLists() {
    try {
      const lists = await getShoppingLists(db);
      setShoppingLists(lists);
    } catch (error) {
      setError("Ostoslistojen lataus epäonnistui.");
    }
  }

  async function savenewShoppingList() {
    try {
      await createShoppingList(db, listAddDialog.listName);
      await loadShoppingLists();
      setListAddDialog((prev) => ({ ...prev, open: false, listName: "" }));
    } catch (error) {
      setError("Ostoslistan tallennus epäonnistui.");
    }
  }

  async function renameExistingList() {
    const id = listRenameDialog.id;
    const newName = listRenameDialog.listName;
    if (id === null) {
      setError("Muokattavaa ostoslistaa ei valittu");
      return;
    }
    try {
      await renameShoppingList(db, id, newName);
      setListRenameDialog((prev) => ({
        ...prev,
        open: false,
        listName: "",
        id: null,
      }));
      await loadShoppingLists();
    } catch (error) {
      setError("Ostoslistan muuttaminen epäonnistui");
    }
  }

  useEffect(() => {
    void loadShoppingLists();
  }, [db]);

  return (
    <>
      <ScrollView>
        <View>
          <Appbar.Header>
            <Appbar.Content title="Ostoslistat" />
          </Appbar.Header>

          {error && <Text> {error}</Text>}
          {shoppingLists.map((item) => (
            <List.Item
              style={styles.listItemContainer}
              key={item.id}
              title={item.name}
              onPress={() => openSelectedList(item.id, item.name)}
              onLongPress={() =>
                setListRenameDialog((prev) => ({
                  ...prev,
                  open: true,
                  listName: item.name,
                  id: item.id,
                }))
              }
              right={() => (
                <IconButton
                  icon="delete"
                  accessibilityLabel={`Poista ${item.name}`}
                  onPress={() =>
                    setListRemoveDialog({
                      open: true,
                      id: item.id,
                    })
                  }
                />
              )}
            />
          ))}
        </View>
      </ScrollView>
      <Button
        mode="contained"
        icon="plus"
        accessibilityLabel="Lisää ostoslista"
        onPress={() => setListAddDialog((prev) => ({ ...prev, open: true }))}
      >
        Uusi ostoslista
      </Button>

      <View style={styles.container}>
        <Portal>
          <Dialog
            visible={listAddDialog.open}
            onDismiss={() =>
              setListAddDialog((prev) => ({ ...prev, open: false }))
            }
          >
            <Dialog.Title>Uusi ostoslista</Dialog.Title>
            <Dialog.Content>
              <TextInput
                label="Ostoslista"
                value={listAddDialog.listName}
                placeholder="Nimeä lista..."
                onChangeText={(newName) =>
                  setListAddDialog((prev) => ({ ...prev, listName: newName }))
                }
              ></TextInput>
            </Dialog.Content>
            <Dialog.Actions>
              <Button
                mode="contained"
                accessibilityLabel="Tallenna uusi ostoslista"
                disabled={!listAddDialog.listName.trim()}
                onPress={() => void savenewShoppingList()}
              >
                Tallenna
              </Button>
            </Dialog.Actions>
          </Dialog>
          <Dialog
            visible={listRenameDialog.open}
            onDismiss={() =>
              setListRenameDialog((prev) => ({ ...prev, open: false }))
            }
          >
            <TextInput
              label="Uusi nimi"
              value={listRenameDialog.listName}
              placeholder="Nimeä lista"
              onChangeText={(newName) =>
                setListRenameDialog((prev) => ({ ...prev, listName: newName }))
              }
            ></TextInput>
            <Dialog.Actions>
              <Button
                mode="contained"
                accessibilityLabel="Päivitä ostoslistan nimi"
                disabled={!listRenameDialog.listName.trim()}
                onPress={() => {
                  if (listRenameDialog.id !== null) {
                    void renameExistingList();
                  }
                }}
              >
                Tallenna
              </Button>
            </Dialog.Actions>
          </Dialog>
          <Dialog
            visible={listRemoveDialog.open}
            onDismiss={() =>
              setListRemoveDialog((prev) => ({
                ...prev,
                open: false,
                id: null,
              }))
            }
          >
            <Dialog.Title>Vahvista poisto</Dialog.Title>

            <Dialog.Content>
              <Text>Haluatko varmasti poistaa ostoslistan?</Text>
            </Dialog.Content>

            <Dialog.Actions>
              <Button
                onPress={() =>
                  setListRemoveDialog({
                    open: false,
                    id: null,
                  })
                }
              >
                Peruuta
              </Button>

              <Button
                mode="contained"
                icon="delete"
                onPress={() => {
                  if (listRemoveDialog.id !== null) {
                    void removeExistingList(listRemoveDialog.id);
                  }
                }}
              >
                Poista
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  listItemContainer: {
    borderRadius: 12,
    marginHorizontal: 12,
    marginVertical: 5,
    overflow: "hidden",
  },
});
