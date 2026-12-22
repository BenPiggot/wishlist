import { z } from "zod";

export const Item = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  found: z.boolean().optional(),
});
export type Item = z.infer<typeof Item>;

export const ItemFoundEvent = z.object({
  type: z.literal("item_found"),
  eventId: z.string(),
  itemId: z.string(),
  title: z.string(),
  price: z.number(),
  foundAt: z.string(), // ISO timestamp
});
export type ItemFoundEvent = z.infer<typeof ItemFoundEvent>;