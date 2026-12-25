import  { cloudEvent, type CloudEvent } from "@google-cloud/functions-framework";
import { ItemFoundEvent } from "../../core/schema";
import { onItemFound } from "../../core/items";

interface PubSubMessage {
    message: {  
        data: string;
    };
}

export default cloudEvent("handler", async (event: CloudEvent<PubSubMessage>): Promise<void> => {
    const encodedData = event.data?.message?.data;
    try {
        if (!encodedData) {
            console.error("Missing encoded data in Pub/Sub message");
            return;
        }
        const message = JSON.parse(Buffer.from(encodedData, "base64").toString());
        const parsed = ItemFoundEvent.safeParse(message);

        if (!parsed.success) {
            console.error("Invalid item found event:", parsed.error);
            return;
        }
        await onItemFound(parsed.data);
    } catch (error) {
        console.error("Error processing Pub/Sub message:", error);
    }
});