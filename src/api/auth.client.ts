import type { APIRequestContext, APIResponse } from '@playwright/test';
import { LoginResponseSchema } from './schemas';

export class AuthClient {
  constructor(private readonly request: APIRequestContext) {}

  login(email: string, password: string): Promise<APIResponse> {
    return this.request.post('/users/login', { data: { email, password } });
  }

  async getToken(email: string, password: string): Promise<string> {
    const response = await this.login(email, password);
    if (!response.ok()) {
      throw new Error(`Login failed with status ${response.status()}`);
    }
    return LoginResponseSchema.parse(await response.json()).access_token;
  }

  me(token: string): Promise<APIResponse> {
    return this.request.get('/users/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
