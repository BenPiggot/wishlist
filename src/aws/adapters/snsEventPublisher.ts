import { SNS } from "@aws-sdk/client-sns";
import { EventPublisher } from "../../core/ports";
import { ItemFoundEvent } from "../../core/schema";

export class SnsEventPublisher implements EventPublisher {
    private sns: SNS;
    private topicArn: string;

    constructor(topicArn: string) {
        this.sns = new SNS();
        this.topicArn = topicArn;
    }

    publishItemFound = async (event: ItemFoundEvent) => {
        await this.sns.publish({
            TopicArn: this.topicArn,
            Message: JSON.stringify(event)
        })
        .catch((error) => {
            console.error("Failed to publish event to SNS:", error);
            throw error;
        });
    }
}