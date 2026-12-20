import { test, expect } from '../../src/fixtures';
import { CartSchema } from '../../src/api/schemas';

test.describe('Carts API', () => {
  test('a new cart is empty', async ({ cartsApi, cart }) => {
    const response = await cartsApi.get(cart.id);

    expect(response.status()).toBe(200);
    const body = CartSchema.parse(await response.json());
    expect(body.cart_items).toHaveLength(0);
  });

  test(
    'adding a product puts it into the cart',
    { tag: '@smoke' },
    async ({ cartsApi, productsApi, cart }) => {
      const product = await productsApi.firstProduct();

      const addResponse = await cartsApi.addItem(cart.id, product.id, 2);
      expect(addResponse.ok()).toBe(true);

      const body = CartSchema.parse(await (await cartsApi.get(cart.id)).json());
      expect(body.cart_items).toContainEqual(
        expect.objectContaining({ product_id: product.id, quantity: 2 }),
      );
    },
  );
});
