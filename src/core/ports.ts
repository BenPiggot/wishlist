import type { Item } from './schema';
import type { ItemFoundEvent } from './schema';

export interface ItemRepository {
    save(item:Item): Promise<void>;
    getById(id:string): Promise<Item | undefined>;
    list(): Promise<Item[]>;
}

export interface EventPublisher {
    publishItemFound(event: ItemFoundEvent): Promise<void>;
}
