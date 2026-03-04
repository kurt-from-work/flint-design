/**
 * Upload screenshots to FigJam via the figma-write-bridge plugin.
 *
 * How it works:
 *   1. Starts an HTTP server (port 3056) serving the screenshots directory
 *   2. Starts a WebSocket server (port 3055) for plugin communication
 *   3. Sends `place_image_url` commands — the plugin UI fetches each image
 *      from HTTP, then forwards the bytes to the plugin sandbox.
 *      This avoids sending large base64 payloads through WebSocket.
 *
 * Prerequisites:
 *   1. Stop the figma-write-bridge MCP server (if running)
 *   2. Open a FigJam board in Figma Desktop
 *   3. Run the plugin: Plugins → Development → MCP Figma Write Bridge
 *   4. Run this script:  node scripts/upload-to-figjam.mjs
 */

import pkg from '/Users/kurtjeske/Projects/flint-design/figma-write-bridge/node_modules/ws/index.js'
const { WebSocketServer } = pkg
import { createServer } from 'http'
import { readFileSync, readdirSync, createReadStream } from 'fs'
import { join, extname } from 'path'

const WS_PORT = 3055
const HTTP_PORT = 3056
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
          .sort()
        if (files.length === 0) continue
        sections.push({
          label: PERSONA_LABELS[persona] || persona,
          sublabel: flow === 'returning' ? 'Returning user' : 'New user',
          persona,
          flow,
          files: files.map(f => ({
            name: f,
            path: join(dir, f),
            // URL path relative to screenshots root
            urlPath: `/${persona}/${flow}/${f}`,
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

/* ── HTTP server for serving screenshots ──────────────────────── */

function startHttpServer() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      // Serve files from the screenshots directory
      const filePath = join(ROOT, decodeURIComponent(req.url))
      const ext = extname(filePath).toLowerCase()
      const mime = ext === '.png' ? 'image/png' : 'application/octet-stream'

      try {
        res.writeHead(200, {
          'Content-Type': mime,
          'Access-Control-Allow-Origin': '*',
        })
        createReadStream(filePath).pipe(res)
      } catch {
        res.writeHead(404)
        res.end('Not found')
      }
    })
    server.listen(HTTP_PORT, () => {
      console.log(`📂 HTTP server on http://127.0.0.1:${HTTP_PORT} (serving screenshots)`)
      resolve(server)
    })
  })
}

/* ── Main ─────────────────────────────────────────────────────── */

const sections = buildSections()
const totalImages = sections.reduce((n, s) => n + s.files.length, 0)

console.log(`\n📋 Upload plan: ${sections.length} sections, ${totalImages} images\n`)
for (const s of sections) {
  console.log(`   ${s.label} / ${s.sublabel} — ${s.files.length} screenshots`)
}

// Start HTTP server first
await startHttpServer()

console.log(`\n⏳ Starting WebSocket server on port ${WS_PORT}...`)
console.log(`   Open Figma Desktop → FigJam board → Plugins → Development → MCP Figma Write Bridge`)
console.log(`   The plugin will connect and upload starts automatically.\n`)

const wss = new WebSocketServer({ port: WS_PORT })

wss.on('connection', async (ws) => {
  console.log('🔌 Plugin connected! Starting upload...\n')

  // Wait a moment for the plugin to fully initialize
  await new Promise(r => setTimeout(r, 500))

  let nextId = 1

  function send(action, args) {
    return new Promise((resolve, reject) => {
      const id = String(nextId++)
      ws.send(JSON.stringify({ id, action, args }))

      const timeout = setTimeout(() => {
        ws.off('message', handler)
        reject(new Error(`Timeout on ${action}`))
      }, 60000) // 60s timeout for image fetching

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
      try {
        await send('add_text', {
          text: `${section.label}`,
          x: 0,
          y: cursorY,
          fontSize: LABEL_FONT_SIZE,
          fontFamily: 'Inter',
          fontStyle: 'Regular',
        })
      } catch (e2) {
        console.log(`  ⚠ Section label failed: ${e2.message}`)
      }
    }
    cursorY += LABEL_FONT_SIZE + SUBLABEL_MARGIN_BOTTOM

    // ── Sublabel (returning/new) ──
    try {
      await send('add_text', {
        text: section.sublabel,
        x: 0,
        y: cursorY,
        fontSize: SUBLABEL_FONT_SIZE,
        fontFamily: 'Inter',
        fontStyle: 'Regular',
      })
    } catch (e) {
      console.log(`  ⚠ Sublabel failed: ${e.message}`)
    }
    cursorY += SUBLABEL_FONT_SIZE + LABEL_MARGIN_BOTTOM

    // ── Images in a horizontal row ──
    let cursorX = 0
    let maxRowHeight = 0

    for (const file of section.files) {
      const displayW = Math.round(file.width * SCALE)
      const displayH = Math.round(file.height * SCALE)

      try {
        // Send URL instead of base64 — plugin UI fetches the image via HTTP
        await send('place_image_url', {
          width: displayW,
          height: displayH,
          x: cursorX,
          y: cursorY,
          url: `http://127.0.0.1:${HTTP_PORT}${file.urlPath}`,
        })
        placed++
        process.stdout.write(`  ✓ ${file.name} (${placed}/${totalImages})\n`)
      } catch (err) {
        process.stdout.write(`  ✗ ${file.name} — ${err.message.slice(0, 80)}\n`)
      }

      // Add filename label below the image
      try {
        await send('add_text', {
          text: file.name.replace('.png', ''),
          x: cursorX,
          y: cursorY + displayH + 8,
          fontSize: 11,
          fontFamily: 'Inter',
          fontStyle: 'Regular',
        })
      } catch {
        // non-critical
      }

      cursorX += displayW + GAP
      maxRowHeight = Math.max(maxRowHeight, displayH + 30)
    }

    cursorY += maxRowHeight + SECTION_GAP
  }

  console.log(`\n✅ Done! ${placed}/${totalImages} images placed on FigJam board.`)
  console.log(`   Close this script and the plugin when done.\n`)
})

wss.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${WS_PORT} is already in use.`)
    console.error(`   Stop the figma-write-bridge MCP server first, then re-run.\n`)
    process.exit(1)
  }
  throw err
})
