import { DynamoItemRepository } from "../adapters/dynamoItemRepository";
import { listItems } from "../../core/items";

const repo = new DynamoItemRepository(process.env.TABLE_NAME!);

export const handler = async (event: any) => {
    try {
        const items = await listItems(repo);
        return {
            statusCode: 200,
            body: JSON.stringify(items)
        };
    } catch (error) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: (error as Error).message })
        };
    }
};