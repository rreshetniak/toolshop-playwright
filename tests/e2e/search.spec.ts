import { test, expect } from '../../src/fixtures';

const isSortedAsc = <T>(values: T[], compare: (a: T, b: T) => number): boolean =>
  values.every((value, i) => i === 0 || compare(values[i - 1] as T, value) <= 0);

const byName = (a: string, b: string): number => a.localeCompare(b, 'en', { sensitivity: 'base' });
const byNumber = (a: number, b: number): number => a - b;

test.describe('Product search, sorting and filtering', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test('search shows only matching products', { tag: '@smoke' }, async ({ homePage }) => {
    await homePage.search('pliers');

    await expect(homePage.searchCaption).toContainText('pliers');
    await expect
      .poll(async () => {
        const names = await homePage.getProductNames();
        return names.length > 0 && names.every((name) => /pliers/i.test(name));
      })
      .toBe(true);
  });

  test('search without matches shows a no-results message', async ({ homePage }) => {
    await homePage.search('no-such-product-xyz');

    await expect(homePage.noResults).toBeVisible();
    await expect(homePage.productNames).toHaveCount(0);
  });

  test('sorts products by name A to Z', async ({ homePage }) => {
    await homePage.sortBy('name,asc');

    await expect.poll(async () => isSortedAsc(await homePage.getProductNames(), byName)).toBe(true);
  });

  test('sorts products by name Z to A', async ({ homePage }) => {
    await homePage.sortBy('name,desc');

    await expect
      .poll(async () => isSortedAsc((await homePage.getProductNames()).reverse(), byName))
      .toBe(true);
  });

  test('sorts products by price low to high', async ({ homePage }) => {
    await homePage.sortBy('price,asc');

    await expect
      .poll(async () => isSortedAsc(await homePage.getProductPrices(), byNumber))
      .toBe(true);
  });

  test('sorts products by price high to low', async ({ homePage }) => {
    await homePage.sortBy('price,desc');

    await expect
      .poll(async () => isSortedAsc((await homePage.getProductPrices()).reverse(), byNumber))
      .toBe(true);
  });

  test('category filter shows only products of that category', async ({ homePage }) => {
    await homePage.filterByCategory('Hammer');

    await expect
      .poll(async () => {
        const names = await homePage.getProductNames();
        return names.length > 0 && names.every((name) => /hammer/i.test(name));
      })
      .toBe(true);
  });
});
