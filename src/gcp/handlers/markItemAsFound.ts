import { FirestoreItemRepository } from "../adapters/firestoreItemRepository";
import { PubSubEventPublisher } from "../adapters/pubSubEventPublisher";
import { markItemAsFound } from "../../core/items";
import { z } from "zod";
import type { Request, Response } from "@google-cloud/functions-framework"


const repo = new FirestoreItemRepository();
const publisher = new PubSubEventPublisher(process.env.PUBSUB_TOPIC!);

export const handler = async (req: Request, res: Response) => {
    try {
        const _id = req.path.match(/^\/items\/([^/]+)\/mark-found$/)?.[1]

        if (!_id) {
            res.status(400).json({ error: "Missing required path parameter: id" });
            return;
        }

        const payload = req.body;
        const parsedPayload = z.object({ foundPrice: z.number().positive() }).parse(payload);
        const { foundPrice } = parsedPayload;

        const result = await markItemAsFound(_id, foundPrice, repo, publisher);
        switch (result.kind) {
            case "not_found":
                res.status(404).json({ message: "Item not found" });
                return;
            case "over_budget":
                res.status(422).json({ message: `Item is over budget. Max price: ${result.maxPrice}` });
                return;
            case "found":
                res.status(200).json({ message: "Item marked as found", item: result.item });
                return;
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error });
            return;
        }
        console.error("Error handling markItemAsFound:", error);
        res.status(500).json({ error: (error as Error).message });
        return;
    }
};