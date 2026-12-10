import { expect, test } from '@playwright/test'

test('HU-1 el hincha ve cada partido del torneo en una tarjeta', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('article')).toHaveCount(12)
  await expect(page.getByRole('article', { name: 'Camba Cuá FC vs Deportivo Mandiyú' })).toContainText('Por jugar')
})

test('HU-2 el hincha ve quién ganó cada partido', async ({ page }) => {
  await page.goto('/')

  const tarjeta = page.getByRole('article', { name: 'Camba Cuá FC 2 - River Plate 1' })
  await expect(tarjeta).toContainText('Ganó Camba Cuá FC')
  await expect(tarjeta.locator('strong')).toHaveText('Camba Cuá FC')
})
