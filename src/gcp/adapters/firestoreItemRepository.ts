import { ItemRepository } from "../../core/ports";
import { Item } from "../../core/schema";
import { z } from "zod";
import { Firestore } from "@google-cloud/firestore";

export class FirestoreItemRepository implements ItemRepository {
    private firestore: FirebaseFirestore.Firestore;

    constructor(firestore: FirebaseFirestore.Firestore) {
        this.firestore = firestore;
    }

    save = async (item: Item): Promise<void> => {
        const docRef = this.firestore.collection("items").doc(item.id);
        await docRef.set(item);
    }

    getById = async (id: string): Promise<Item | undefined> => {
        const docRef = this.firestore.collection("items").doc(id);
        const doc = await docRef.get();
        if (!doc.exists) {
            return undefined;
        }
        return doc.data() as Item;
    }

    list = async (): Promise<Item[]> => {
        const collectionRef = this.firestore.collection("items");
        const snapshot = await collectionRef.get();
        const items: Item[] = [];
        snapshot.forEach(doc => {
            items.push(doc.data() as Item);
        });
        return items;
    }
}
