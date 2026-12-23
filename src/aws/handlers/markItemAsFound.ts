import { DynamoItemRepository } from "../adapters/dynamoItemRepository";
import { SnsEventPublisher } from "../adapters/snsEventPublisher";
import { markItemAsFound } from "../../core/items";
import { ItemFoundEvent } from "../../core/schema";
import { z } from "zod";


const repo = new DynamoItemRepository(process.env.TABLE_NAME!);
const publisher = new SnsEventPublisher(process.env.SNS_TOPIC_ARN!);

export const handler = async (event: any) => {
    try {
        const _id = event.pathParameters?.id;
        const payload = JSON.parse(event.body);
        const parsedPayload = z.object({ foundPrice: z.number().positive() }).parse(payload);
        const { foundPrice } = parsedPayload;

        if (!foundPrice) {
            throw new Error("Missing required field: foundPrice");
        }
        await markItemAsFound(_id, foundPrice, repo, publisher);
        return {
            statusCode: 200,
            body: JSON.stringify({ message: "Item marked as found" })
        };
    } catch (error) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: (error as Error).message })
        };
    }
};