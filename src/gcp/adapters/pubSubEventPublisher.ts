import { EventPublisher } from "../../core/ports";
import { PubSub } from "@google-cloud/pubsub";

export class PubSubEventPublisher implements EventPublisher {
    private pubSubClient: PubSub;

    constructor(pubSubClient: PubSub) {
        this.pubSubClient = pubSubClient;
    }

    publishItemFound = async (event: any): Promise<void> => {
        const topicName = "your-topic-name"; // Replace with your Pub/Sub topic name
        const dataBuffer = Buffer.from(JSON.stringify(event));
        await this.pubSubClient.topic(topicName).publish(dataBuffer);
    }
}