import { test, expect } from '@playwright/test';

test.describe('Kanban board', () => {
  test('loads and shows board with 5 columns and dummy cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Kanban Board' })).toBeVisible();
    const columns = page.locator('app-column');
    await expect(columns).toHaveCount(5);
    await expect(page.getByText('To Do')).toBeVisible();
    await expect(page.getByText('In Progress')).toBeVisible();
    await expect(page.getByText('Setup project')).toBeVisible();
    await expect(page.getByText('Implement drag and drop')).toBeVisible();
  });

  test('renames a column', async ({ page }) => {
    await page.goto('/');
    const firstColumn = page.locator('app-column').first();
    await firstColumn.getByRole('button', { name: /Rename column/ }).click();
    const input = firstColumn.locator('.column-title-edit');
    await input.fill('Backlog');
    await input.blur();
    await expect(firstColumn.getByRole('heading', { name: 'Backlog' })).toBeVisible();
  });

  test('adds a card to a column', async ({ page }) => {
    await page.goto('/');
    const firstColumn = page.locator('app-column').first();
    await firstColumn.getByRole('button', { name: /Add card to/ }).first().click();
    await firstColumn.locator('.add-card-input').fill('E2E Card');
    await firstColumn.locator('.add-card-textarea').fill('Added by test');
    await firstColumn.getByRole('button', { name: 'Add' }).click();
    await expect(firstColumn.getByText('E2E Card')).toBeVisible();
    await expect(firstColumn.getByText('Added by test')).toBeVisible();
  });

  test('deletes a card', async ({ page }) => {
    await page.goto('/');
    const card = page.getByText('Design board UI').locator('..');
    await expect(card).toBeVisible();
    await card.getByRole('button', { name: /Delete card Design board UI/ }).click();
    await expect(page.getByText('Design board UI')).not.toBeVisible();
  });

  test('drags a card to another column', async ({ page }) => {
    await page.goto('/');
    const toDoColumn = page.locator('app-column').filter({ hasText: 'To Do' }).first();
    const inProgressColumn = page.locator('app-column').filter({ hasText: 'In Progress' }).first();
    const card = toDoColumn.locator('.card').filter({ hasText: 'Setup project' }).first();
    const dropZone = inProgressColumn.locator('.column-cards');
    await expect(card).toBeVisible();
    const cardBox = await card.boundingBox();
    const dropBox = await dropZone.boundingBox();
    expect(cardBox).toBeTruthy();
    expect(dropBox).toBeTruthy();
    await page.mouse.move(cardBox!.x + cardBox!.width / 2, cardBox!.y + cardBox!.height / 2);
    await page.mouse.down();
    await page.mouse.move(dropBox!.x + dropBox!.width / 2, dropBox!.y + dropBox!.height / 2, { steps: 10 });
    await page.mouse.up();
    await expect(inProgressColumn.getByText('Setup project')).toBeVisible({ timeout: 3000 });
    await expect(toDoColumn.getByText('Setup project')).not.toBeVisible();
  });
});
