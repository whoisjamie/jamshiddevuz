import { expect, test } from '@playwright/test'

test('locale navigation keeps the current page in the selected language', async ({ page }) => {
    await page.goto('/en/projects')
    await expect(page.getByRole('heading', { name: 'Selected Works' })).toBeVisible()

    await page.getByRole('button', { name: 'uz' }).click()
    await expect(page).toHaveURL(/\/uz\/projects/)
})

test('public projects render from the API', async ({ page }) => {
    await page.goto('/en/projects')

    await expect(page.getByRole('heading', { name: 'E2E Portfolio Project' })).toBeVisible()
    await expect(page.getByText('Next.js')).toBeVisible()
    await expect(page.getByText('The project grid can be tested without a production backend.')).toBeVisible()
})

test('contact form submits successfully', async ({ page }) => {
    await page.route('**/api/contact', route => route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
    }))

    await page.goto('/en/contact')
    await page.getByLabel('Name').fill('E2E User')
    await page.getByLabel('Email').fill('e2e@example.com')
    await page.getByLabel('Message').fill('This is an end to end contact form message.')
    await page.getByRole('button', { name: /Send Message/i }).click()

    await expect(page.getByText('Message Sent!')).toBeVisible()
})
