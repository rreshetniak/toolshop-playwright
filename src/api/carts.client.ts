import type { APIRequestContext, APIResponse } from '@playwright/test';

export class CartsClient {
  constructor(private readonly request: APIRequestContext) {}

  create(): Promise<APIResponse> {
    return this.request.post('/carts');
  }

  addItem(cartId: string, productId: string, quantity: number): Promise<APIResponse> {
    return this.request.post(`/carts/${cartId}`, {
      data: { product_id: productId, quantity },
    });
  }

  get(cartId: string): Promise<APIResponse> {
    return this.request.get(`/carts/${cartId}`);
  }

  delete(cartId: string): Promise<APIResponse> {
    return this.request.delete(`/carts/${cartId}`);
  }
}
