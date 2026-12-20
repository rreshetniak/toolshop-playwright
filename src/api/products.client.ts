import type { APIRequestContext, APIResponse } from '@playwright/test';
import { ProductListSchema, type Product } from './schemas';

export class ProductsClient {
  constructor(private readonly request: APIRequestContext) {}

  list(page = 1): Promise<APIResponse> {
    return this.request.get('/products', { params: { page } });
  }

  search(query: string): Promise<APIResponse> {
    return this.request.get('/products/search', { params: { q: query } });
  }

  getById(id: string): Promise<APIResponse> {
    return this.request.get(`/products/${id}`);
  }

  async firstProduct(): Promise<Product> {
    const response = await this.list();
    if (!response.ok()) {
      throw new Error(`Product list failed with status ${response.status()}`);
    }
    const [first] = ProductListSchema.parse(await response.json()).data;
    if (!first) {
      throw new Error('Product list is empty');
    }
    return first;
  }
}
