import type { Locator, Page } from '@playwright/test';
import { HeaderComponent } from './components/header.component';

export class AccountPage {
  readonly header: HeaderComponent;
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.title = page.getByTestId('page-title');
  }

  async open(): Promise<void> {
    await this.page.goto('/account');
  }
}
