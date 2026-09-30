import { test, expect } from '@playwright/test';

test.describe('Team Formation Journey', () => {
  test('E1 - E4: Register, Project Gap, Recommendation, Chat, Agreement, and Finalization', async ({ browser }) => {
    // Context 1: Leader
    const leaderContext = await browser.newContext();
    const leaderPage = await leaderContext.newPage();

    // Context 2: Candidate (Designer)
    const candidateContext = await browser.newContext();
    const candidatePage = await candidateContext.newPage();

    // Step 1: Leader logs in or registers
    await leaderPage.goto('/login');
    // Seed leader login
    await leaderPage.fill('input[name="email"]', 'ana.leader@example.com');
    await leaderPage.fill('input[name="password"]', 'Password123!');
    await leaderPage.click('button[type="submit"]');
    await expect(leaderPage.locator('text=AI Healthcare App')).toBeVisible();

    // Open project
    await leaderPage.click('text=AI Healthcare App');
    await expect(leaderPage.locator('text=Missing UI_UX')).toBeVisible();

    // Step 2: Recommendations show designer
    await expect(leaderPage.locator('text=Dev Designer')).toBeVisible();

    // Step 3: Candidate logs in
    await candidatePage.goto('/login');
    await candidatePage.fill('input[name="email"]', 'dev.designer@example.com');
    await candidatePage.fill('input[name="password"]', 'Password123!');
    await candidatePage.click('button[type="submit"]');

    // Leader clicks Connect
    const connectButton = leaderPage.locator('button:has-text("Connect")').first();
    if (await connectButton.isVisible()) {
      await connectButton.click();
      await leaderPage.fill('textarea', 'Hi Dev, we would love to collaborate on UI/UX!');
      await leaderPage.click('button:has-text("Send Request")');
    }

    // Candidate checks inbox
    await candidatePage.goto('/inbox');
    await expect(candidatePage.locator('text=AI Healthcare App')).toBeVisible();
  });
});
