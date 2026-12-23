import type {  EventPublisher, ItemRepository } from './ports';
import { Item, ItemFoundEvent, ItemStatus } from './schema';
import { randomUUID } from 'node:crypto';

type MarkFoundResult =
  | { kind: "not_found" }
  | { kind: "over_budget"; maxPrice: number }
  | { kind: "found"; item: Item };

export async function createItem(name: string, price: number, repo: ItemRepository): Promise<Item> {
    const id = randomUUID();
    const item = { id, name, price, status: ItemStatus.Wanted };
    await repo.save(item);
    return item;

}

export async function markItemAsFound(id: string, foundPrice: number, repo: ItemRepository,
    publisher: EventPublisher
): Promise<MarkFoundResult> {
    const item = await repo.getById(id);
    if (!item) {
        return { kind: "not_found" };
    }
    if (foundPrice > item.price) {
        return { kind: "over_budget", maxPrice: item.price };
    }
    const eventId = randomUUID();
    const updatedItem = { ...item, foundPrice: foundPrice, status: ItemStatus.Found };
    await repo.save(updatedItem);
    const event: ItemFoundEvent = {
        type: "item_found",
        eventId,
        itemId: id,
        title: updatedItem.name,
        foundPrice: foundPrice,
        foundAt: new Date().toISOString(),
    };
    await publisher.publishItemFound(event);
    return { kind: "found", item: updatedItem };
}

export async function listItems(repo: ItemRepository): Promise<Item[]> {
    return await repo.list();
}


export async function onItemFound(event: ItemFoundEvent): Promise<void> {
    console.log(`Item found: ${event.title} for price ${event.foundPrice}`);
}