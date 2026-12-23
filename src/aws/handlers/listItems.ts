import { DynamoItemRepository } from "../adapters/dynamoItemRepository";
import { listItems } from "../../core/items";
import { z } from "zod";

const repo = new DynamoItemRepository(process.env.TABLE_NAME!);

export const handler = async (event: any) => {
    try {
        const items = await listItems(repo);
        return {
            statusCode: 200,
            body: JSON.stringify(items)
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