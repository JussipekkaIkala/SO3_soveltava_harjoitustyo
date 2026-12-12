//This file contains the repository for shopping lists in the application
import type {SQLiteDatabase} from "expo-sqlite";


export interface ShoppingListInterface {
    id: number;
    name : string; 
    created_at: string;
}




export const getShoppingLists = async (db: SQLiteDatabase): Promise<ShoppingListInterface[]> => {
    return db.getAllAsync<ShoppingListInterface>("SELECT * FROM shopping_list ORDER BY created_at DESC");
}

export const createShoppingList = async (db: SQLiteDatabase, name: string): Promise<void> => {
    const listName = name.trim();
    if (!listName) {
        throw new Error("Ostoslistan nimi ei voi olla tyhjä.");
    }
    await db.runAsync("INSERT INTO shopping_list (name) VALUES (?);", [listName]);
}

export const removeShoppingList = async(db: SQLiteDatabase, id: number): Promise<void> =>{
    if(!id || id < 1){throw new Error("Virheellinen ostoslistan tunniste")}
    await db.runAsync("DELETE FROM shopping_list WHERE id = ?;", [id]);
}

export const renameShoppingList = async(db: SQLiteDatabase, id: number, newName: string): Promise<void> => {
    const newTrimmedName = newName.trim();
    if (!newTrimmedName) {
        throw new Error("Ostoslistan nimi ei voi olla tyhjä.");
    }
    if(!id || id < 1){throw new Error("Virheellinen ostoslistan tunniste")}
    const result = await db.runAsync("UPDATE shopping_list SET name = ? WHERE id = ?;", [newTrimmedName, id]);
    if(result.changes === 0){throw new Error("Poistettavaa ostoslistaa ei löytynyt.")}
}   

