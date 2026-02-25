/**
 * @migration SettingsLayout
 * @replaces Mantine Tabs (route-based tab navigation within Settings)
 * @changes
 *   - Mantine Tabs / Tabs.List / Tabs.Tab → settings-specific sidebar (SettingsSidebar)
 *   - Tab navigation moved to the sidebar (replaces main sidebar on /settings/* routes)
 *   - Active tab indicator: bg-secondary in sidebar nav item via cn() + pathname match
 *   - Top breadcrumb bar shows: Home > Settings & members > [active tab]
 *   - Layout simply renders children — sidebar + top bar are handled by AppShell
 * @tokens
 *   - bg-sidebar for settings sidebar surface
 *   - bg-secondary for active nav item highlight
 */

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
