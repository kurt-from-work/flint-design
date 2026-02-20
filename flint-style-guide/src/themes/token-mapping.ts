/**
 * Mantine → Flint Token Mapping
 * Comprehensive mapping table for engineering reference
 */

export type TokenCategory =
  | 'color'
  | 'typography'
  | 'spacing'
  | 'radius'
  | 'shadow'
  | 'layout'

export interface TokenMapping {
  category: TokenCategory
  mantineVar: string
  label: string
  currentValue: string
  flintLightValue: string
  flintDarkValue: string
  notes?: string
}

export const tokenMappings: TokenMapping[] = [
  // ─── Colors: Surfaces ───
  {
    category: 'color',
    mantineVar: '--mantine-color-body',
    label: 'Body / Desk',
    currentValue: '#ffffff',
    flintLightValue: '#FAF5F0',
    flintDarkValue: '#382B2D',
    notes: 'Main page background — "desk" in Flint terminology',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-white',
    label: 'Paper / Card BG',
    currentValue: '#ffffff',
    flintLightValue: '#FBF5F1',
    flintDarkValue: '#1D1B1B',
    notes: 'Card/panel surfaces — warm parchment "paper" in Flint',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-dark-9',
    label: 'Chalkboard',
    currentValue: '#212529',
    flintLightValue: '#17090E',
    flintDarkValue: '#FAF5F0',
    notes: 'Darkest surface — inverts in dark mode',
  },

  // ─── Colors: Text ───
  {
    category: 'color',
    mantineVar: '--mantine-color-text',
    label: 'Text Primary',
    currentValue: '#000000',
    flintLightValue: '#201515',
    flintDarkValue: '#F0EBE6',
    notes: 'Main body text color — production uses pure black',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-dimmed',
    label: 'Text Secondary',
    currentValue: '#868e96',
    flintLightValue: '#5A4E4E',
    flintDarkValue: '#B8B0B0',
    notes: 'Secondary / supporting text — WCAG AAA: 7:1+ on all surfaces',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-placeholder',
    label: 'Text Muted / Placeholder',
    currentValue: '#adb5bd',
    flintLightValue: '#5E5252',
    flintDarkValue: '#BAB1B1',
    notes: 'Placeholder text and muted labels — WCAG AAA: 7.49:1 on paper, 6.91:1 on desk',
  },

  // ─── Colors: Primary (Interaction) ───
  {
    category: 'color',
    mantineVar: '--mantine-primary-color-filled',
    label: 'Primary',
    currentValue: '#228be6',
    flintLightValue: '#201515',
    flintDarkValue: '#F0EBE6',
    notes: 'Primary interaction color — Flint uses dark neutral (light) / warm cream (dark)',
  },
  {
    category: 'color',
    mantineVar: '--mantine-primary-color-filled-hover',
    label: 'Primary Hover',
    currentValue: '#1c7ed6',
    flintLightValue: '#3A2A2A',
    flintDarkValue: '#D6CFC8',
    notes: 'Primary hover state',
  },
  {
    category: 'color',
    mantineVar: '--mantine-primary-color-light',
    label: 'Primary Light BG',
    currentValue: 'rgba(34, 139, 230, 0.1)',
    flintLightValue: 'rgba(32, 21, 21, 0.06)',
    flintDarkValue: 'rgba(240, 235, 230, 0.1)',
    notes: 'Light primary tint for backgrounds',
  },

  // ─── Colors: Brand Accent (CTA) ───
  {
    category: 'color',
    mantineVar: '--mantine-color-flintOrange-5',
    label: 'Accent (Brand CTA)',
    currentValue: 'N/A (blue primary)',
    flintLightValue: '#8C2F09',
    flintDarkValue: '#FF8040',
    notes: 'Reserved for high-impact CTAs — WCAG AAA: light uses deep rust w/ white text (8.31:1), dark uses vibrant orange w/ dark text via variantColorResolver (7.13:1)',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-flintOrange-6',
    label: 'Accent Hover',
    currentValue: 'N/A',
    flintLightValue: '#7C2908',
    flintDarkValue: '#FF9058',
    notes: 'Accent CTA hover state — WCAG AAA compliant',
  },

  // ─── Colors: Borders ───
  {
    category: 'color',
    mantineVar: '--mantine-color-default-border',
    label: 'Border Default (Functional)',
    currentValue: '#ced4da',
    flintLightValue: '#928578',
    flintDarkValue: '#857B79',
    notes: 'Functional border — WCAG 1.4.11: 3:1+ on all surfaces (3:1 UI — no AAA level). borderLight kept for decorative use only.',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-gray-3',
    label: 'Border Light',
    currentValue: '#dee2e6',
    flintLightValue: '#F0EBE4',
    flintDarkValue: '#3A3230',
    notes: 'Lighter border color',
  },
  {
    category: 'color',
    mantineVar: '--mantine-color-default-hover',
    label: 'Hover BG',
    currentValue: '#f8f9fa',
    flintLightValue: 'rgba(0, 0, 0, 0.04)',
    flintDarkValue: 'rgba(255, 255, 255, 0.05)',
    notes: 'Background on hover',
  },

  // ─── Colors: Sidebar ───
  {
    category: 'color',
    mantineVar: 'custom (sidebar bg)',
    label: 'Sidebar BG',
    currentValue: '#ffffff',
    flintLightValue: '#FFF6EC',
    flintDarkValue: '#1A1614',
    notes: 'Sidebar panel background — production is white',
  },
  {
    category: 'color',
    mantineVar: 'custom (sidebar border)',
    label: 'Sidebar Border',
    currentValue: '#dee2e6',
    flintLightValue: '#937F5E',
    flintDarkValue: '#756966',
    notes: 'Sidebar right border — WCAG 1.4.11: 3:1+ on sidebar bg',
  },

  // ─── Typography ───
  {
    category: 'typography',
    mantineVar: '--mantine-font-family',
    label: 'Body Font',
    currentValue: '-apple-system, BlinkMacSystemFont, …',
    flintLightValue: "'Inter', system-ui, sans-serif",
    flintDarkValue: "'Inter', system-ui, sans-serif",
    notes: 'Inter loaded as custom webfont in Flint',
  },
  {
    category: 'typography',
    mantineVar: '--mantine-font-family-headings',
    label: 'Heading Font',
    currentValue: '-apple-system, BlinkMacSystemFont, …',
    flintLightValue: "'GT Super Display', Georgia, serif",
    flintDarkValue: "'GT Super Display', Georgia, serif",
    notes: 'Custom serif display font for headings in Flint',
  },

  // ─── Spacing ───
  {
    category: 'spacing',
    mantineVar: '--mantine-spacing-xs',
    label: 'Spacing XS',
    currentValue: '10px',
    flintLightValue: '4px',
    flintDarkValue: '4px',
    notes: 'Tighter base spacing in Flint',
  },
  {
    category: 'spacing',
    mantineVar: '--mantine-spacing-sm',
    label: 'Spacing SM',
    currentValue: '12px',
    flintLightValue: '8px',
    flintDarkValue: '8px',
  },
  {
    category: 'spacing',
    mantineVar: '--mantine-spacing-md',
    label: 'Spacing MD',
    currentValue: '16px',
    flintLightValue: '16px',
    flintDarkValue: '16px',
  },
  {
    category: 'spacing',
    mantineVar: '--mantine-spacing-lg',
    label: 'Spacing LG',
    currentValue: '20px',
    flintLightValue: '24px',
    flintDarkValue: '24px',
  },
  {
    category: 'spacing',
    mantineVar: '--mantine-spacing-xl',
    label: 'Spacing XL',
    currentValue: '32px',
    flintLightValue: '32px',
    flintDarkValue: '32px',
  },

  // ─── Radius ───
  {
    category: 'radius',
    mantineVar: '--mantine-radius-default',
    label: 'Default Radius',
    currentValue: '4px (sm)',
    flintLightValue: '8px (md)',
    flintDarkValue: '8px (md)',
    notes: 'Flint uses rounder corners by default',
  },
  {
    category: 'radius',
    mantineVar: '--mantine-radius-xs',
    label: 'Radius XS',
    currentValue: '2px',
    flintLightValue: '4px',
    flintDarkValue: '4px',
  },
  {
    category: 'radius',
    mantineVar: '--mantine-radius-sm',
    label: 'Radius SM',
    currentValue: '4px',
    flintLightValue: '4px',
    flintDarkValue: '4px',
  },
  {
    category: 'radius',
    mantineVar: '--mantine-radius-md',
    label: 'Radius MD',
    currentValue: '8px',
    flintLightValue: '8px',
    flintDarkValue: '8px',
  },
  {
    category: 'radius',
    mantineVar: '--mantine-radius-lg',
    label: 'Radius LG',
    currentValue: '16px',
    flintLightValue: '12px',
    flintDarkValue: '12px',
  },
  {
    category: 'radius',
    mantineVar: '--mantine-radius-xl',
    label: 'Radius XL',
    currentValue: '32px',
    flintLightValue: '16px',
    flintDarkValue: '16px',
  },

  // ─── Shadows ───
  {
    category: 'shadow',
    mantineVar: '--mantine-shadow-sm',
    label: 'Shadow SM',
    currentValue: '0 1px 3px rgba(0,0,0,0.05), …',
    flintLightValue: '0 1px 2px rgba(0,0,0,0.05)',
    flintDarkValue: '0 1px 2px rgba(0,0,0,0.2)',
    notes: 'Flint uses simpler, lighter shadows',
  },
  {
    category: 'shadow',
    mantineVar: '--mantine-shadow-md',
    label: 'Shadow MD',
    currentValue: '0 1px 3px rgba(0,0,0,0.05), …',
    flintLightValue: '0 4px 6px rgba(0,0,0,0.07)',
    flintDarkValue: '0 4px 6px rgba(0,0,0,0.25)',
  },
  {
    category: 'shadow',
    mantineVar: '--mantine-shadow-lg',
    label: 'Shadow LG',
    currentValue: '0 1px 3px rgba(0,0,0,0.05), …',
    flintLightValue: '0 10px 15px rgba(0,0,0,0.1)',
    flintDarkValue: '0 10px 15px rgba(0,0,0,0.3)',
  },

  // ─── Layout ───
  {
    category: 'layout',
    mantineVar: 'custom (sidebar width)',
    label: 'Sidebar Expanded',
    currentValue: '250px',
    flintLightValue: '231px',
    flintDarkValue: '231px',
  },
  {
    category: 'layout',
    mantineVar: 'custom (sidebar collapsed)',
    label: 'Sidebar Collapsed',
    currentValue: '60px',
    flintLightValue: '56px',
    flintDarkValue: '56px',
  },
  {
    category: 'layout',
    mantineVar: 'custom (content max)',
    label: 'Content Max Width',
    currentValue: '1200px',
    flintLightValue: '1200px',
    flintDarkValue: '1200px',
  },
]
