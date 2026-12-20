import { test as origin, expect } from '@playwright/test'; 
import { HomePage } from '../pages/home.page';

type Fixtures = {
  homePage: HomePage;
};

export const test = origin.extend<Fixtures>({
  homePage: async({page}, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  }
})

export { expect };