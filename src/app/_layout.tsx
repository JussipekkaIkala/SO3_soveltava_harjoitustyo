import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initializeDatabase } from "../database/database";
import { PaperProvider } from "react-native-paper";
import { MD3LightTheme } from "react-native-paper";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="shoppinglist.db" onInit={initializeDatabase}>
      <PaperProvider theme={MD3LightTheme}>
        <Stack screenOptions={{ headerShown: false }} />
      </PaperProvider>
    </SQLiteProvider>
  );
}
