"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";

/* ── Color row helper ── */
function ColorRow({
  token,
  current,
  updated,
  notes,
}: {
  token: string;
  current: string;
  updated: string;
  notes?: string;
}) {
  const isNew = current === "(none)";
  const unchanged = current === updated;
  const showCurrentSwatch = !isNew && !current.startsWith("var(") && !current.startsWith("(");
  const showUpdatedSwatch = !updated.startsWith("var(") && !updated.startsWith("(");
  return (
    <tr className="border-b border-border last:border-b-0">
      <td className="py-2.5 px-3 text-xs font-mono text-foreground whitespace-nowrap">
        {token}
      </td>
      <td className="py-2.5 px-3">
        <div className="flex items-center gap-2">
          {showCurrentSwatch && (
            <span
              className="w-5 h-5 rounded border border-border flex-shrink-0"
              style={{ background: current }}
            />
          )}
          <code className="text-[11px] text-muted-foreground">{current}</code>
        </div>
      </td>
      <td className="py-2.5 px-3">
        <div className="flex items-center gap-2">
          {showUpdatedSwatch && (
            <span
              className="w-5 h-5 rounded border border-border flex-shrink-0"
              style={{ background: updated }}
            />
          )}
          <code className="text-[11px] text-muted-foreground">{updated}</code>
        </div>
      </td>
      <td className="py-2.5 px-3 text-[11px] text-muted-foreground">
        {isNew ? (
          <span className="text-accent font-medium">New token</span>
        ) : unchanged ? (
          <span className="text-green-600 dark:text-green-400 font-medium">No change</span>
        ) : (
          notes || <span className="text-primary font-medium">Changed</span>
        )}
      </td>
    </tr>
  );
}

function SectionTable({
  title,
  description,
  rows,
}: {
  title: string;
  description?: string;
  rows: { token: string; current: string; updated: string; notes?: string }[];
}) {
  return (
    <ShowcaseSection title={title} description={description}>
      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-border">
              <th className="py-2 px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Token
              </th>
              <th className="py-2 px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Current (Live App)
              </th>
              <th className="py-2 px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Updated (Brand Update)
              </th>
              <th className="py-2 px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <ColorRow key={row.token} {...row} />
            ))}
          </tbody>
        </table>
      </div>
    </ShowcaseSection>
  );
}

export default function ColorRemappingPage() {
  return (
    <ShowcaseLayout>
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          V1: Updating Styles
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Color Remapping
        </h1>
        <p className="text-muted-foreground text-lg">
          Every color token mapped from the current live Flint web app
          at <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">app.flintk12.com</code> (Mantine&nbsp;UI)
          to the updated design system
          at <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">flint-brand-update</code> (shadcn/ui).
          The &ldquo;Current&rdquo; column shows Mantine&rsquo;s <code className="text-sm bg-secondary px-1.5 py-0.5 rounded">--mantine-color-*</code> tokens
          and the &ldquo;Updated&rdquo; column shows our new CSS custom properties.
        </p>
      </div>

      {/* ═══ Brand Orange (Mantine → CSS Custom Property) ═══ */}
      <SectionTable
        title="Brand Orange"
        description="The primary brand color. Mantine uses a 10-step scale (0-9). The brand update consolidates to a tighter, purpose-driven scale with CSS custom properties."
        rows={[
          { token: "brandOrange-0", current: "#f7efeb", updated: "#FBDABB", notes: "Collapsed — lightest tint maps to --ui-orange-100" },
          { token: "brandOrange-1", current: "#ffdccd", updated: "#FBDABB", notes: "Maps to --ui-orange-100" },
          { token: "brandOrange-2", current: "#ffb89b", updated: "#FBDABB", notes: "Collapsed into 100 step" },
          { token: "brandOrange-3", current: "#fe9166", updated: "#FBDABB", notes: "Collapsed into 100 step" },
          { token: "brandOrange-4", current: "#fc7138", updated: "#E84530", notes: "Collapsed into hover step" },
          { token: "brandOrange-5", current: "#fc5c1b", updated: "#E84530", notes: "Maps to --ui-orange-hover (= --brand-orange)" },
          { token: "brandOrange-6 (filled)", current: "#fd500b", updated: "#D4431A", notes: "Maps to --ui-orange (muted for daily UI)" },
          { token: "brandOrange-7", current: "#e24100", updated: "#7C2D12", notes: "Collapsed into 900 step" },
          { token: "brandOrange-8", current: "#ca3700", updated: "#7C2D12", notes: "Collapsed into 900 step" },
          { token: "brandOrange-9", current: "#b02c00", updated: "#7C2D12", notes: "Maps to --ui-orange-900" },
        ]}
      />

      {/* ═══ Flint Gray (Mantine) → UI Gray (Brand Update) ═══ */}
      <SectionTable
        title="Flint Gray Scale"
        description="Mantine's custom 'flint' gray is a cool neutral. The brand update shifts to warm French grays that pair with cream/peach surfaces."
        rows={[
          { token: "flint-0", current: "#f5f5f5", updated: "#FAF8F5", notes: "Maps to --ui-gray-50 (warm French gray)" },
          { token: "flint-1", current: "#e8e8e8", updated: "#F1ECE6", notes: "Maps to --ui-gray-100" },
          { token: "flint-2", current: "#cecece", updated: "#DFD9D1", notes: "Maps to --ui-gray-200" },
          { token: "flint-3", current: "#b3b3b3", updated: "#C0B9AE", notes: "Maps to --ui-gray-300" },
          { token: "flint-4", current: "#9b9b9b", updated: "#9B9488", notes: "Maps to --ui-gray-400" },
          { token: "flint-5", current: "#8d8d8d", updated: "#9B9488", notes: "Collapsed into 400" },
          { token: "flint-6 (filled)", current: "#858585", updated: "#756F63", notes: "Maps to --ui-gray-500" },
          { token: "flint-7", current: "#737373", updated: "#524C42", notes: "Maps to --ui-gray-600" },
          { token: "flint-8", current: "#666666", updated: "#342F28", notes: "Maps to --ui-gray-700" },
          { token: "flint-9", current: "#595855", updated: "#342F28", notes: "Collapsed into 700" },
        ]}
      />

      {/* ═══ Mantine Primary Blue → UI Blue/Indigo ═══ */}
      <SectionTable
        title="Mantine Blue → Indigo"
        description="The live app uses Mantine's default blue (#228be6) for primary actions, links, and focused states. The brand update shifts to indigo (#5658F1) for a richer, more distinctive accent."
        rows={[
          { token: "blue-0 (light bg)", current: "#e7f5ff", updated: "#E0E0FC", notes: "Sky tint → indigo tint (--ui-blue-100)" },
          { token: "blue-1", current: "#d0ebff", updated: "#E0E0FC", notes: "Collapsed" },
          { token: "blue-6 (filled)", current: "#228be6", updated: "#5658F1", notes: "Primary blue → indigo (--ui-blue)" },
          { token: "blue-7 (filled-hover)", current: "#1c7ed6", updated: "#8384F5", notes: "Maps to --ui-blue-hover" },
          { token: "blue-9", current: "#1864ab", updated: "#3638C1", notes: "Maps to --ui-blue-900" },
        ]}
      />

      {/* ═══ Semantic Colors ═══ */}
      <SectionTable
        title="Semantic / Functional Colors"
        description="Colors used for success, error, warning, and info states. The live app relies on Mantine defaults; the brand update uses explicit CSS custom properties."
        rows={[
          { token: "red-6 (error)", current: "#fa5252", updated: "#BE123C", notes: "Maps to --ui-red (darker, more serious)" },
          { token: "red-7 (error hover)", current: "#f03e3e", updated: "#E11D48", notes: "Maps to --ui-red-hover" },
          { token: "red-1 (error bg)", current: "#ffe3e3", updated: "#FECDD3", notes: "Maps to --ui-red-100" },
          { token: "red-9 (error dark)", current: "#c92a2a", updated: "#881337", notes: "Maps to --ui-red-900" },
          { token: "green-6 (success)", current: "#40c057", updated: "#047857", notes: "Maps to --ui-green (deeper)" },
          { token: "green-7 (success hover)", current: "#37b24d", updated: "#10B981", notes: "Maps to --ui-green-hover" },
          { token: "green-1 (success bg)", current: "#d3f9d8", updated: "#D1FAE5", notes: "Maps to --ui-green-100" },
          { token: "green-9 (success dark)", current: "#2b8a3e", updated: "#016450", notes: "Maps to --ui-green-900" },
          { token: "yellow-6 (warning)", current: "#fab005", updated: "#F2C94C", notes: "Maps to --sparky (dual-purpose)" },
        ]}
      />

      {/* ═══ Subject Category Colors ═══ */}
      <SectionTable
        title="Subject Category Colors"
        description="Each subject on the library page has a unique pastel background. These map to the new learning pastel tokens."
        rows={[
          { token: "Math bg", current: "rgba(248,231,228,1)", updated: "#F9D5E5", notes: "Maps to --learning-peach" },
          { token: "Math icon", current: "#CE604D", updated: "#D4431A", notes: "Maps to --ui-orange" },
          { token: "English bg", current: "rgba(251,237,231,1)", updated: "#F9D5E5", notes: "Maps to --learning-peach" },
          { token: "English icon", current: "#E28A5E", updated: "#ED8B64", notes: "Maps to --ui-orange-300" },
          { token: "Social Studies bg", current: "rgba(252,244,233,1)", updated: "#DCEDC8", notes: "Maps to --learning-green" },
          { token: "Social Studies icon", current: "#E9B36B", updated: "#F2C94C", notes: "Maps to --sparky" },
          { token: "Science bg", current: "rgba(248,247,234,1)", updated: "#DCEDC8", notes: "Maps to --learning-green" },
          { token: "Science icon", current: "#D1C876", updated: "#047857", notes: "Maps to --ui-green" },
          { token: "Comp Sci bg", current: "rgba(243,247,239,1)", updated: "#E0F7F7", notes: "Maps to --learning-blue" },
          { token: "Comp Sci icon", current: "#AFCB93", updated: "#5658F1", notes: "Maps to --ui-blue (indigo)" },
          { token: "World Lang bg", current: "rgba(239,244,246,1)", updated: "#E0F7F7", notes: "Maps to --learning-blue" },
          { token: "World Lang icon", current: "#93B5C1", updated: "#5658F1", notes: "Maps to --ui-blue (indigo)" },
          { token: "Arts bg", current: "rgba(242,237,245,1)", updated: "#E8EEFF", notes: "Maps to --learning-lavender" },
          { token: "Arts icon", current: "#A784BB", updated: "#6366F1", notes: "Maps to --ui-violet" },
          { token: "Phys Ed bg", current: "rgba(251,228,226,1)", updated: "#F2B8D6", notes: "Maps to --learning-mauve" },
          { token: "Phys Ed icon", current: "#E74C3C", updated: "#E11D48", notes: "Maps to --ui-red-hover" },
        ]}
      />

      {/* ═══ Surface & Background ═══ */}
      <SectionTable
        title="Surfaces & Backgrounds"
        description="The live app uses white backgrounds with Mantine defaults. The brand update introduces warm cream surfaces and explicit semantic tokens."
        rows={[
          { token: "body background", current: "#FFFFFF", updated: "#FFFCF9", notes: "Maps to --background (warm off-white)" },
          { token: "card background", current: "#FFFFFF", updated: "#FFFFFF", notes: "Maps to --card (stays white)" },
          { token: "sidebar background", current: "#FFFFFF", updated: "var(--brand-cream)", notes: "Maps to --sidebar (#FFF8F0)" },
          { token: "input background", current: "#FFFFFF", updated: "var(--brand-white)", notes: "Maps to --input-background" },
          { token: "muted background", current: "var(--mantine-color-gray-0)", updated: "#FFF8F0", notes: "Maps to --muted" },
          { token: "secondary background", current: "var(--mantine-color-gray-1)", updated: "#FFF0E0", notes: "Maps to --secondary (warm cream)" },
          { token: "hero blue tint", current: "#e7f5ff", updated: "#FFF3ED", notes: "Blue tint → warm orange tint" },
          { token: "chat bubble (Sparky)", current: "#EBF7FA", updated: "#E8EEFF", notes: "Light blue → indigo tint" },
        ]}
      />

      {/* ═══ Text Colors ═══ */}
      <SectionTable
        title="Text Colors"
        description="The live app uses Mantine's default dark (#212529 / gray-9) and gray-6 for muted text. The brand update uses a warm near-black and warm brown."
        rows={[
          { token: "body text (dark)", current: "#212529", updated: "#160D0E", notes: "Maps to --foreground (warm near-black)" },
          { token: "muted text", current: "#868e96", updated: "#5A5347", notes: "Maps to --muted-foreground (--brand-brown)" },
          { token: "placeholder text", current: "#adb5bd", updated: "#9B9488", notes: "Maps to --ui-gray-400" },
          { token: "label text", current: "#212529", updated: "#160D0E", notes: "Same as foreground" },
          { token: "link / accent text", current: "#228be6", updated: "#5658F1", notes: "Blue → indigo (--ui-blue)" },
          { token: "link hover text", current: "#1c7ed6", updated: "#8384F5", notes: "Maps to --ui-blue-hover" },
          { token: "error text", current: "#fa5252", updated: "#BE123C", notes: "Maps to --ui-red" },
          { token: "success text", current: "#40c057", updated: "#047857", notes: "Maps to --ui-green" },
        ]}
      />

      {/* ═══ Borders & Shadows ═══ */}
      <SectionTable
        title="Borders & Shadows"
        description="The live app uses Mantine's default border (#dee2e6 / gray-3). The brand update uses a warmer, subtler border."
        rows={[
          { token: "default border", current: "#dee2e6", updated: "rgba(60, 50, 38, 0.10)", notes: "Maps to --border (warm-tinted subtle)" },
          { token: "input border", current: "#ced4da", updated: "var(--dark-cream)", notes: "Maps to --input-border (#F5D5B8)" },
          { token: "divider", current: "#dee2e6", updated: "rgba(60, 50, 38, 0.10)", notes: "Same as --border" },
          { token: "card shadow", current: "0 1px 3px rgba(0,0,0,.05)", updated: "0 1px 3px rgba(0,0,0,.04)", notes: "Subtler" },
          { token: "category icon shadow", current: "multi-layer subtle", updated: "0 1px 2px rgba(0,0,0,.06)", notes: "Simplified" },
          { token: "focus ring", current: "#228be6 (blue outline)", updated: "#5658F1 (indigo ring)", notes: "Matches accent shift" },
        ]}
      />

      {/* ═══ New Tokens ═══ */}
      <SectionTable
        title="New Tokens (Brand Update Only)"
        description="Tokens introduced in the brand update that have no equivalent in the current live app."
        rows={[
          { token: "--brand-orange", current: "(none)", updated: "#E84530", notes: "Explicit brand orange" },
          { token: "--brand-cream", current: "(none)", updated: "#FFF8F0", notes: "Warm cream surface" },
          { token: "--brand-dark", current: "(none)", updated: "#160D0E", notes: "Warm near-black (primary)" },
          { token: "--dark-cream", current: "(none)", updated: "#F5D5B8", notes: "Sidebar/surface border" },
          { token: "--brand-gradient", current: "(none)", updated: "linear-gradient(135deg, #E84530 0%, #E11D48 50%, #6366F1 100%)", notes: "Brand gradient (orange→red→violet)" },
          { token: "--sparky", current: "(none)", updated: "#F2C94C", notes: "Sparky AI identity yellow" },
          { token: "--sparky-100", current: "(none)", updated: "rgba(242,201,76,.15)", notes: "Sparky surface tint" },
          { token: "--ui-violet", current: "(none)", updated: "#6366F1", notes: "Student identity / accent" },
          { token: "--ui-magenta", current: "(none)", updated: "#551451", notes: "Deep magenta-purple (marketing identity)" },
          { token: "--ui-gold", current: "(none)", updated: "#FDB500", notes: "Marketing gold (from flintk12.com homepage)" },
          { token: "--ui-gold-900", current: "(none)", updated: "#8D6400", notes: "Gold dark variant (score utilities)" },
          { token: "--learning-peach", current: "(none)", updated: "#F9D5E5", notes: "Activity card pastel" },
          { token: "--learning-blue", current: "(none)", updated: "#E0F7F7", notes: "Activity card pastel" },
          { token: "--learning-green", current: "(none)", updated: "#DCEDC8", notes: "Activity card pastel" },
          { token: "--learning-mauve", current: "(none)", updated: "#F2B8D6", notes: "Activity card pastel" },
          { token: "--learning-lavender", current: "(none)", updated: "#E8EEFF", notes: "Activity card pastel" },
          { token: "--learning-buttercup", current: "(none)", updated: "#D4F5F5", notes: "Activity card pastel" },
        ]}
      />

      {/* ═══ Dark Mode ═══ */}
      <SectionTable
        title="Dark Mode"
        description="The live app supports Mantine dark mode with cool-toned dark surfaces. The brand update uses warm dark mode — deep reds and browns, not cold/blue."
        rows={[
          { token: "dark body bg", current: "#1a1b1e", updated: "#160D0E", notes: "Cool gray → warm near-black" },
          { token: "dark card bg", current: "#25262b", updated: "#2E1614", notes: "Cool → warm deep brown" },
          { token: "dark sidebar bg", current: "#1a1b1e", updated: "#160D0E", notes: "Matches body" },
          { token: "dark text", current: "#c1c2c5", updated: "var(--brand-cream)", notes: "Gray → warm cream (#FFF8F0)" },
          { token: "dark muted text", current: "#909296", updated: "#C8B8A9", notes: "Cool gray → warm muted" },
          { token: "dark border", current: "#373a40", updated: "rgba(255,255,255,.08)", notes: "Subtler, warm" },
          { token: "dark orange (primary)", current: "#fd500b", updated: "#DD5A35", notes: "Lighter for AA contrast" },
          { token: "dark blue (accent)", current: "#228be6", updated: "#7E80F5", notes: "Indigo lightened for AA contrast (--ui-blue dark)" },
          { token: "dark secondary", current: "#2c2e33", updated: "#3D2420", notes: "Cool → deep warm brown" },
          { token: "dark muted bg", current: "#25262b", updated: "#331C18", notes: "Cool → warm muted" },
        ]}
      />
    </ShowcaseLayout>
  );
}
