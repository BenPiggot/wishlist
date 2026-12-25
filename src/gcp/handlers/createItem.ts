import { FirestoreItemRepository } from "../adapters/firestoreItemRepository";
import { createItem } from "../../core/items";
import { Item } from "../../core/schema";
import { z } from "zod";
import type { Request, Response } from "@google-cloud/functions-framework";

// aws/handlers/createItem.ts
const repo = new FirestoreItemRepository();  // contains Firestore SDK calls

export const handler = async (req: Request, res: Response): Promise<void> => {
    try {
        const payload = req.body;
        const parsedPayload = Item.pick({ price: true, name: true }).parse(payload);
        const { name, price } = parsedPayload;

        const result = await createItem(name, price, repo);

        res.status(200).json(result);
        return;
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error });
            return;
        }
        console.error("Error handling createItem:", error);
        res.status(500).json({ error: (error as Error).message });
        return;
    }
};