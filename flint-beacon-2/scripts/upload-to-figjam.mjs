/**
 * Upload screenshots to FigJam via the figma-write-bridge plugin.
 *
 * Prerequisites:
 *   1. Stop the figma-write-bridge MCP server (if running)
 *   2. Open a FigJam board in Figma Desktop
 *   3. Run the plugin: Plugins → Development → MCP Figma Write Bridge
 *   4. Run this script:  node scripts/upload-to-figjam.mjs
 *
 * The script starts its own WebSocket server on port 3055, waits for the
 * plugin to connect, then sends all screenshots as base64-encoded images.
 */

import { WebSocketServer } from '/Users/kurtjeske/Projects/flint-design/figma-write-bridge/node_modules/ws/index.js'
import { readFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const PORT = 3055
const ROOT = join(import.meta.dirname, '..', 'screenshots')

/* ── Layout constants ─────────────────────────────────────────── */

const SCALE = 0.5             // display at half native size
const GAP = 60                // between images in a row
const SECTION_GAP = 200       // vertical space between sections
const LABEL_FONT_SIZE = 32    // section label size
const LABEL_MARGIN_BOTTOM = 30
const SUBLABEL_FONT_SIZE = 14
const SUBLABEL_MARGIN_BOTTOM = 10

/* ── PNG dimension reader (from binary header) ────────────────── */

function pngSize(filePath) {
  const buf = readFileSync(filePath)
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
  }
}

/* ── Build the upload manifest ────────────────────────────────── */

const PERSONA_ORDER = ['teacher', 'admin', 'student', 'parent']
const FLOW_ORDER = ['returning', 'new']

const PERSONA_LABELS = {
  teacher: '🍎 Teacher — Max Medina',
  admin: '🏫 Admin — Hanlin Charleston',
  student: '🎓 Student — Paris Geller',
  parent: '👨‍👧 Parent — David Geller',
}

function buildSections() {
  const sections = []
  for (const persona of PERSONA_ORDER) {
    for (const flow of FLOW_ORDER) {
      const dir = join(ROOT, persona, flow)
      try {
        const files = readdirSync(dir)
          .filter(f => f.endsWith('.png'))
          .sort() // numbered prefix ensures correct order
        if (files.length === 0) continue
        sections.push({
          label: PERSONA_LABELS[persona] || persona,
          sublabel: flow === 'returning' ? 'Returning user' : 'New user',
          persona,
          flow,
          files: files.map(f => ({
            name: f,
            path: join(dir, f),
            ...pngSize(join(dir, f)),
          })),
        })
      } catch {
        // folder doesn't exist — skip
      }
    }
  }
  return sections
}

/* ── Main ─────────────────────────────────────────────────────── */

const sections = buildSections()
const totalImages = sections.reduce((n, s) => n + s.files.length, 0)

console.log(`\n📋 Upload plan: ${sections.length} sections, ${totalImages} images\n`)
for (const s of sections) {
  console.log(`   ${s.label} / ${s.sublabel} — ${s.files.length} screenshots`)
}

console.log(`\n⏳ Starting WebSocket server on port ${PORT}...`)
console.log(`   Open Figma Desktop → FigJam board → Plugins → Development → MCP Figma Write Bridge`)
console.log(`   The plugin will connect and upload starts automatically.\n`)

const wss = new WebSocketServer({ port: PORT })

wss.on('connection', async (ws) => {
  console.log('🔌 Plugin connected! Starting upload...\n')

  let nextId = 1

  function send(action, args) {
    return new Promise((resolve, reject) => {
      const id = String(nextId++)
      ws.send(JSON.stringify({ id, action, args }))

      const timeout = setTimeout(() => {
        ws.off('message', handler)
        reject(new Error(`Timeout on ${action}`))
      }, 30000)

      function handler(raw) {
        try {
          const msg = JSON.parse(raw.toString())
          if (msg.replyTo === id) {
            ws.off('message', handler)
            clearTimeout(timeout)
            if (msg.error) reject(new Error(msg.error))
            else resolve(msg.result)
          }
        } catch {}
      }
      ws.on('message', handler)
    })
  }

  let cursorY = 0
  let placed = 0

  for (const section of sections) {
    // ── Section label ──
    try {
      await send('add_text', {
        text: `${section.label}`,
        x: 0,
        y: cursorY,
        fontSize: LABEL_FONT_SIZE,
        fontFamily: 'Inter',
        fontStyle: 'Bold',
      })
    } catch (e) {
      // Bold might not be loaded — try Regular
      await send('add_text', {
        text: `${section.label}`,
        x: 0,
        y: cursorY,
        fontSize: LABEL_FONT_SIZE,
        fontFamily: 'Inter',
        fontStyle: 'Regular',
      })
    }
    cursorY += LABEL_FONT_SIZE + SUBLABEL_MARGIN_BOTTOM

    // ── Sublabel (returning/new) ──
    await send('add_text', {
      text: section.sublabel,
      x: 0,
      y: cursorY,
      fontSize: SUBLABEL_FONT_SIZE,
      fontFamily: 'Inter',
      fontStyle: 'Regular',
    })
    cursorY += SUBLABEL_FONT_SIZE + LABEL_MARGIN_BOTTOM

    // ── Images in a horizontal row ──
    let cursorX = 0
    let maxRowHeight = 0

    for (const file of section.files) {
      const displayW = Math.round(file.width * SCALE)
      const displayH = Math.round(file.height * SCALE)
      const base64 = readFileSync(file.path).toString('base64')

      try {
        await send('place_image_base64', {
          width: displayW,
          height: displayH,
          x: cursorX,
          y: cursorY,
          base64,
        })
        placed++
        process.stdout.write(`  ✓ ${file.name} (${placed}/${totalImages})\n`)
      } catch (err) {
        process.stdout.write(`  ✗ ${file.name} — ${err.message.slice(0, 60)}\n`)
      }

      // Add filename label below the image
      await send('add_text', {
        text: file.name.replace('.png', ''),
        x: cursorX,
        y: cursorY + displayH + 8,
        fontSize: 11,
        fontFamily: 'Inter',
        fontStyle: 'Regular',
      })

      cursorX += displayW + GAP
      maxRowHeight = Math.max(maxRowHeight, displayH + 30) // +30 for filename label
    }

    cursorY += maxRowHeight + SECTION_GAP
  }

  console.log(`\n✅ Done! ${placed}/${totalImages} images placed on FigJam board.`)
  console.log(`   Close this script and the plugin when done.\n`)

  // Keep connection alive — don't close
})

wss.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use.`)
    console.error(`   Stop the figma-write-bridge MCP server first, then re-run.\n`)
    process.exit(1)
  }
  throw err
})
