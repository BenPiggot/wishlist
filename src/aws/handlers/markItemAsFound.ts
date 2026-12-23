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

        if (!_id) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Missing required path parameter: id" })
            };
        }

        const payload = JSON.parse(event.body);
        const parsedPayload = z.object({ foundPrice: z.number().positive() }).parse(payload);
        const { foundPrice } = parsedPayload;

        const result = await markItemAsFound(_id, foundPrice, repo, publisher);
        switch (result.kind) {
            case "not_found":
                return {
                    statusCode: 404,
                    body: JSON.stringify({ message: "Item not found" })
                };
            case "over_budget":
                return {
                    statusCode: 422 ,
                    body: JSON.stringify({ message: `Item is over budget. Max price: ${result.maxPrice}` })
                };
            case "found":
                return {
                    statusCode: 200,
                    body: JSON.stringify({ message: "Item marked as found", item: result.item })
                };
        }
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