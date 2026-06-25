import { test, expect } from '@playwright/test';

test('complete user flow and take screenshots', async ({ page }) => {
  // 1. Go to login page
  await page.goto('/login');
  await page.screenshot({ path: 'login-page.png' });

  // 2. Login
  await page.fill('input[placeholder="Enter your name"]', 'Jules');
  await page.click('button:has-text("Start Getting Things Done")');

  // 3. Verify redirected to dashboard
  await expect(page).toHaveURL('/');
  await expect(page.locator('h1')).toContainText('SocialFlow');
  await page.screenshot({ path: 'dashboard-empty.png' });

  // 4. Add a todo
  await page.fill('input[placeholder="What\'s your focus today?"]', 'Test my new app');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Test my new app', { exact: true })).toBeVisible();

  // 5. Send a chat message
  await page.fill('input[placeholder="Type a secure message..."]', 'Hello encrypted world!');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Hello encrypted world!', { exact: true })).toBeVisible();

  // 6. Assign a todo to friend
  await page.fill('input[placeholder="What should they do?"]', 'Review the code');
  await page.click('button:has-text("Assign Task")');

  // Verify it appears in the todo list
  await expect(page.locator('section').filter({ hasText: 'My Tasks' }).getByText('Review the code', { exact: true })).toBeVisible();

  // 7. Verify assignment message in chat
  await expect(page.locator('text=I\'ve assigned a new task to Jordan: "Review the code"')).toBeVisible();

  await page.screenshot({ path: 'dashboard-with-data.png', fullPage: true });
});
