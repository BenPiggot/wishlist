import { DynamoDB } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocument } from "@aws-sdk/lib-dynamodb";
import { ItemRepository } from "../../core/ports";
import { Item } from "../../core/schema";
import { z } from "zod";

export class DynamoItemRepository implements ItemRepository {
    private dynamoDb: DynamoDBDocument;
    private tableName: string;

    constructor(tableName: string) {
        this.dynamoDb = DynamoDBDocument.from(new DynamoDB({}));
        this.tableName = tableName;
    }

    save = async(item: Item): Promise<void> => {
        await this.dynamoDb.put({
            TableName: this.tableName,
            Item: item,
        })
        .catch((error: any) => {
            console.error("Failed to save item to DynamoDB:", error);
            throw error;
        });

    }

    getById = async (id:string): Promise<Item | undefined> => {
        const result = await this.dynamoDb.get({
            TableName: this.tableName,
            Key: { id }
        })
        .catch((error: any) => {
            console.error("Failed to get item from DynamoDB:", error);
            throw error;
        });

        return result?.Item ? Item.parse(result.Item) : undefined;
  }

    list = async (): Promise<Item[]> => {
        const result = await this.dynamoDb.scan({
            TableName: this.tableName
        })
        .catch((error: any) => {
            console.error("Failed to list items from DynamoDB:", error);
            throw error;
        });
        return z.array(Item).parse(result?.Items ?? []);
    }
}