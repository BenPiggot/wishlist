import { ItemRepository } from "../../core/ports";
import { Item } from "../../core/schema";
import { z } from "zod";
import { Firestore } from "@google-cloud/firestore";

export class FirestoreItemRepository implements ItemRepository {
    private items;

    constructor(collectionName = "items") {
        this.items = new Firestore().collection(collectionName)
    }

    save = async (item: Item): Promise<void> => {
        const docRef = this.items.doc(item.id);
        await docRef.set(item);
    }

    getById = async (id: string): Promise<Item | undefined> => {
        const docRef = this.items.doc(id);
        const doc = await docRef.get();
        if (!doc.exists) {
            return undefined;
        }
        return Item.parse(doc.data());
    }

    list = async (): Promise<Item[]> => {
        const collectionRef = this.items;
        const snapshot = await collectionRef.get();
        return snapshot.docs.map(doc => Item.parse(doc.data()));
    }
}
