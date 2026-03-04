/**
 * Organized screenshot capture
 * Structure: screenshots/{persona}/{returning|new}/{page-name}.png
 *
 * Full-page captures, persona switcher hidden, tab interactions included.
 *
 * Usage:
 *   1. Dev server on port 3002:  npx next dev --port 3002 --webpack
 *   2. node scripts/capture-screenshots.mjs
 */

import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'fs'
import { join } from 'path'

const BASE = 'http://localhost:3002'
const ROOT = join(import.meta.dirname, '..', 'screenshots')
const VIEWPORT = { width: 1440, height: 900 }

/* ── Flow definitions per persona ─────────────────────────────── */
// { name, path, tab? } — `tab` clicks a button after navigation

const teacherReturning = [
  { name: 'home', path: '/' },
  { name: 'activities', path: '/activities' },
  { name: 'activity-new', path: '/activities/new' },
  { name: 'activity-overview', path: '/activities/act-1/overview' },
  { name: 'activity-settings', path: '/activities/act-1/settings' },
  { name: 'activity-edit', path: '/activities/act-1/edit' },
  { name: 'activity-share', path: '/activities/act-1/share' },
  { name: 'activities-practice', path: '/activities/practice' },
  { name: 'analytics', path: '/analytics' },
  { name: 'analytics-class', path: '/analytics/honors-chemistry-10' },
  { name: 'analytics-student', path: '/analytics/students/stu-1' },
  { name: 'classes', path: '/classes' },
  { name: 'class-overview', path: '/classes/honors-chemistry-10' },
  { name: 'class-activities', path: '/classes/honors-chemistry-10', tab: 'Activities' },
  { name: 'class-students', path: '/classes/honors-chemistry-10', tab: 'Students' },
  { name: 'class-gradebook', path: '/classes/honors-chemistry-10', tab: 'Gradebook' },
  { name: 'class-settings', path: '/classes/honors-chemistry-10', tab: 'Settings' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'gradebook-class', path: '/gradebook/honors-chemistry-10' },
  { name: 'brainstorms', path: '/chats' },
  { name: 'brainstorm-detail', path: '/brainstorms/bs-1' },
  { name: 'libraries', path: '/libraries' },
  { name: 'library-detail', path: '/libraries/lib-1' },
  { name: 'curriculum', path: '/curriculum' },
  { name: 'staff', path: '/staff' },
  { name: 'settings-general', path: '/settings' },
  { name: 'settings-notifications', path: '/settings', tab: 'Notifications' },
  { name: 'settings-integrations', path: '/settings', tab: 'Integrations' },
  { name: 'calendar', path: '/calendar' },
  { name: 'messages', path: '/messages' },
  { name: 'profile', path: '/profile' },
  { name: 'student-profile', path: '/students/stu-1' },
]

const teacherNew = [
  { name: 'home', path: '/' },
  { name: 'activities', path: '/activities' },
  { name: 'brainstorms', path: '/chats' },
  { name: 'analytics', path: '/analytics' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'staff', path: '/staff' },
  { name: 'curriculum', path: '/curriculum' },
  { name: 'settings', path: '/settings' },
  { name: 'libraries', path: '/libraries' },
]

const adminReturning = [
  { name: 'home', path: '/' },
  { name: 'analytics', path: '/analytics' },
  { name: 'analytics-class', path: '/analytics/honors-chemistry-10' },
  { name: 'analytics-student', path: '/analytics/students/stu-1' },
  { name: 'classes', path: '/classes' },
  { name: 'class-overview', path: '/classes/honors-chemistry-10' },
  { name: 'class-activities', path: '/classes/honors-chemistry-10', tab: 'Activities' },
  { name: 'class-students', path: '/classes/honors-chemistry-10', tab: 'Students' },
  { name: 'class-gradebook', path: '/classes/honors-chemistry-10', tab: 'Gradebook' },
  { name: 'class-settings', path: '/classes/honors-chemistry-10', tab: 'Settings' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'gradebook-class', path: '/gradebook/honors-chemistry-10' },
  { name: 'libraries', path: '/libraries' },
  { name: 'library-detail', path: '/libraries/lib-1' },
  { name: 'curriculum', path: '/curriculum' },
  { name: 'staff', path: '/staff' },
  { name: 'settings-general', path: '/settings' },
  { name: 'settings-notifications', path: '/settings', tab: 'Notifications' },
  { name: 'settings-integrations', path: '/settings', tab: 'Integrations' },
  { name: 'calendar', path: '/calendar' },
  { name: 'student-profile', path: '/students/stu-1' },
]

const adminNew = [
  { name: 'home', path: '/' },
  { name: 'settings', path: '/settings' },
  { name: 'staff', path: '/staff' },
  { name: 'curriculum', path: '/curriculum' },
  { name: 'analytics', path: '/analytics' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'libraries', path: '/libraries' },
]

const studentReturning = [
  { name: 'home', path: '/' },
  { name: 'activities', path: '/activities' },
  { name: 'activity-overview', path: '/activities/act-1/overview' },
  { name: 'activities-practice', path: '/activities/practice' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'gradebook-class', path: '/gradebook/honors-chemistry-10' },
  { name: 'calendar', path: '/calendar' },
  { name: 'libraries', path: '/libraries' },
  { name: 'library-detail', path: '/libraries/lib-1' },
  { name: 'student-profile', path: '/students/stu-1' },
]

const studentNew = [
  { name: 'home', path: '/' },
  { name: 'activities', path: '/activities' },
  { name: 'gradebook', path: '/gradebook' },
  { name: 'calendar', path: '/calendar' },
  { name: 'libraries', path: '/libraries' },
]

const parentReturning = [
  { name: 'home', path: '/' },
  { name: 'student-paris', path: '/students/stu-1' },
  { name: 'student-eli', path: '/students/eli-1' },
]

const parentNew = [
  { name: 'home', path: '/' },
  { name: 'student-paris', path: '/students/stu-1' },
  { name: 'student-eli', path: '/students/eli-1' },
]

const FLOWS = {
  teacher:  { returning: teacherReturning, new: teacherNew },
  admin:    { returning: adminReturning,   new: adminNew },
  student:  { returning: studentReturning, new: studentNew },
  parent:   { returning: parentReturning,  new: parentNew },
}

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
    { role, userType },
  )
}

async function hidePersonaSwitcher(page) {
  await page.evaluate(() => {
    const switcher = document.querySelector('[class*="fixed"][class*="bottom"]')
    if (switcher) switcher.style.display = 'none'
    // Also try the specific selector
    const el = document.querySelector('.fixed.bottom-5.left-1\\/2')
    if (el) el.style.display = 'none'
  })
}

async function go(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await hidePersonaSwitcher(page)
  await page.waitForTimeout(200)
}

async function clickTab(page, text) {
  try {
    await page.click(`button:has-text("${text}")`, { timeout: 3000 })
    await page.waitForTimeout(500)
    await hidePersonaSwitcher(page)
  } catch {
    // Tab may not exist for this persona — silently continue
  }
}

async function capture(page, dir, name) {
  mkdirSync(dir, { recursive: true })
  const filePath = join(dir, `${name}.png`)
  await page.screenshot({ path: filePath, fullPage: true })
  return filePath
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
  const manifest = []

  console.log('\n\uD83D\uDCF8 Screenshot Capture\n')
  console.log(`   Structure: screenshots/{persona}/{returning|new}/{page}.png`)
  console.log(`   Viewport:  ${VIEWPORT.width}\u00D7${VIEWPORT.height} \u00B7 light mode \u00B7 full-page\n`)

  for (const [persona, flows] of Object.entries(FLOWS)) {
    for (const [userType, steps] of Object.entries(flows)) {
      const dir = join(ROOT, persona, userType)
      console.log(`\n\u2500\u2500 ${persona} / ${userType} (${steps.length} pages) \u2500\u2500`)

      await setPersona(page, persona, userType)

      for (const step of steps) {
        try {
          await go(page, step.path)
          if (step.tab) {
            await clickTab(page, step.tab)
          }
          await capture(page, dir, step.name)
          total++
          manifest.push({
            persona,
            userType,
            name: step.name,
            path: step.path,
            tab: step.tab || null,
          })
          console.log(`  \u2713 ${step.name}`)
        } catch (err) {
          errors++
          console.log(`  \u2717 ${step.name} \u2014 ${err.message.slice(0, 80)}`)
        }
      }
    }
  }

  // ── Generate MANIFEST.md ──
  const date = new Date().toISOString().split('T')[0]
  let md = `# Screenshot Manifest\n\n`
  md += `**Generated:** ${date}  \n`
  md += `**Viewport:** ${VIEWPORT.width}\u00D7${VIEWPORT.height} \u00B7 light mode \u00B7 full-page  \n`
  md += `**Total:** ${total} screenshots  \n`
  md += `**Script:** \`scripts/capture-screenshots.mjs\`\n`

  let currentSection = ''
  for (const entry of manifest) {
    const section = `${entry.persona} / ${entry.userType}`
    if (section !== currentSection) {
      md += `\n## ${section}\n\n`
      md += `| Screenshot | Route | Tab |\n`
      md += `|-----------|-------|-----|\n`
      currentSection = section
    }
    const tabStr = entry.tab || '\u2014'
    md += `| \`${entry.name}.png\` | \`${entry.path}\` | ${tabStr} |\n`
  }

  writeFileSync(join(ROOT, 'MANIFEST.md'), md)
  console.log(`\n\uD83D\uDCC4 MANIFEST.md written`)

  await browser.close()

  console.log(`\n\u2705 Done! ${total} screenshots captured (${errors} errors)`)
  console.log(`   ${ROOT}\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
