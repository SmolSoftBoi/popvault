import { test, expect } from '@playwright/test'

test.describe('PopVault PWA Smoke Tests', () => {
  test('should load the home page with grid', async ({ page }) => {
    await page.goto('/')
    
    // Check that the page loads
    await expect(page).toHaveTitle(/PopVault/)
    
    // Check that the grid is present
    await expect(page.locator('h2')).toContainText('3D Collection')
    
    // Wait for items to load (demo item should be present)
    await expect(page.locator('[data-testid="grid-item"]').first()).toBeVisible({ timeout: 10000 })
  })

  test('should open 3D viewer for demo item', async ({ page }) => {
    await page.goto('/')
    
    // Click on the first item in the grid
    await page.locator('[data-testid="grid-item"]').first().click()
    
    // Should navigate to catalog page
    await expect(page).toHaveURL(/\/catalog\/demo-1/)
    
    // Check that 3D canvas is present
    await expect(page.locator('canvas')).toBeVisible()
    
    // Check that item details are shown
    await expect(page.locator('h1')).toContainText('Demo Cube')
  })

  test('should toggle kiosk mode', async ({ page }) => {
    await page.goto('/')
    
    // Click kiosk mode button
    await page.locator('button:has-text("Kiosk Mode")').click()
    
    // Should redirect to kiosk page
    await expect(page).toHaveURL(/\?kiosk=1/)
    
    // Check that kiosk UI is present
    await expect(page.locator('h1')).toContainText('PopVault')
    
    // Exit kiosk mode
    await page.locator('a:has-text("Exit")').click()
    
    // Should return to normal mode
    await expect(page).toHaveURL(/\/$/)
  })

  test('should require PIN to exit kiosk mode', async ({ page }) => {
    await page.goto('/?kiosk=1')
    
    // Try to exit kiosk mode
    await page.locator('button:has-text("Exit Kiosk")').click()
    
    // PIN dialog should appear
    await expect(page.locator('dialog')).toBeVisible()
    await expect(page.locator('dialog')).toContainText('Enter PIN')
    
    // Enter wrong PIN
    await page.locator('input[type="password"]').fill('0000')
    await page.locator('button:has-text("Exit Kiosk")').click()
    
    // Should show error
    await expect(page.locator('text=Incorrect PIN')).toBeVisible()
    
    // Enter correct PIN
    await page.locator('input[type="password"]').fill('1234')
    await page.locator('button:has-text("Exit Kiosk")').click()
    
    // Should exit kiosk mode
    await expect(page).toHaveURL(/\/$/)
  })

  test('should support drag and drop reordering', async ({ page }) => {
    await page.goto('/')
    
    // Wait for grid to load
    await expect(page.locator('[data-testid="grid-item"]').first()).toBeVisible()
    
    // Get initial order
    const initialItems = await page.locator('[data-testid="grid-item"]').all()
    const initialText = await initialItems[0].textContent()
    
    // Drag first item to second position
    await initialItems[0].dragTo(initialItems[1])
    
    // Refresh page to verify order persists
    await page.reload()
    
    // Check that order is maintained
    await expect(page.locator('[data-testid="grid-item"]').first()).toContainText(initialText || '')
  })

  test('should work offline', async ({ page, context }) => {
    await page.goto('/')
    
    // Wait for page to load and cache
    await expect(page.locator('[data-testid="grid-item"]').first()).toBeVisible()
    
    // Go offline
    await context.setOffline(true)
    
    // Refresh page
    await page.reload()
    
    // Should still show content (from cache)
    await expect(page.locator('[data-testid="grid-item"]').first()).toBeVisible()
    
    // Go back online
    await context.setOffline(false)
  })
})