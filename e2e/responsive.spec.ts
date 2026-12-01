import { expect, test } from '@playwright/test'
import { openPage } from './helpers'
import { routes, viewports } from './routes'

for (const viewport of viewports) {
  test.describe(`viewport ${viewport.name}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } })

    for (const route of routes) {
      test(`${route} has no horizontal page overflow`, async ({ page }) => {
        await openPage(page, route)
        const overflow = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
          // Elements that stick out past the right edge, for diagnostics.
          offenders: Array.from(document.querySelectorAll<HTMLElement>('body *'))
            .filter((el) => {
              const r = el.getBoundingClientRect()
              if (r.width === 0 || r.right <= document.documentElement.clientWidth + 1) return false
              // Intentional horizontal scrollers (Kanban board, tables) clip their own overflow.
              for (let p = el.parentElement; p; p = p.parentElement) {
                const o = getComputedStyle(p).overflowX
                if (o === 'auto' || o === 'scroll' || o === 'hidden') return false
              }
              return true
            })
            .slice(0, 5)
            .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
        }))
        expect(overflow.scroll, `offending elements: ${overflow.offenders.join(' | ')}`).toBeLessThanOrEqual(overflow.client)
      })
    }
  })
}
