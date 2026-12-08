import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initializeDatabase } from "../database/database";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="shoppinglist.db" onInit={initializeDatabase}>
      <Stack />
    </SQLiteProvider>
  );
}
