/**
 * PRD 2 Screenshot Capture Script
 * Captures all userflows for the "New UI/UX for Core Pages" PRD.
 *
 * Usage: npx playwright test --config=scripts/pw.config.mjs scripts/capture-prd2.mjs
 *   OR:  node scripts/capture-prd2.mjs  (uses Playwright directly)
 */

import { chromium } from 'playwright'
import { mkdirSync } from 'fs'
import { join } from 'path'

const BASE = 'http://localhost:3002'
const OUT = join(import.meta.dirname, '..', 'screenshots', 'prd2')
mkdirSync(OUT, { recursive: true })

const VIEWPORT = { width: 1440, height: 900 }

// Helper: set persona via localStorage (must be on a page from the same origin first)
async function setPersona(page, role, userType) {
  // Navigate to the origin first if we're on about:blank
  const url = page.url()
  if (url === 'about:blank' || !url.startsWith(BASE)) {
    await page.goto(BASE, { waitUntil: 'networkidle' })
  }
  await page.evaluate(({ role, userType }) => {
    localStorage.setItem('flint-role', role)
    localStorage.setItem('flint-user-type', userType)
  }, { role, userType })
}

// Helper: take full-page screenshot and viewport screenshot
async function capture(page, name, { fullPage = false, delay = 600 } = {}) {
  await page.waitForTimeout(delay) // let animations settle
  const path = join(OUT, `${name}.png`)
  await page.screenshot({ path, fullPage })
  console.log(`  ✓ ${name}.png`)
}

// Helper: navigate and wait for load
async function go(page, path) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
}

async function main() {
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    viewport: VIEWPORT,
    colorScheme: 'light',
  })
  const page = await context.newPage()

  console.log('\n📸 PRD 2: New UI/UX for Core Pages\n')

  // ─── Flow 1: Teacher Home ───────────────────────────────────
  console.log('Flow 1: Teacher Home')

  // 1.1 Teacher Home — Returning
  await setPersona(page, 'teacher', 'returning')
  await go(page, '/')
  await capture(page, '1.1-teacher-home-returning')
  // Scroll down for below-fold content
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '1.1b-teacher-home-returning-below-fold')

  // 1.2 Teacher Home — New User
  await setPersona(page, 'teacher', 'new')
  await go(page, '/')
  await capture(page, '1.2-teacher-home-new')

  // ─── Flow 2: Admin Home ─────────────────────────────────────
  console.log('Flow 2: Admin Home')

  // 2.1 Admin Home — Returning
  await setPersona(page, 'admin', 'returning')
  await go(page, '/')
  await capture(page, '2.1-admin-home-returning')
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '2.1b-admin-home-returning-below-fold')

  // 2.2 Admin Home — New User
  await setPersona(page, 'admin', 'new')
  await go(page, '/')
  await capture(page, '2.2-admin-home-new')

  // ─── Flow 3: Student Home ───────────────────────────────────
  console.log('Flow 3: Student Home')

  // 3.1 Student Home — Returning
  await setPersona(page, 'student', 'returning')
  await go(page, '/')
  await capture(page, '3.1-student-home-returning')
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '3.1b-student-home-returning-below-fold')

  // 3.2 Student Home — New User
  await setPersona(page, 'student', 'new')
  await go(page, '/')
  await capture(page, '3.2-student-home-new')

  // ─── Flow 4: Parent Home ────────────────────────────────────
  console.log('Flow 4: Parent Home')

  // 4.1 Parent Home — Returning
  await setPersona(page, 'parent', 'returning')
  await go(page, '/')
  await capture(page, '4.1-parent-home-returning')
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '4.1b-parent-home-returning-below-fold')

  // 4.2 Parent Home — New User
  await setPersona(page, 'parent', 'new')
  await go(page, '/')
  await capture(page, '4.2-parent-home-new')

  // ─── Flow 5: Class Detail (Teacher) ─────────────────────────
  console.log('Flow 5: Class Detail')
  await setPersona(page, 'teacher', 'returning')

  // 5.1 Overview tab
  await go(page, '/classes/honors-chemistry-10')
  await capture(page, '5.1-class-overview')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '5.1b-class-overview-below-fold')

  // 5.2 Activities tab
  await page.click('button:has-text("Activities")')
  await page.waitForTimeout(300)
  await page.evaluate(() => window.scrollTo(0, 0))
  await capture(page, '5.2-class-activities')

  // 5.3 Students tab
  await page.click('button:has-text("Students")')
  await page.waitForTimeout(300)
  await capture(page, '5.3-class-students')

  // 5.4 Gradebook tab
  await page.click('button:has-text("Gradebook")')
  await page.waitForTimeout(300)
  await capture(page, '5.4-class-gradebook')

  // 5.5 Settings tab
  await page.click('button:has-text("Settings")')
  await page.waitForTimeout(300)
  await capture(page, '5.5-class-settings')
  await page.evaluate(() => window.scrollTo(0, 400))
  await capture(page, '5.5b-class-settings-below-fold')

  // 5.6 Student view of class
  await setPersona(page, 'student', 'returning')
  await go(page, '/classes/honors-chemistry-10')
  await capture(page, '5.6-class-student-view')

  // ─── Flow 6: Activity Overview + Settings ───────────────────
  console.log('Flow 6: Activity Overview + Settings')
  await setPersona(page, 'teacher', 'returning')

  // 6.1 Activity Overview
  await go(page, '/activities/bact-1/overview')
  await capture(page, '6.1-activity-overview')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '6.1b-activity-overview-below-fold')
  await page.evaluate(() => window.scrollTo(0, 1200))
  await capture(page, '6.1c-activity-overview-sessions')

  // 6.2 Activity Settings
  await go(page, '/activities/bact-1/settings')
  await capture(page, '6.2-activity-settings')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '6.2b-activity-settings-below-fold')

  // ─── Flow 7: Student Profile ────────────────────────────────
  console.log('Flow 7: Student Profile')

  // 7.1 Teacher view
  await setPersona(page, 'teacher', 'returning')
  await go(page, '/students/stu-1')
  await capture(page, '7.1-student-profile-teacher')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '7.1b-student-profile-teacher-below-fold')
  await page.evaluate(() => window.scrollTo(0, 1200))
  await capture(page, '7.1c-student-profile-teacher-feedback')

  // 7.2 Admin view
  await setPersona(page, 'admin', 'returning')
  await go(page, '/students/stu-1')
  await capture(page, '7.2-student-profile-admin')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '7.2b-student-profile-admin-below-fold')

  // 7.3 Parent view
  await setPersona(page, 'parent', 'returning')
  await go(page, '/students/stu-1')
  await capture(page, '7.3-student-profile-parent')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '7.3b-student-profile-parent-below-fold')
  await page.evaluate(() => window.scrollTo(0, 1200))
  await capture(page, '7.3c-student-profile-parent-feedback')

  // 7.4 Student's own profile view
  await setPersona(page, 'student', 'returning')
  await go(page, '/students/stu-1')
  await capture(page, '7.4-student-profile-own')
  await page.evaluate(() => window.scrollTo(0, 500))
  await capture(page, '7.4b-student-profile-own-below-fold')

  // ─── Flow 8: Secondary Pages (Teacher) ──────────────────────
  console.log('Flow 8: Secondary Pages')
  await setPersona(page, 'teacher', 'returning')

  // 8.1 Activities list
  await go(page, '/activities')
  await capture(page, '8.1-activities-list')

  // 8.2 Analytics
  await go(page, '/analytics')
  await capture(page, '8.2-analytics')
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '8.2b-analytics-below-fold')

  // 8.3 Brainstorms
  await go(page, '/chats')
  await capture(page, '8.3-brainstorms')

  // 8.4 Libraries
  await go(page, '/libraries')
  await capture(page, '8.4-libraries')

  // 8.5 Staff (admin)
  await setPersona(page, 'admin', 'returning')
  await go(page, '/staff')
  await capture(page, '8.5-staff')

  // 8.6 Curriculum (admin)
  await go(page, '/curriculum')
  await capture(page, '8.6-curriculum-admin')

  // 8.7 Curriculum (teacher)
  await setPersona(page, 'teacher', 'returning')
  await go(page, '/curriculum')
  await capture(page, '8.7-curriculum-teacher')
  await page.evaluate(() => window.scrollTo(0, 600))
  await capture(page, '8.7b-curriculum-teacher-below-fold')

  // ─── Flow 9: New User Empty States ─────────────────────────
  console.log('Flow 9: Empty States')

  // 9.1 Teacher empty states
  await setPersona(page, 'teacher', 'new')
  await go(page, '/activities')
  await capture(page, '9.1-activities-empty')
  await go(page, '/chats')
  await capture(page, '9.2-brainstorms-empty')
  await go(page, '/analytics')
  await capture(page, '9.3-analytics-empty')
  await go(page, '/gradebook')
  await capture(page, '9.4-gradebook-empty')

  // 9.5 Admin empty states
  await setPersona(page, 'admin', 'new')
  await go(page, '/staff')
  await capture(page, '9.5-staff-empty')
  await go(page, '/curriculum')
  await capture(page, '9.6-curriculum-empty')

  // ─── Done ───────────────────────────────────────────────────
  await browser.close()
  console.log(`\n✅ Done! ${OUT}\n`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
