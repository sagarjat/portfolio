import { test, expect } from '@playwright/test'

test.use({ launchOptions: { channel: 'chrome' }, reducedMotion: 'reduce' })
test('project journey and responsive layout', async ({ page }, info) => {
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('http://127.0.0.1:5175/')
  await page.waitForSelector('h1')
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1440, 1280, 1024, 768, 741, 600, 390, 320]) {
    await page.setViewportSize({width, height: 900})
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.locator('h1').evaluate(el => Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)))).toBe(2)
    if ([1440, 390, 768].includes(width)) await page.screenshot({ path: info.outputPath(width + '.png') })
  }
  await page.setViewportSize({width:1280, height:800})
  await page.screenshot({path: info.outputPath('desktop.png'), fullPage: true})
  await page.setViewportSize({width:390, height:844})
  await page.getByLabel('Open menu').click()
  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page).toHaveURL(/#work$/)
  for (const item of await page.locator('details').all()) {
    await item.locator('summary').click()
    await expect(item.locator('.story')).toBeVisible()
    await item.locator('summary').click()
  }
  await page.getByRole('button', {name: 'Discuss CI/CD automation'}).click()
  await expect(page.getByRole('combobox')).toHaveValue('CI/CD automation')
  await page.getByRole('textbox').fill('API & deployment')
  await expect(page.getByRole('button', {name:'Open email draft'})).toBeVisible()
  await expect(page.locator('a[href^=mail]')).toHaveCount(0)
  await page.screenshot({path: info.outputPath('inquiry.png')})
  await page.keyboard.press('Escape')
  await expect(page.locator('dialog')).not.toBeVisible()
  await page.getByRole('button', {name: 'Start a project'}).first().click()
  await expect(page.getByRole('combobox')).toHaveValue('General consultation')
  await page.getByLabel('Close', {exact: true}).click()
  await page.getByRole('link', { name: 'Let’s talk' }).click()
  await expect(page).toHaveURL(/#contact$/)
  expect(errors).toEqual([])
})
