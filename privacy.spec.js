import { test, expect } from '@playwright/test'

test.use({ launchOptions: { channel: 'chrome' }, reducedMotion: 'reduce' })
test('deployed assets and contact privacy', async ({ page }) => {
  const failures = []
  const requests = []
  page.on('pageerror', e => failures.push(e.message))
  page.on('response', r => { if (!r.ok()) failures.push(r.url()) })
  page.on('request', req => requests.push(req.url()))
  const url = 'http://127.0.0.1:4187/portfolio/'
  await page.goto(url, {waitUntil:'networkidle'})
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', /connect-src 'none'/)
  await expect(page.locator('script[integrity],link[integrity]')).toHaveCount(2)
  expect(await page.evaluate(() => [...document.images].every(i => i.naturalWidth > 0))).toBe(true)
  expect(requests.every(request => request.startsWith(url))).toBe(true)
  requests.length = 0
  await page.getByRole('button', {name:'Start a project'}).first().click()
  const modal = page.getByRole('dialog')
  await modal.getByRole('textbox').fill('Project & context\nSome details')
  const reveal = modal.getByText('Show email address')
  await reveal.evaluate(element => element.click())
  expect(await page.content()).not.toMatch(/mailto:|@gmail\.com/i)
  await reveal.click()
  await expect(modal.locator('.address')).toHaveText(/\+portfolio@(?:gmail)\.com$/)
  await page.keyboard.press('Escape')
  await expect(page.locator('.address')).toHaveCount(0)
  expect(requests).toEqual([])
  expect(failures).toEqual([])
})
