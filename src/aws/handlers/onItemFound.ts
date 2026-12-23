import type { SNSEvent } from "aws-lambda";
import { ItemFoundEvent } from "../../core/schema";
import { onItemFound } from "../../core/items";

export const handler = async (event: SNSEvent): Promise<void> => {
    for (const record of event.Records) {
        try {
            const message = JSON.parse(record.Sns.Message);
            const parsed = ItemFoundEvent.safeParse(message);
            if (!parsed.success) {
                console.error("Invalid item found event:", parsed.error);
                continue;
            }
            await onItemFound(parsed.data);
        } catch (error) {
            console.error("Error processing SNS message:", error);
            continue;
        }
    }
};