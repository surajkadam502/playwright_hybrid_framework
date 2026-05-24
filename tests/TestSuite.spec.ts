import{test} from '@playwright/test';
import { General } from '../lib/General';

test.describe("Test Suite", () => {
  test('TC001_Login_logout', async ({ page }) => {
    const obj = new General(page);
    await obj.OpenApplication();
    await obj.login();
    await obj.Logout();
  });

  test('TC002 : Add New Employee', async ({ page }) => {
    const obj = new General(page);
    await obj.OpenApplication();
    await obj.login();
    await obj.AddNewEmployee();
    await obj.Logout();
  });
});