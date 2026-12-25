import { EventPublisher } from "../../core/ports";
import { PubSub, Topic } from "@google-cloud/pubsub";
import { ItemFoundEvent } from "../../core/schema";

export class PubSubEventPublisher implements EventPublisher {
    private pubSubClient: PubSub;
    private topic: Topic;

    constructor(topicName: string) {
        this.pubSubClient = new PubSub();
        this.topic = this.pubSubClient.topic(topicName);
    }

    publishItemFound = async (event: ItemFoundEvent): Promise<void> => {
        await this.topic.publishMessage({
            json: event
        });
    }
}