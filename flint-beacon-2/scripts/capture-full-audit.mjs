/**
 * Full-audit screenshot capture
 * Every page × every persona × new + returning
 *
 * Output:  screenshots/full-audit/{persona}/{returning|new}/{page-name}.png
 *
 * Usage:
 *   1. Dev server on port 3002:  npx next dev --port 3002 --webpack
 *   2. node scripts/capture-full-audit.mjs
 */

import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = 'http://localhost:3002'
const ROOT = join(import.meta.dirname, '..', 'screenshots', 'full-audit')
const VIEWPORT = { width: 1440, height: 900 }

/* ── Page definitions ─────────────────────────────────────────── */

const PAGES = [
  // Static pages
  { name: 'home', path: '/' },
  { name: 'activities', path: '/activities' },
  { name: 'activities-practice', path: '/activities/practice' },
  { name: 'activity-overview', path: '/activities/bact-1/overview' },
  { name: 'activity-settings', path: '/activities/bact-1/settings' },
  { name: 'activity-edit', path: '/activities/bact-1/edit' },
  { name: 'activity-share', path: '/activities/bact-1/share' },
  { name: 'analytics', path: '/analytics' },
  { name: 'analytics-class', path: '/analytics/honors-chemistry-10' },
  { name: 'analytics-student', path: '/analytics/students/stu-1' },
  { name: 'classes', path: '/classes' },
  { name: 'class-detail', path: '/classes/honors-chemistry-10' },
  { name: 'brainstorms', path: '/chats' },
  { name: 'brainstorm-detail', path: '/brainstorms/bs-1' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'gradebook-class', path: '/gradebook/honors-chemistry-10' },
  { name: 'libraries', path: '/libraries' },
  { name: 'library-detail', path: '/libraries/lib-1' },
  { name: 'students-profile', path: '/students/stu-1' },
  { name: 'calendar', path: '/calendar' },
  { name: 'bulletin-board', path: '/bulletin-board' },
  { name: 'curriculum', path: '/curriculum' },
  { name: 'messages', path: '/messages' },
  { name: 'profile', path: '/profile' },
  { name: 'settings', path: '/settings' },
  { name: 'staff', path: '/staff' },
]

const PERSONAS = ['teacher', 'admin', 'student', 'parent']
const USER_TYPES = ['returning', 'new']

/* ── Helpers ──────────────────────────────────────────────────── */

async function setPersona(page, role, userType) {
  const url = page.url()
  if (url === 'about:blank' || !url.startsWith(BASE)) {
    await page.goto(BASE, { waitUntil: 'networkidle' })
  }
  await page.evaluate(
    ({ role, userType }) => {
      localStorage.setItem('flint-role', role)
      localStorage.setItem('flint-user-type', userType)
    },
    { role, userType }
  )
}

async function hidePersonaSwitcher(page) {
  await page.evaluate(() => {
    // The persona switcher is a fixed element at bottom-center with z-50
    const el = document.querySelector('.fixed.bottom-5.left-1\\/2')
    if (el) el.style.display = 'none'
  })
}

async function go(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await hidePersonaSwitcher(page)
  await page.waitForTimeout(200)
}

async function capture(page, dir, name) {
  mkdirSync(dir, { recursive: true })
  const path = join(dir, `${name}.png`)
  await page.screenshot({ path, fullPage: true })
  return path
}

/* ── Main ─────────────────────────────────────────────────────── */

async function main() {
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: VIEWPORT,
    colorScheme: 'light',
  })
  const page = await context.newPage()

  let total = 0
  let errors = 0

  console.log('\n📸 Full Audit: Every page × every persona × new/returning\n')

  for (const persona of PERSONAS) {
    for (const userType of USER_TYPES) {
      const dir = join(ROOT, persona, userType)
      console.log(`\n── ${persona} / ${userType} ──`)

      await setPersona(page, persona, userType)

      for (const pg of PAGES) {
        try {
          await go(page, pg.path)
          const path = await capture(page, dir, pg.name)
          total++
          console.log(`  ✓ ${pg.name}`)
        } catch (err) {
          errors++
          console.log(`  ✗ ${pg.name} — ${err.message.slice(0, 80)}`)
        }
      }
    }
  }

  await browser.close()

  console.log(`\n✅ Done! ${total} screenshots captured (${errors} errors)`)
  console.log(`   ${ROOT}\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
