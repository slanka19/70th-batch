import { test } from '@playwright/test';
import { General } from '../lib/General';

test.describe('Test Suite', () => {

  test('TC001 - Login & Logout', async ({ page }, testInfo) => {
    const obj = new General(page);

    await test.step('Open Application', async () => {
      await obj.openApplication();
    });

    await test.step('Login', async () => {
      await obj.login();
    });

    await test.step('Logout', async () => {
      await obj.logout();
    });
  });

  test('TC002 - Add Employee', async ({ page }, testInfo) => {
    const obj = new General(page);

    await test.step('Open Application', async () => {
      await obj.openApplication();
    });

    await test.step('Login', async () => {
      await obj.login();
    });

    await test.step('Add Employee', async () => {
      await obj.AddNewEmp();
    });

    await test.step('Logout', async () => {
      await obj.logout();
    });
  });

});
