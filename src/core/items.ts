import type {  EventPublisher, ItemRepository } from './ports';
import { Item, ItemFoundEvent } from './schema';
import crypto from 'crypto';


export async function createItem(name: string, price: number, repo: ItemRepository): Promise<Item> {
    const id = Date.now().toString();
    const item = { id, name, price };
    await repo.save(item);
    return item;

}

export async function markItemAsFound(id: string, price: number, repo: ItemRepository, 
    publisher: EventPublisher
): Promise<void> {
    const item = await repo.getById(id);
    if (!item) {
        throw new Error(`Item with id ${id} not found`);
    }
    const eventId = crypto.randomUUID();
    const updatedItem = { ...item, found: true };
    const event: ItemFoundEvent = {
        type: "item_found",
        eventId,
        itemId: id,
        title: updatedItem.name,
        price: updatedItem.price,
        foundAt: new Date().toISOString(),
    };
    await publisher.publishItemFound(event);
    await repo.save(updatedItem);
}

export async function listItems(repo: ItemRepository): Promise<Item[]> {
    return await repo.list();
}


export async function handleItemFound(event: ItemFoundEvent, publisher: EventPublisher): Promise<void> {
    const parsedEvent = ItemFoundEvent.safeParse(event);
    if (!parsedEvent.success) {
        throw new Error(`Invalid item found event: ${JSON.stringify(parsedEvent.error)}`);
    }
    await publisher.publishItemFound(parsedEvent.data);
}