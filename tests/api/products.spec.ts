import { test, expect } from '../../src/fixtures';
import { ProductListSchema, ProductSchema } from '../../src/api/schemas';

test.describe('Products API', () => {
  test('returns a paginated list of products', { tag: '@smoke' }, async ({ productsApi }) => {
    const response = await productsApi.list();

    expect(response.status()).toBe(200);
    const body = ProductListSchema.parse(await response.json());
    expect(body.current_page).toBe(1);
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('search returns only matching products', async ({ productsApi }) => {
    const response = await productsApi.search('pliers');

    expect(response.status()).toBe(200);
    const { data } = ProductListSchema.parse(await response.json());
    expect(data.length).toBeGreaterThan(0);
    for (const product of data) {
      expect(product.name.toLowerCase()).toContain('pliers');
    }
  });

  test('returns a single product by id', async ({ productsApi }) => {
    const expected = await productsApi.firstProduct();

    const response = await productsApi.getById(expected.id);

    expect(response.status()).toBe(200);
    const product = ProductSchema.parse(await response.json());
    expect(product).toEqual(expected);
  });

  test('returns 404 for an unknown product', async ({ productsApi }) => {
    const response = await productsApi.getById('no-such-product');

    expect(response.status()).toBe(404);
  });
});
