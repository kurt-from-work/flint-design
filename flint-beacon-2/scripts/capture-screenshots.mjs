/**
 * Organized screenshot capture
 * Structure: screenshots/{persona}/{returning|new}/{page-name}.png
 *
 * Full-page captures, persona switcher hidden, tab interactions included.
 * Includes a Sparky panel screenshot for each persona (returning only).
 *
 * Usage:
 *   1. Dev server on port 3002:  npx next dev --port 3002 --webpack
 *   2. node scripts/capture-screenshots.mjs
 */

import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, rmSync } from 'fs'
import { join } from 'path'

const BASE = 'http://localhost:3002'
const ROOT = join(import.meta.dirname, '..', 'screenshots')
const VIEWPORT = { width: 1440, height: 900 }

/* ── Flow definitions per persona ─────────────────────────────── */
// { name, path, tab?, sparky? } — `tab` clicks a button, `sparky` opens Sparky panel

const teacherReturning = [
  { name: 'home', path: '/' },
  { name: 'home-sparky', path: '/', sparky: true },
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
  { name: 'home-sparky', path: '/', sparky: true },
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
  { name: 'home-sparky', path: '/', sparky: true },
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
  { name: 'home-sparky', path: '/', sparky: true },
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
  // Force reload so React context re-reads localStorage
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
}

async function hidePersonaSwitcher(page) {
  await page.evaluate(() => {
    // Target the PersonaSwitcher: fixed bottom-5 left-1/2 z-50
    document.querySelectorAll('.fixed.bottom-5, .fixed.bottom-5.left-1\\/2, [class*="fixed"][class*="bottom-5"][class*="z-50"]').forEach(el => {
      el.style.display = 'none'
    })
    // Fallback: hide any fixed element near the bottom center
    document.querySelectorAll('.fixed').forEach(el => {
      const rect = el.getBoundingClientRect()
      if (rect.bottom > window.innerHeight - 80 && rect.left > window.innerWidth * 0.3 && rect.right < window.innerWidth * 0.7) {
        el.style.display = 'none'
      }
    })
  })
}

/**
 * Remove viewport-height constraints so fullPage captures all content.
 * Strategy: unclip shell + main overflow → measure content height →
 * resize viewport to match. The sidebar's h-screen (= 100vh) naturally
 * fills the new viewport height, keeping the flex layout intact.
 */
async function unclipAndResize(page) {
  // 1. Unclip vertical constraints so we can measure real content height
  const fullHeight = await page.evaluate(() => {
    // Shell: remove fixed height, keep overflow-hidden for horizontal clipping
    const shell = document.querySelector('.h-screen.overflow-hidden')
    if (shell) {
      shell.style.height = 'auto'
      shell.style.minHeight = '100vh'
    }
    // Main + content column: let content expand vertically
    const main = document.getElementById('main-content')
    if (main) {
      main.style.overflow = 'visible'
    }
    const contentCol = main?.parentElement
    if (contentCol) {
      contentCol.style.overflow = 'visible'
    }
    // Don't touch the sidebar — its h-screen = 100vh will match the
    // resized viewport, and the flex layout stays intact.
    return document.documentElement.scrollHeight
  })

  // 2. Resize viewport to full content height (keeps width at 1440).
  //    Sidebar's h-screen (100vh) stretches to match automatically.
  const height = Math.max(fullHeight, VIEWPORT.height)
  await page.setViewportSize({ width: VIEWPORT.width, height })
  await page.waitForTimeout(100)
}

async function go(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await hidePersonaSwitcher(page)
  await unclipAndResize(page)
  await page.waitForTimeout(200)
}

async function clickTab(page, text) {
  try {
    await page.click(`button:has-text("${text}")`, { timeout: 3000 })
    await page.waitForTimeout(500)
    await hidePersonaSwitcher(page)
    await unclipAndResize(page)
  } catch {
    // Tab may not exist for this persona — silently continue
  }
}

async function openSparkyPanel(page) {
  try {
    // Click the Sparky button in the top bar
    await page.click('button[aria-label*="Sparky"], button:has(img[alt="Sparky"])', { timeout: 3000 })
    await page.waitForTimeout(800)
    await hidePersonaSwitcher(page)
  } catch {
    // Try alternate selector
    try {
      const sparkyBtn = await page.$('button >> img[alt="Sparky"]')
      if (sparkyBtn) {
        await sparkyBtn.click()
        await page.waitForTimeout(800)
        await hidePersonaSwitcher(page)
      }
    } catch {
      console.log('    (could not open Sparky panel)')
    }
  }
}

async function capture(page, dir, num, name) {
  mkdirSync(dir, { recursive: true })
  const prefix = String(num).padStart(2, '0')
  const filePath = join(dir, `${prefix}_${name}.png`)
  // Viewport is already sized to content — clip to exact viewport (no fullPage)
  await page.screenshot({ path: filePath, fullPage: false })
  // Reset viewport for next navigation
  await page.setViewportSize(VIEWPORT)
  return filePath
}

/* ── Main ─────────────────────────────────────────────────────── */

async function main() {
  // Clean old screenshots
  console.log('\n🗑️  Deleting old screenshots...')
  rmSync(ROOT, { recursive: true, force: true })
  mkdirSync(ROOT, { recursive: true })

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: VIEWPORT,
    colorScheme: 'light',
  })
  const page = await context.newPage()

  let total = 0
  let errors = 0
  const manifest = []

  console.log('\n📸 Screenshot Capture\n')
  console.log(`   Structure: screenshots/{persona}/{returning|new}/{page}.png`)
  console.log(`   Viewport:  ${VIEWPORT.width}×${VIEWPORT.height} · light mode · full-page\n`)

  for (const [persona, flows] of Object.entries(FLOWS)) {
    for (const [userType, steps] of Object.entries(flows)) {
      const dir = join(ROOT, persona, userType)
      console.log(`\n── ${persona} / ${userType} (${steps.length} pages) ──`)

      await setPersona(page, persona, userType)

      let stepNum = 1
      for (const step of steps) {
        try {
          await go(page, step.path)
          if (step.tab) {
            await clickTab(page, step.tab)
          }
          if (step.sparky) {
            await openSparkyPanel(page)
          }
          await capture(page, dir, stepNum, step.name)
          total++
          const prefix = String(stepNum).padStart(2, '0')
          manifest.push({
            persona,
            userType,
            name: step.name,
            filename: `${prefix}_${step.name}.png`,
            path: step.path,
            tab: step.tab || null,
            sparky: step.sparky || false,
          })
          console.log(`  ✓ ${prefix}_${step.name}${step.sparky ? ' (Sparky panel)' : ''}`)
          stepNum++
        } catch (err) {
          errors++
          console.log(`  ✗ ${step.name} — ${err.message.slice(0, 80)}`)
          stepNum++
        }
      }
    }
  }

  // ── Generate MANIFEST.md ──
  const date = new Date().toISOString().split('T')[0]
  let md = `# Screenshot Manifest\n\n`
  md += `**Generated:** ${date}  \n`
  md += `**Viewport:** ${VIEWPORT.width}×${VIEWPORT.height} · light mode · full-page  \n`
  md += `**Total:** ${total} screenshots  \n`
  md += `**Script:** \`scripts/capture-screenshots.mjs\`\n`

  let currentSection = ''
  for (const entry of manifest) {
    const section = `${entry.persona} / ${entry.userType}`
    if (section !== currentSection) {
      md += `\n## ${section}\n\n`
      md += `| Screenshot | Route | Tab | Sparky |\n`
      md += `|-----------|-------|-----|--------|\n`
      currentSection = section
    }
    const tabStr = entry.tab || '—'
    const sparkyStr = entry.sparky ? '✓' : '—'
    md += `| \`${entry.filename}\` | \`${entry.path}\` | ${tabStr} | ${sparkyStr} |\n`
  }

  writeFileSync(join(ROOT, 'MANIFEST.md'), md)
  console.log(`\n📄 MANIFEST.md written`)

  await browser.close()

  console.log(`\n✅ Done! ${total} screenshots captured (${errors} errors)`)
  console.log(`   ${ROOT}\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
