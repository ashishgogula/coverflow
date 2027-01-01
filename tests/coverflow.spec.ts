import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

const base = process.cwd()
function read(path: string) {
  return readFileSync(`${base}/${path}`, 'utf8')
}

test('registry payload and standalone demo use the same portable source', async ({
  request,
}) => {
  const source = read('registry/coverflow/coverflow.tsx')
  expect(read('components/coverflow.tsx')).toBe(source)
  const response = await request.get('/r/coverflow.json')
  expect(response.ok()).toBeTruthy()
  const item = await response.json()
  expect(item.files[0].content).toBe(source)
  expect(source).not.toContain('@/lib/utils')
  expect(source).toContain('export function useCoverFlow')
  expect(item.dependencies).toEqual(['motion'])
})

async function playground(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/docs')
  // The docs show an example and an interactive playground.
  const region = page
    .getByRole('region', { name: 'Cover Flow', exact: true })
    .last()
  await region.scrollIntoViewIfNeeded()
  await expect(region.locator('h3')).toHaveText('Giyu Tomioka')
  return { region, errors }
}

test('keyboard navigation and classic stepped wheel input work in the docs playground', async ({
  page,
}) => {
  const { region, errors } = await playground(page)
  await region.focus()
  await page.keyboard.press('ArrowRight')
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  await page.keyboard.press('ArrowLeft')
  await expect(region.locator('h3').last()).toHaveText('Giyu Tomioka')
  await page.getByLabel('scrollMode', { exact: true }).selectOption('step')
  await region.scrollIntoViewIfNeeded()
  await region.dispatchEvent('wheel', { deltaX: 160, deltaY: 0, deltaMode: 0 })
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  expect(errors).toEqual([])
})

test('horizontal scrub settles and vertical scrolling does not advance the carousel', async ({
  page,
}) => {
  const { region, errors } = await playground(page)
  await region.dispatchEvent('wheel', { deltaX: 0, deltaY: 180, deltaMode: 0 })
  await expect(region.locator('h3').last()).toHaveText('Giyu Tomioka')
  for (let i = 0; i < 12; i++) {
    await region.dispatchEvent('wheel', { deltaX: 24, deltaY: 0, deltaMode: 0 })
    await page.waitForTimeout(25)
  }
  await expect(region.locator('h3').last()).not.toHaveText('Giyu Tomioka')
  await page.waitForTimeout(220)
  const title = await region.locator('h3').last().textContent()
  await page.getByLabel('enableScroll', { exact: true }).uncheck()
  await region.dispatchEvent('wheel', { deltaX: 200, deltaY: 0, deltaMode: 0 })
  await page.waitForTimeout(220)
  await expect(region.locator('h3').last()).toHaveText(title!)
  expect(errors).toEqual([])
})

test('compact reduced-motion playground fits and keeps keyboard input', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const { region, errors } = await playground(page)
  await page.getByLabel('reduceMotion', { exact: true }).check()
  await region.scrollIntoViewIfNeeded()
  await expect(region).toBeVisible()
  const box = await region.boundingBox()
  expect(box!.width).toBeLessThanOrEqual(320)
  const img = region.locator('img[alt="Giyu Tomioka"]').first()
  const imgBox = await img.boundingBox()
  expect(imgBox!.width).toBeLessThanOrEqual(box!.width + 1)
  await region.focus()
  await page.keyboard.press('ArrowRight')
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  expect(errors).toEqual([])
})

test('a keyboard action interrupts a pending trackpad gesture', async ({
  page,
}) => {
  const { region, errors } = await playground(page)
  await region.dispatchEvent('wheel', { deltaX: 20, deltaY: 0, deltaMode: 0 })
  await region.focus()
  await page.keyboard.press('ArrowRight')
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  await page.waitForTimeout(250)
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  expect(errors).toEqual([])
})

test('direction-aware keyboard input and active-card snapping still work', async ({
  page,
}) => {
  const { region, errors } = await playground(page)
  // Change direction and remount the wheel listener by changing audio mode.
  await region.evaluate((el) => el.setAttribute('dir', 'rtl'))
  await page.getByLabel('enableAudio', { exact: true }).uncheck()
  await region.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(region.locator('h3').last()).toHaveText('Shinobu Kocho')
  await page.keyboard.press('ArrowRight')
  await expect(region.locator('h3').last()).toHaveText('Giyu Tomioka')
  expect(errors).toEqual([])
})
