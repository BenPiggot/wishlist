import { DynamoItemRepository } from "../adapters/dynamoItemRepository";
import { createItem } from "../../core/items";
import { Item } from "../../core/schema";
import { z } from "zod";

// aws/handlers/createItem.ts
const repo = new DynamoItemRepository(process.env.TABLE_NAME!);  // contains DynamoDB SDK calls

export const handler = async (event: any) => {
    try {
        const payload = JSON.parse(event.body);
        const parsedPayload = Item.pick({ price: true, name: true }).parse(payload);
        const { name, price } = parsedPayload;

        const result = await createItem(name, price, repo);

        return {
            statusCode: 200,
            body: JSON.stringify(result)
        };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error })
            };
        }
        console.error("Error handling markItemAsFound:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: (error as Error).message })
        };
    }
};