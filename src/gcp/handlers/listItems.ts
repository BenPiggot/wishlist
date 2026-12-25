import { FirestoreItemRepository } from "../adapters/firestoreItemRepository";
import { listItems } from "../../core/items";
import { z } from "zod";
import type { Request, Response } from "@google-cloud/functions-framework";

const repo = new FirestoreItemRepository();

export const handler = async (req: Request, res: Response): Promise<void> => {
    try {
        const items = await listItems(repo);
        res.status(200).json(items);
        return;
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error });
            return;
        }
        console.error("Error handling listItems:", error);
        res.status(500).json({ error: (error as Error).message });
        return;
    }
};