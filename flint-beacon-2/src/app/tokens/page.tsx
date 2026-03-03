'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
  IconSun,
  IconMoon,
  IconArrowLeft,
  IconPlus,
  IconDownload,
  IconTrash,
  IconSearch,
  IconBolt,
  IconSettings,
  IconBell,
  IconHome,
  IconCalendarEvent,
  IconChartBar,
  IconMessageCircle,
  IconBooks,
  IconSpeakerphone,
  IconTable,
  IconCheck,
} from '@tabler/icons-react'
import Link from 'next/link'

/* ─── Token data ─── */

const surfaceTokens = [
  { name: 'background', var: '--background', desc: 'Page background' },
  { name: 'foreground', var: '--foreground', desc: 'Primary text' },
  { name: 'card', var: '--card', desc: 'Card / panel fill' },
  { name: 'card-foreground', var: '--card-foreground', desc: 'Card text' },
  { name: 'popover', var: '--popover', desc: 'Popover / dropdown fill' },
  { name: 'popover-foreground', var: '--popover-foreground', desc: 'Popover text' },
]

const primaryTokens = [
  { name: 'primary', var: '--primary', desc: 'Brand orange — THE accent' },
  { name: 'primary-hover', var: '--primary-hover', desc: 'Orange hover state' },
  { name: 'primary-foreground', var: '--primary-foreground', desc: 'Text on primary' },
]

const secondaryTokens = [
  { name: 'secondary', var: '--secondary', desc: 'Neutral fill' },
  { name: 'secondary-hover', var: '--secondary-hover', desc: 'Neutral fill hover' },
  { name: 'secondary-foreground', var: '--secondary-foreground', desc: 'Text on secondary' },
]

const mutedTokens = [
  { name: 'muted', var: '--muted', desc: 'Muted background' },
  { name: 'muted-foreground', var: '--muted-foreground', desc: 'Secondary text' },
  { name: 'accent', var: '--accent', desc: 'Accent fill (alias → secondary)' },
  { name: 'accent-foreground', var: '--accent-foreground', desc: 'Text on accent' },
  { name: 'destructive', var: '--destructive', desc: 'Danger / delete' },
  { name: 'destructive-foreground', var: '--destructive-foreground', desc: 'Text on destructive' },
]

const borderTokens = [
  { name: 'border', var: '--border', desc: 'Default border' },
  { name: 'border-hover', var: '--border-hover', desc: 'Hover border' },
  { name: 'border-strong', var: '--border-strong', desc: 'Strong / input border' },
]

const inputTokens = [
  { name: 'input-border', var: '--input-border', desc: 'Form input border' },
  { name: 'input-background', var: '--input-background', desc: 'Form input fill' },
  { name: 'input-focus', var: '--input-focus', desc: 'Focus ring color' },
  { name: 'ring', var: '--ring', desc: 'General ring color' },
]

const statusTokens = [
  { name: 'status-red', var: '--status-red', desc: 'Needs attention / failing' },
  { name: 'status-green', var: '--status-green', desc: 'Completed / passing' },
  { name: 'status-blue', var: '--status-blue', desc: 'Active / in-progress' },
]

const sidebarTokens = [
  { name: 'sidebar', var: '--sidebar', desc: 'Sidebar background' },
  { name: 'sidebar-foreground', var: '--sidebar-foreground', desc: 'Sidebar text' },
  { name: 'sidebar-accent', var: '--sidebar-accent', desc: 'Active item bg (warm+3% orange)' },
  { name: 'sidebar-hover', var: '--sidebar-hover', desc: 'Hover item bg' },
  { name: 'sidebar-active', var: '--sidebar-active', desc: 'Active indicator (orange)' },
]

const shadowTokens = [
  { name: 'shadow-overlay', var: '--shadow-overlay', desc: 'Dropdowns, modals' },
  { name: 'shadow-focus', var: '--shadow-focus', desc: 'Focus ring shadow' },
  { name: 'shadow-lift', var: '--shadow-lift', desc: 'Subtle elevation' },
]

const motionTokens = [
  { name: 'duration-fast', var: '--duration-fast', value: '100ms', desc: 'Micro-interactions' },
  { name: 'duration-normal', var: '--duration-normal', value: '150ms', desc: 'Standard transitions' },
  { name: 'duration-slow', var: '--duration-slow', value: '300ms', desc: 'Page animations' },
  { name: 'ease-default', var: '--ease-default', value: 'cubic-bezier(0.25, 0.1, 0.25, 1)', desc: 'Default easing' },
]

const radiusTokens = [
  { name: 'radius', value: '0.5rem (8px)', desc: 'Base radius' },
  { name: 'rounded-full', value: '9999px', desc: 'Avatars, pills, dots' },
  { name: 'rounded-xl', value: 'radius + 4px (12px)', desc: 'Cards, modals, panels' },
  { name: 'rounded-lg', value: 'radius (8px)', desc: 'Buttons, inputs, sidebar items' },
  { name: 'rounded-md', value: 'radius - 2px (6px)', desc: 'Inner elements, small tags' },
]

/* ─── Helper: get computed CSS variable ─── */
function useComputedColor(varName: string) {
  if (typeof window === 'undefined') return ''
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim()
}

/* ─── Color swatch ─── */
function Swatch({ name, cssVar, desc }: { name: string; cssVar: string; desc: string }) {
  const color = `var(${cssVar})`
  const isFg = name.includes('foreground')

  return (
    <div className="flex items-center gap-3 py-2">
      <div
        className="w-10 h-10 rounded-lg border border-border flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold text-foreground">{name}</span>
          <code className="text-[11px] text-muted-foreground font-mono">{cssVar}</code>
        </div>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}

/* ─── Section heading ─── */
function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-12">
      <h2 className="text-lg font-bold text-foreground mb-4 pb-2 border-b border-border">{title}</h2>
      {children}
    </section>
  )
}

/* ─── Page ─── */
export default function TokensPage() {
  const { theme, setTheme } = useTheme()
  const [switchOn, setSwitchOn] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <IconArrowLeft className="size-5" stroke={1.75} />
            </Link>
            <h1 className="text-base font-bold text-foreground">Flint v2 Design Tokens</h1>
            <Badge variant="outline" className="text-[10px]">~35 tokens</Badge>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-foreground text-sm font-medium border-none cursor-pointer hover:bg-secondary-hover transition-colors"
            >
              {theme === 'dark' ? <IconSun className="size-4" stroke={1.75} /> : <IconMoon className="size-4" stroke={1.75} />}
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Principles */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { n: '1', t: 'Orange is the only accent' },
            { n: '2', t: 'No card shadows — borders only' },
            { n: '3', t: 'GT Super is greeting-only' },
          ].map((p) => (
            <div key={p.n} className="p-3 rounded-xl border border-border bg-card">
              <span className="text-xs font-bold text-muted-foreground">Principle {p.n}</span>
              <p className="text-sm font-semibold text-foreground mt-1">{p.t}</p>
            </div>
          ))}
        </div>

        {/* ─── NAV ─── */}
        <nav className="flex flex-wrap gap-2 mb-10 text-xs">
          {['colors', 'borders', 'status', 'sidebar', 'shadows', 'motion', 'radius', 'typography', 'buttons', 'cards', 'badges', 'inputs', 'primitives', 'icons'].map((id) => (
            <a key={id} href={`#${id}`} className="px-2.5 py-1 rounded-md bg-secondary text-foreground no-underline hover:bg-secondary-hover transition-colors font-medium capitalize">
              {id}
            </a>
          ))}
        </nav>

        {/* ═══ COLORS ═══ */}
        <Section title="Colors — Surfaces" id="colors">
          <div className="grid grid-cols-2 gap-x-8">
            {surfaceTokens.map((t) => (
              <Swatch key={t.name} name={t.name} cssVar={t.var} desc={t.desc} />
            ))}
          </div>

          <h3 className="text-sm font-bold text-foreground mt-6 mb-3">Primary</h3>
          <div className="grid grid-cols-2 gap-x-8">
            {primaryTokens.map((t) => (
              <Swatch key={t.name} name={t.name} cssVar={t.var} desc={t.desc} />
            ))}
          </div>

          <h3 className="text-sm font-bold text-foreground mt-6 mb-3">Secondary & Muted</h3>
          <div className="grid grid-cols-2 gap-x-8">
            {[...secondaryTokens, ...mutedTokens].map((t) => (
              <Swatch key={t.name} name={t.name} cssVar={t.var} desc={t.desc} />
            ))}
          </div>
        </Section>

        {/* ═══ BORDERS ═══ */}
        <Section title="Borders — 3 Levels" id="borders">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {borderTokens.map((t) => (
              <div key={t.name} className="p-4 rounded-xl bg-card" style={{ border: `1px solid var(${t.var})` }}>
                <p className="text-sm font-semibold text-foreground mb-1">{t.name}</p>
                <code className="text-[11px] text-muted-foreground font-mono">{t.var}</code>
                <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-8">
            {inputTokens.map((t) => (
              <Swatch key={t.name} name={t.name} cssVar={t.var} desc={t.desc} />
            ))}
          </div>
        </Section>

        {/* ═══ STATUS ═══ */}
        <Section title="Status Colors — Data Only" id="status">
          <p className="text-sm text-muted-foreground mb-4">Never decorative. Only for scores, completion states, and data visualization.</p>
          <div className="grid grid-cols-3 gap-4">
            {statusTokens.map((t) => (
              <div key={t.name} className="p-4 rounded-xl border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: `var(${t.var})` }} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <code className="text-[10px] text-muted-foreground font-mono">{t.var}</code>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
                <div className="flex gap-2 mt-3">
                  <span className="px-2 py-0.5 rounded text-[11px] font-medium" style={{ backgroundColor: `color-mix(in srgb, var(${t.var}) 10%, transparent)`, color: `var(${t.var})` }}>
                    10% bg
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-medium" style={{ backgroundColor: `color-mix(in srgb, var(${t.var}) 15%, transparent)`, color: `var(${t.var})` }}>
                    15% bg
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ═══ SIDEBAR ═══ */}
        <Section title="Sidebar Tokens" id="sidebar">
          <div className="grid grid-cols-2 gap-x-8">
            {sidebarTokens.map((t) => (
              <Swatch key={t.name} name={t.name} cssVar={t.var} desc={t.desc} />
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-secondary/50 border border-border">
            <p className="text-xs text-muted-foreground"><strong className="text-foreground">Sidebar hover:</strong> warm neutral + 3% orange tint. <strong className="text-foreground">Active:</strong> bold text + orange left border (no orange text).</p>
          </div>
        </Section>

        {/* ═══ SHADOWS ═══ */}
        <Section title="Shadows — 3 Levels" id="shadows">
          <div className="grid grid-cols-3 gap-4">
            {shadowTokens.map((t) => (
              <div key={t.name} className="p-5 rounded-xl bg-card border border-border" style={{ boxShadow: `var(${t.var})` }}>
                <p className="text-sm font-semibold text-foreground mb-1">{t.name}</p>
                <code className="text-[10px] text-muted-foreground font-mono block mb-1">{t.var}</code>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 italic">Cards never use shadows for hover — border-color only.</p>
        </Section>

        {/* ═══ MOTION ═══ */}
        <Section title="Motion — 3 Speeds + 1 Easing" id="motion">
          <div className="space-y-3">
            {motionTokens.map((t) => (
              <div key={t.name} className="flex items-center gap-4 py-2">
                <code className="text-sm font-mono text-foreground w-40 flex-shrink-0">{t.var}</code>
                <span className="text-sm font-semibold text-foreground w-48 flex-shrink-0">{t.value}</span>
                <span className="text-xs text-muted-foreground">{t.desc}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* ═══ RADIUS ═══ */}
        <Section title="Border Radius — Decision Guide" id="radius">
          <div className="grid grid-cols-5 gap-3">
            {radiusTokens.map((t) => (
              <div key={t.name} className="text-center">
                <div
                  className="w-16 h-16 bg-secondary border border-border mx-auto mb-2"
                  style={{ borderRadius: t.name === 'rounded-full' ? '9999px' : t.name === 'rounded-xl' ? '12px' : t.name === 'rounded-lg' ? '8px' : t.name === 'rounded-md' ? '6px' : '8px' }}
                />
                <p className="text-xs font-semibold text-foreground">{t.name}</p>
                <p className="text-[10px] text-muted-foreground">{t.value}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{t.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ═══ TYPOGRAPHY ═══ */}
        <Section title="Typography" id="typography">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Font Families</h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-border bg-card">
                  <p className="text-xs text-muted-foreground mb-1 font-mono">--font-body (Inter)</p>
                  <p className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-body)' }}>
                    The quick brown fox jumps over the lazy dog
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">Used everywhere — headings, body, UI labels</p>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card">
                  <p className="text-xs text-muted-foreground mb-1 font-mono">--font-display (GT Super Display)</p>
                  <p className="text-2xl font-bold text-foreground font-display">
                    Good morning, Max — welcome back
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">Greeting-only. Never for headings, UI elements, or body text.</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Type Scale</h3>
              <div className="space-y-3">
                {[
                  { tag: 'h1', size: 'text-2xl', weight: 'font-bold', sample: 'Page Heading' },
                  { tag: 'h2', size: 'text-xl', weight: 'font-bold', sample: 'Section Heading' },
                  { tag: 'h3', size: 'text-lg', weight: 'font-semibold', sample: 'Card Heading' },
                  { tag: 'h4', size: 'text-base', weight: 'font-semibold', sample: 'Subsection' },
                  { tag: 'body', size: 'text-sm', weight: 'font-normal', sample: 'Body text — the primary reading size for most content in the UI.' },
                  { tag: 'caption', size: 'text-xs', weight: 'font-medium', sample: 'Labels, captions, metadata' },
                  { tag: 'micro', size: 'text-[11px]', weight: 'font-medium', sample: 'Smallest text — tooltips, helper text' },
                ].map((t) => (
                  <div key={t.tag} className="flex items-baseline gap-4 py-1.5">
                    <code className="text-[11px] text-muted-foreground font-mono w-16 flex-shrink-0">{t.tag}</code>
                    <code className="text-[11px] text-muted-foreground font-mono w-20 flex-shrink-0">{t.size}</code>
                    <span className={`${t.size} ${t.weight} text-foreground`}>{t.sample}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Section Headers</h3>
              <div className="p-4 rounded-xl border border-border bg-card">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Section Label</p>
                <code className="text-[11px] text-muted-foreground font-mono">text-xs font-semibold text-muted-foreground uppercase tracking-wider</code>
              </div>
            </div>
          </div>
        </Section>

        {/* ═══ BUTTONS ═══ */}
        <Section title="Buttons — 5 Variants × 4 Sizes" id="buttons">
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Variants</h3>
              <div className="flex flex-wrap gap-3 items-center">
                <div className="space-y-1 text-center">
                  <Button>Default</Button>
                  <p className="text-[10px] text-muted-foreground">Standard actions</p>
                </div>
                <div className="space-y-1 text-center">
                  <Button variant="brand">Brand</Button>
                  <p className="text-[10px] text-muted-foreground">Big moments only</p>
                </div>
                <div className="space-y-1 text-center">
                  <Button variant="secondary">Secondary</Button>
                  <p className="text-[10px] text-muted-foreground">Outlined alternative</p>
                </div>
                <div className="space-y-1 text-center">
                  <Button variant="ghost">Ghost</Button>
                  <p className="text-[10px] text-muted-foreground">Toolbar / icon</p>
                </div>
                <div className="space-y-1 text-center">
                  <Button variant="destructive">Destructive</Button>
                  <p className="text-[10px] text-muted-foreground">Delete / remove</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Sizes</h3>
              <div className="flex flex-wrap items-end gap-3">
                <Button size="lg"><IconPlus className="size-4" stroke={1.75} />Large</Button>
                <Button size="default"><IconPlus className="size-4" stroke={1.75} />Default</Button>
                <Button size="sm"><IconPlus className="size-4" stroke={1.75} />Small</Button>
                <Button size="icon"><IconPlus className="size-5" stroke={1.75} /></Button>
                <Button size="icon-sm"><IconPlus className="size-4" stroke={1.75} /></Button>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">With Icons</h3>
              <div className="flex flex-wrap gap-3">
                <Button><IconPlus className="size-4" stroke={1.75} />Create activity</Button>
                <Button variant="secondary"><IconDownload className="size-4" stroke={1.75} />Export</Button>
                <Button variant="ghost" size="icon"><IconSearch className="size-4" stroke={1.75} /></Button>
                <Button variant="destructive"><IconTrash className="size-4" stroke={1.75} />Delete</Button>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-secondary/50 border border-border">
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Rule:</strong> Default (dark) for standard actions. Brand (orange) reserved for &ldquo;big choices and exciting moments&rdquo; — sign up, get started, first creation. Never use orange for routine actions.
              </p>
            </div>
          </div>
        </Section>

        {/* ═══ CARDS ═══ */}
        <Section title="Cards — 2 Variants" id="cards">
          <div className="grid grid-cols-2 gap-4">
            <Card variant="static" className="p-5">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Static</p>
              <p className="text-sm font-semibold text-foreground">Metric Card</p>
              <p className="text-2xl font-bold text-foreground mt-2">84%</p>
              <p className="text-xs text-muted-foreground mt-1">Content display — no hover effect</p>
            </Card>
            <Card variant="interactive" className="p-5">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Interactive</p>
              <p className="text-sm font-semibold text-foreground">Activity Card</p>
              <p className="text-xs text-muted-foreground mt-2">Hover me — border color changes, no shadow, no translate</p>
              <p className="text-[10px] text-muted-foreground mt-3 italic">hover:border-border-hover only</p>
            </Card>
          </div>
        </Section>

        {/* ═══ BADGES ═══ */}
        <Section title="Badges — 6 Variants" id="badges">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="text-center space-y-1">
              <Badge>Default</Badge>
              <p className="text-[10px] text-muted-foreground">Categories</p>
            </div>
            <div className="text-center space-y-1">
              <Badge variant="outline">Outline</Badge>
              <p className="text-[10px] text-muted-foreground">Secondary</p>
            </div>
            <div className="text-center space-y-1">
              <Badge variant="success">Success</Badge>
              <p className="text-[10px] text-muted-foreground">Completed</p>
            </div>
            <div className="text-center space-y-1">
              <Badge variant="warning">Warning</Badge>
              <p className="text-[10px] text-muted-foreground">In-progress</p>
            </div>
            <div className="text-center space-y-1">
              <Badge variant="danger">Danger</Badge>
              <p className="text-[10px] text-muted-foreground">Failing</p>
            </div>
          </div>
        </Section>

        {/* ═══ INPUTS ═══ */}
        <Section title="Form Inputs" id="inputs">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Text Input</label>
              <Input placeholder="Type something..." />
              <p className="text-[10px] text-muted-foreground font-mono">border-input-border → focus:border-input-focus + ring</p>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Switch</label>
              <div className="flex items-center gap-3">
                <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
                <span className="text-sm text-foreground">{switchOn ? 'On' : 'Off'}</span>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Checkbox</label>
              <div className="flex items-center gap-2">
                <Checkbox id="demo" defaultChecked />
                <label htmlFor="demo" className="text-sm text-foreground">Checked option</label>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Progress</label>
              <Progress value={72} className="h-2" />
              <p className="text-xs text-muted-foreground">72% complete</p>
            </div>
          </div>
        </Section>

        {/* ═══ PRIMITIVES ═══ */}
        <Section title="Primitives — 26 Components" id="primitives">
          <div className="grid grid-cols-4 gap-2">
            {[
              'alert-dialog', 'avatar', 'badge', 'breadcrumb', 'button', 'card', 'checkbox',
              'command', 'dialog', 'dropdown-menu', 'input', 'label', 'popover', 'progress',
              'radio-group', 'scroll-area', 'select', 'separator', 'sheet', 'skeleton',
              'sonner', 'switch', 'table', 'tabs', 'textarea', 'tooltip',
            ].map((name) => (
              <div key={name} className="px-3 py-2 rounded-lg bg-card border border-border text-xs font-medium text-foreground">
                {name}
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-3">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Skeleton</h3>
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          </div>
        </Section>

        {/* ═══ ICONS ═══ */}
        <Section title="Icons — Tabler (stroke 1.75)" id="icons">
          <p className="text-sm text-muted-foreground mb-4">All icons from <code className="text-xs font-mono bg-secondary px-1 py-0.5 rounded">@tabler/icons-react</code> with <code className="text-xs font-mono bg-secondary px-1 py-0.5 rounded">stroke=&#123;1.75&#125;</code>.</p>
          <div className="grid grid-cols-8 gap-3">
            {[
              { icon: IconHome, name: 'Home' },
              { icon: IconSearch, name: 'Search' },
              { icon: IconBell, name: 'Bell' },
              { icon: IconBolt, name: 'Bolt' },
              { icon: IconMessageCircle, name: 'Message' },
              { icon: IconTable, name: 'Table' },
              { icon: IconChartBar, name: 'Chart' },
              { icon: IconCalendarEvent, name: 'Calendar' },
              { icon: IconSpeakerphone, name: 'Speaker' },
              { icon: IconBooks, name: 'Books' },
              { icon: IconSettings, name: 'Settings' },
              { icon: IconPlus, name: 'Plus' },
              { icon: IconDownload, name: 'Download' },
              { icon: IconTrash, name: 'Trash' },
              { icon: IconCheck, name: 'Check' },
              { icon: IconArrowLeft, name: 'ArrowLeft' },
            ].map(({ icon: Icon, name }) => (
              <div key={name} className="flex flex-col items-center gap-1.5 p-2 rounded-lg hover:bg-secondary transition-colors">
                <Icon className="size-5 text-foreground" stroke={1.75} />
                <span className="text-[10px] text-muted-foreground">{name}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <footer className="mt-16 pt-6 border-t border-border text-center text-xs text-muted-foreground pb-8">
          <p>Flint v2 Design System — ~35 tokens, 26 primitives, 5 button variants, 0 shadows on cards</p>
        </footer>
      </div>
    </div>
  )
}
