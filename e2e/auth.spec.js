import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  const testEmail = `user-${Date.now()}@example.test`;
  const testPassword = 'Password123!';

  test('registers a new user and accesses dashboard', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="name"]', 'Test Candidate');
    await page.fill('input[name="email"]', testEmail);
    await page.fill('input[name="password"]', testPassword);
    await page.click('button[type="submit"]');

    // Should redirect to dashboard or onboarding
    await expect(page).toHaveURL(/\/(dashboard)?$/);
    await expect(page.locator('text=Test Candidate')).toBeVisible();
  });

  test('logs in with registered credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', testEmail);
    await page.fill('input[name="password"]', testPassword);
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL(/\/(dashboard)?$/);
  });
});
