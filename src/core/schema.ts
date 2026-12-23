import { z } from "zod";

export enum ItemStatus {
  Wanted = "wanted",
  Found = "found"
}

export const Item = z.object({
  id: z.string(),
  name: z.string().min(1),
  price: z.number().positive(),
  status: z.enum(ItemStatus),
  foundPrice: z.number().optional()
});
export type Item = z.infer<typeof Item>;

export const ItemFoundEvent = z.object({
  type: z.literal("item_found"),
  eventId: z.string(),
  itemId: z.string(),
  title: z.string(),
  foundPrice: z.number(),
  foundAt: z.string(), // ISO timestamp
});
export type ItemFoundEvent = z.infer<typeof ItemFoundEvent>;