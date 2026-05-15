import { expect, test } from '@playwright/test'

async function login(page: import('@playwright/test').Page) {
    await page.goto('/admin/login')
    await page.getByLabel('Username').fill('admin')
    await page.getByLabel('Password').fill('password')
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(page).toHaveURL(/\/admin\/dashboard/)
}

test('admin login reaches the protected dashboard', async ({ page }) => {
    await login(page)
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
    await expect(page.getByText('Recent Audit Activity')).toBeVisible()
})

test('admin project CRUD form supports live slug, status, preview, and save', async ({ page }) => {
    await login(page)
    await page.getByRole('link', { name: /Manage Projects/i }).click()
    await expect(page.getByText('E2E Portfolio Project')).toBeVisible()

    await page.getByRole('link', { name: /Add Project/i }).click()
    await page.getByLabel('Title (EN)').fill('Created E2E Project')
    await expect(page.getByLabel('Slug')).toHaveValue('created-e2e-project')
    await page.getByLabel('Description (EN)').fill('Admin can create localized draft projects.')
    await page.getByLabel('Technologies').fill('Next.js, Go')
    await page.getByLabel('Status').selectOption('published')
    await expect(page.getByText('Created E2E Project')).toBeVisible()
    await page.getByRole('button', { name: /Save Project/i }).click()

    await expect(page).toHaveURL(/\/admin\/projects/)
})

test('admin award CRUD form validates and saves draft content', async ({ page }) => {
    await login(page)
    await page.goto('/admin/awards')
    await expect(page.getByRole('cell', { name: 'E2E Award' }).first()).toBeVisible()

    await page.getByRole('link', { name: /Add Award/i }).click()
    await page.getByLabel('Year').fill('2027')
    await page.getByLabel('Organization').fill('E2E Org')
    await page.getByLabel('Title (EN)').fill('Created E2E Award')
    await page.getByLabel('Description (EN)').fill('Admin can create localized draft awards.')
    await page.getByLabel('Status').selectOption('draft')
    await expect(page.getByText('Created E2E Award')).toBeVisible()
    await page.getByRole('button', { name: /Save Award/i }).click()

    await expect(page).toHaveURL(/\/admin\/awards/)
})
