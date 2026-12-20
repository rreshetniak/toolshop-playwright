import { z } from 'zod';

// Contracts of the Toolshop API responses.
// Only the fields the tests rely on are described; extra fields are ignored.

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
});

export const ProductListSchema = z.object({
  current_page: z.number(),
  data: z.array(ProductSchema),
  total: z.number(),
});

export const LoginResponseSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  email: z.email(),
  first_name: z.string(),
  last_name: z.string(),
});

export const CartIdSchema = z.object({
  id: z.string(),
});

export const CartSchema = z.object({
  id: z.string(),
  cart_items: z.array(
    z.object({
      product_id: z.string(),
      quantity: z.number(),
    }),
  ),
});

export type Product = z.infer<typeof ProductSchema>;
