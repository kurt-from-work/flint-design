"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import {
  IconEye,
  IconEar,
  IconHandStop,
  IconBrain,
  IconKeyboard,
  IconDeviceDesktop,
  IconSun,
  IconTypography,
  IconPointer,
  IconPhoto,
  IconPlayerPlay,
  IconGlobe,
  IconShieldCheck,
  IconBabyCarriage,
  IconScale,
  IconFileCheck,
  IconCircleCheck,
  IconAlertTriangle,
  IconCircleX,
  IconUsers,
  IconLock,
  IconGauge,
  IconPalette,
} from "@tabler/icons-react";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const principles = [
  {
    title: "Build Consistent Experiences",
    description:
      "Use design system components as the foundation \u2014 they include built-in keyboard support and ARIA attributes. Maintain consistent patterns across pages to reduce cognitive load.",
    icon: IconDeviceDesktop,
  },
  {
    title: "Keep Language Simple",
    description:
      "Write concise, plain-language content. Target a reading level appropriate for your audience (ages 8\u201318 in K\u201312). Avoid jargon, metaphors, and non-literal phrases.",
    icon: IconTypography,
  },
  {
    title: "Be Inclusive",
    description:
      "Apply inclusive language throughout design and copy. Avoid assumptions about abilities, devices, or connectivity. Consider permanent, temporary, and situational disabilities.",
    icon: IconUsers,
  },
  {
    title: "Give People Control",
    description:
      "Allow reflow across screen sizes. Let users adjust scale, contrast, and colors. Respect the prefers-reduced-motion media query. Notify users before high-impact changes.",
    icon: IconHandStop,
  },
  {
    title: "Provide Text Alternatives",
    description:
      "Use visible, accessible labels for all controls. Write concise alt text for images and diagrams. Provide captions and transcripts for video and audio content.",
    icon: IconPhoto,
  },
  {
    title: "Ensure Color Is Accessible",
    description:
      "Never use color alone to convey meaning. Maintain a 4.5:1 contrast ratio for regular text and 3:1 for large text, icons, and UI components.",
    icon: IconPalette,
  },
  {
    title: "Use Semantic HTML",
    description:
      "Use elements like <header>, <nav>, <main>, and <footer> instead of generic <div>. Proper semantics give assistive technology the structure they need.",
    icon: IconGlobe,
  },
];

const disabilities = [
  {
    category: "Visual",
    icon: IconEye,
    permanent: "Blindness, low vision, color blindness",
    temporary: "Eye surgery recovery, migraine",
    situational: "Bright sunlight, lost glasses",
    guidelines: [
      "Provide descriptive alt text for all meaningful images",
      "Maintain WCAG AA contrast ratios (4.5:1 text, 3:1 UI)",
      "Never rely on color alone to communicate status",
      "Support browser zoom up to 200% without loss of content",
      "Use relative units (rem, em) instead of fixed px for text",
    ],
  },
  {
    category: "Auditory",
    icon: IconEar,
    permanent: "Deafness, hard of hearing",
    temporary: "Ear infection, tinnitus",
    situational: "Noisy classroom, public transport",
    guidelines: [
      "Provide synchronized captions for all video content",
      "Offer transcripts for audio-only content",
      "Don\u2019t rely on sound alone for alerts or notifications",
      "Use visual indicators alongside audio cues",
    ],
  },
  {
    category: "Motor / Mobility",
    icon: IconHandStop,
    permanent: "Cerebral palsy, paralysis, tremors",
    temporary: "Broken arm, RSI",
    situational: "Holding a child, using a touchscreen on a bus",
    guidelines: [
      "Ensure full keyboard navigability for all interactions",
      "Use touch targets of at least 44\u00d744px (48\u00d748px recommended)",
      "Avoid interactions that require precise mouse movement",
      "Provide visible focus indicators on all interactive elements",
      "Support standard keyboard shortcuts (Tab, Enter, Escape, Arrow keys)",
    ],
  },
  {
    category: "Cognitive",
    icon: IconBrain,
    permanent: "Dyslexia, ADHD, autism, intellectual disability",
    temporary: "Stress, fatigue, anxiety",
    situational: "Second language, unfamiliar interface, busy environment",
    guidelines: [
      "Break content into short, scannable chunks with clear headings",
      "Use consistent navigation and predictable layouts",
      "Avoid time limits or provide generous extensions",
      "Reduce visual clutter and unnecessary motion",
      "Provide clear error messages with specific recovery steps",
      "Use age-appropriate language (especially important in K\u201312)",
    ],
  },
];

const contrastExamples = [
  { label: "Regular text", ratio: "4.5 : 1", level: "AA", size: "< 18px / < 14px bold" },
  { label: "Large text", ratio: "3 : 1", level: "AA", size: "\u2265 18px / \u2265 14px bold" },
  { label: "UI components & icons", ratio: "3 : 1", level: "AA", size: "Interactive elements" },
  { label: "Enhanced (AAA)", ratio: "7 : 1", level: "AAA", size: "All text (aspirational)" },
];

const keyboardPatterns = [
  { key: "Tab", action: "Move focus to the next interactive element" },
  { key: "Shift + Tab", action: "Move focus to the previous interactive element" },
  { key: "Enter / Space", action: "Activate the focused button or link" },
  { key: "Escape", action: "Close the current overlay (dialog, popover, sheet)" },
  { key: "Arrow keys", action: "Navigate within a group (tabs, radio, menu items)" },
  { key: "Home / End", action: "Jump to first / last item in a list or menu" },
];

const ariaPatterns = [
  {
    pattern: "aria-label",
    usage: "Provide an accessible name when no visible text label exists",
    example: '<Button aria-label="Close dialog">',
  },
  {
    pattern: "aria-labelledby",
    usage: "Reference a visible heading as the accessible name",
    example: '<Dialog aria-labelledby="dialog-title">',
  },
  {
    pattern: "aria-describedby",
    usage: "Link a description to an element for additional context",
    example: '<Input aria-describedby="email-hint" />',
  },
  {
    pattern: "aria-live",
    usage: "Announce dynamic content updates to screen readers",
    example: '<div aria-live="polite">{statusMessage}</div>',
  },
  {
    pattern: "aria-expanded",
    usage: "Indicate whether a collapsible section is open or closed",
    example: '<Button aria-expanded={open}>',
  },
  {
    pattern: "role",
    usage: "Override or add semantic meaning to an element",
    example: '<div role="alert">Error: required field</div>',
  },
];

const complianceFrameworks = [
  {
    name: "WCAG 2.1 Level AA",
    scope: "Global web accessibility standard",
    description:
      "The Web Content Accessibility Guidelines define how to make web content perceivable, operable, understandable, and robust. WCAG 2.1 AA is the baseline for Flint.",
    deadline: "Ongoing",
  },
  {
    name: "ADA Title II",
    scope: "U.S. public schools and government",
    description:
      "The DOJ\u2019s 2024 rule requires public school websites and apps to meet WCAG 2.1 AA. Larger districts must comply by April 2026; smaller districts by April 2027.",
    deadline: "2026\u20132027",
  },
  {
    name: "Section 508",
    scope: "U.S. federal agencies and recipients",
    description:
      "Requires electronic and information technology used by federal agencies to be accessible. Schools receiving federal funding must also comply.",
    deadline: "Ongoing",
  },
  {
    name: "COPPA",
    scope: "U.S. children under 13",
    description:
      "The Children\u2019s Online Privacy Protection Act requires verifiable parental consent before collecting personal data from children. Updated rules effective June 2025 expand definitions to biometric identifiers and require opt-in consent.",
    deadline: "April 2026 (full compliance)",
  },
  {
    name: "FERPA",
    scope: "U.S. student education records",
    description:
      "The Family Educational Rights and Privacy Act protects student education records. Schools acting as consent agents for vendors must limit data use to educational purposes only.",
    deadline: "Ongoing",
  },
  {
    name: "GDPR (Age-Appropriate Design)",
    scope: "EU/UK children\u2019s data",
    description:
      "The UK\u2019s Age-Appropriate Design Code and EU Digital Services Act require privacy-by-default for minors, no dark patterns in consent flows, and minimized data collection. Children\u2019s accounts must default to private.",
    deadline: "Ongoing (updated 2025)",
  },
];

const coppaUiRequirements = [
  {
    title: "Age-Gating & Consent Flows",
    description:
      "Users under 13 must be routed to a parental consent flow before any personal data is collected. Design a clear branching onboarding that shows restricted functionality until verification completes.",
    doList: [
      "Route under-13 users to parent email verification",
      "Show a clear \u201climited mode\u201d vs \u201cfull-featured mode\u201d distinction",
      "Display what features require verification",
    ],
    dontList: [
      "Collect data before consent is verified",
      "Use dark patterns to encourage skipping consent",
      "Make age entry fields default to \u201cover 13\u201d",
    ],
  },
  {
    title: "Parent Control Dashboard",
    description:
      "Provide accessible interfaces where parents can review collected data, request deletion, and revoke consent. Deletion must propagate across all storage systems and vendors.",
    doList: [
      "Show what data is collected and why",
      "Provide one-click data deletion request",
      "Confirm deletion timelines clearly",
    ],
    dontList: [
      "Hide privacy controls in deep settings menus",
      "Require multiple steps to revoke consent",
      "Use technical jargon in the parent interface",
    ],
  },
  {
    title: "Minimized Data Collection",
    description:
      "Eliminate persistent identifiers (device IDs, advertising cookies) and precise geolocation in child-directed interfaces. Use aggregate analytics only.",
    doList: [
      "Show aggregate metrics (\u201c24 students completed\u201d)",
      "Use server-side event logging",
      "Display a visual indicator when voice/video is recording",
    ],
    dontList: [
      "Track individual behavioral patterns for profiling",
      "Use cross-app tracking or retargeting",
      "Display personalized advertising of any kind",
    ],
  },
  {
    title: "Data Retention Transparency",
    description:
      "Display how long collected data is stored. For school deployments, show retention periods and post-contract deletion timelines in admin dashboards.",
    doList: [
      "Show retention periods in account settings",
      "Label data purpose as \u201ceducational use only\u201d",
      "Provide admin-visible audit logs",
    ],
    dontList: [
      "Store data indefinitely without disclosure",
      "Reuse educational data for commercial purposes",
      "Hide sub-processor lists from administrators",
    ],
  },
];

const gdprDesignRequirements = [
  {
    title: "Privacy by Default",
    items: [
      "Children\u2019s accounts default to private \u2014 no public profiles or friend lists",
      "Cameras, microphones, and downloads disabled unless user opts in",
      "Location sharing off by default",
      "Minimal data collection at signup",
    ],
  },
  {
    title: "Transparent Consent UX",
    items: [
      "Consent language must be age-appropriate and jargon-free",
      "No nudging, manipulation, or dark patterns in consent flows",
      "Separate consent for each data processing purpose",
      "Easy, single-action withdrawal of consent",
    ],
  },
  {
    title: "Age-Appropriate Design",
    items: [
      "Tailor consent flows by geolocation (consent age varies 13\u201316 across EU)",
      "Present information in age-appropriate formats",
      "Provide child-friendly explanations of data practices",
      "Disable features that encourage excessive use (infinite scroll, auto-play)",
    ],
  },
];

const testingChecklist = [
  {
    category: "Keyboard",
    items: [
      "Tab through the entire page \u2014 every interactive element must be reachable",
      "Verify visible focus indicators appear on each focused element",
      "Confirm Escape closes all overlays (dialogs, popovers, sheets)",
      "Test arrow key navigation in menus, tabs, and radio groups",
    ],
  },
  {
    category: "Screen Reader",
    items: [
      "Test with VoiceOver (macOS/iOS) and NVDA or JAWS (Windows)",
      "Verify all images have descriptive alt text or are marked decorative",
      "Confirm form inputs have associated labels",
      "Check that dynamic content changes are announced via aria-live regions",
      "Verify page landmarks (header, nav, main, footer) are present",
    ],
  },
  {
    category: "Visual",
    items: [
      "Run Lighthouse or axe DevTools accessibility audit \u2014 target 0 violations",
      "Test all color combinations against WCAG AA contrast ratios",
      "Zoom to 200% \u2014 no content should be cut off or overlap",
      "Enable prefers-reduced-motion and verify animations are suppressed",
      "Test in high-contrast mode (Windows) and dark mode",
    ],
  },
  {
    category: "Content & Language",
    items: [
      "Verify reading level is appropriate for the target age group",
      "Check that error messages explain how to fix the problem",
      "Confirm no instructions rely solely on color, shape, or visual location",
      "Test with a language translation tool \u2014 content should still make sense",
    ],
  },
  {
    category: "Compliance",
    items: [
      "Verify parental consent flow works for under-13 users (COPPA)",
      "Confirm parent dashboard allows data review and deletion",
      "Check that no persistent identifiers are used without consent",
      "Validate default privacy settings are maximally restrictive (GDPR)",
      "Ensure admin audit logs capture all data access events (FERPA)",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function AccessibilityPage() {
  return (
    <ShowcaseLayout>
      {/* ── Hero ── */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Foundations
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Accessibility
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          When apps are accessible, the experience is better for everyone. Flint is
          committed to WCAG 2.1 AA compliance and privacy-first design that serves
          all students, teachers, and families \u2014 regardless of ability, device, or
          connectivity.
        </p>
      </div>

      {/* ── Guiding Principles ── */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-1">Guiding Principles</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Seven principles that guide every Flint interface.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-lg border bg-card p-5 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <Icon size={18} className="text-primary shrink-0" />
                  <h3 className="text-sm font-semibold">{p.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Disability Spectrum ── */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-1">
          Designing for the Disability Spectrum
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Disability is not binary. Everyone experiences permanent, temporary, or
          situational limitations. Designing for the full spectrum improves the
          experience for all users.
        </p>
        <div className="space-y-6">
          {disabilities.map((d) => {
            const Icon = d.icon;
            return (
              <div key={d.category} className="rounded-lg border bg-card overflow-hidden">
                <div className="p-5 pb-3">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon size={18} className="text-primary" />
                    <h3 className="font-semibold">{d.category}</h3>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-3 text-sm mb-4">
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Permanent
                      </span>
                      <p className="mt-0.5">{d.permanent}</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Temporary
                      </span>
                      <p className="mt-0.5">{d.temporary}</p>
                    </div>
                    <div>
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Situational
                      </span>
                      <p className="mt-0.5">{d.situational}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-muted/40 border-t px-5 py-4">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Design Guidelines
                  </p>
                  <ul className="space-y-1">
                    {d.guidelines.map((g, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <IconCircleCheck stroke={1.75}
                          size={14}
                          className="text-primary mt-0.5 shrink-0"
                        />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Color & Contrast ── */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-1">Color &amp; Contrast</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Color should never be the sole means of conveying information. All text
          and interactive elements must meet minimum contrast ratios.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-4 font-medium">Element</th>
                <th className="py-2 pr-4 font-medium">Min Ratio</th>
                <th className="py-2 pr-4 font-medium">Level</th>
                <th className="py-2 font-medium">Applies To</th>
              </tr>
            </thead>
            <tbody>
              {contrastExamples.map((c) => (
                <tr key={c.label} className="border-b last:border-0">
                  <td className="py-2.5 pr-4 font-medium">{c.label}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{c.ratio}</td>
                  <td className="py-2.5 pr-4">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        c.level === "AAA"
                          ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                          : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                      }`}
                    >
                      {c.level}
                    </span>
                  </td>
                  <td className="py-2.5 text-muted-foreground">{c.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-lg border bg-muted/40 p-4">
          <p className="text-sm text-muted-foreground">
            <strong>Tip:</strong> Use the{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
              Color
            </code>{" "}
            foundations page to verify every token in light and dark mode. Pair
            status colors (error red, success green) with icons or text labels so
            color-blind users receive the same information.
          </p>
        </div>
      </section>

      {/* ── Keyboard Navigation ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconKeyboard stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">Keyboard Navigation</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Every interactive element must be operable with a keyboard alone. Flint
          components include built-in keyboard support via Radix Primitives.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-4 font-medium">Key</th>
                <th className="py-2 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {keyboardPatterns.map((k) => (
                <tr key={k.key} className="border-b last:border-0">
                  <td className="py-2.5 pr-4">
                    <kbd className="inline-flex items-center rounded border bg-muted px-2 py-0.5 text-xs font-mono">
                      {k.key}
                    </kbd>
                  </td>
                  <td className="py-2.5 text-muted-foreground">{k.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-lg border bg-muted/40 p-4 space-y-2">
          <p className="text-sm font-medium">Focus Management Rules</p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-primary mt-0.5 shrink-0" />
              Every focusable element must have a visible focus ring (at least 2px, contrast 3:1)
            </li>
            <li className="flex items-start gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-primary mt-0.5 shrink-0" />
              When a dialog opens, focus moves to the first interactive element inside
            </li>
            <li className="flex items-start gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-primary mt-0.5 shrink-0" />
              When a dialog closes, focus returns to the trigger element
            </li>
            <li className="flex items-start gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-primary mt-0.5 shrink-0" />
              Focus must be trapped inside modal overlays (dialog, alert dialog)
            </li>
            <li className="flex items-start gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-primary mt-0.5 shrink-0" />
              Skip-to-content links must be the first focusable element on each page
            </li>
          </ul>
        </div>
      </section>

      {/* ── ARIA Patterns ── */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-1">ARIA Patterns</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Use ARIA attributes to bridge gaps between visual UI and screen reader
          experience. Prefer semantic HTML first; add ARIA only when native
          semantics are insufficient.
        </p>
        <div className="space-y-3">
          {ariaPatterns.map((a) => (
            <div key={a.pattern} className="rounded-lg border bg-card p-4">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <code className="rounded bg-muted px-2 py-0.5 text-xs font-mono font-semibold">
                  {a.pattern}
                </code>
                <span className="text-sm text-muted-foreground">{a.usage}</span>
              </div>
              <pre className="mt-2 rounded bg-muted p-3 text-xs font-mono overflow-x-auto">
                {a.example}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* ── Motion & Animation ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconPlayerPlay stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">Motion &amp; Animation</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Animations should enhance understanding, not distract. Always respect
          user preferences.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border bg-card p-5 space-y-3">
            <h3 className="text-sm font-semibold">Do</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <IconCircleCheck stroke={1.75}size={14} className="text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                Wrap animations in a <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">prefers-reduced-motion</code> media query
              </li>
              <li className="flex items-start gap-2">
                <IconCircleCheck stroke={1.75}size={14} className="text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                Keep transitions under 200ms for UI feedback
              </li>
              <li className="flex items-start gap-2">
                <IconCircleCheck stroke={1.75}size={14} className="text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                Use animation to guide attention (e.g., toast slide-in)
              </li>
              <li className="flex items-start gap-2">
                <IconCircleCheck stroke={1.75}size={14} className="text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                Provide a static fallback when motion is disabled
              </li>
            </ul>
          </div>
          <div className="rounded-lg border bg-card p-5 space-y-3">
            <h3 className="text-sm font-semibold">Don&apos;t</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <IconCircleX stroke={1.75}size={14} className="text-destructive mt-0.5 shrink-0" />
                Use flashing or strobing content (seizure risk, WCAG 2.3.1)
              </li>
              <li className="flex items-start gap-2">
                <IconCircleX stroke={1.75}size={14} className="text-destructive mt-0.5 shrink-0" />
                Auto-play looping animations without a pause control
              </li>
              <li className="flex items-start gap-2">
                <IconCircleX stroke={1.75}size={14} className="text-destructive mt-0.5 shrink-0" />
                Use parallax scrolling that causes vestibular discomfort
              </li>
              <li className="flex items-start gap-2">
                <IconCircleX stroke={1.75}size={14} className="text-destructive mt-0.5 shrink-0" />
                Rely on animation alone to convey important state changes
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-4 rounded-lg border bg-muted/40 p-4">
          <p className="text-sm text-muted-foreground">
            <strong>Implementation:</strong> Tailwind&apos;s{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
              motion-safe:
            </code>{" "}
            and{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono">
              motion-reduce:
            </code>{" "}
            variants make it easy to conditionally apply animations. All Flint
            transitions use these variants by default.
          </p>
        </div>
      </section>

      {/* ── Forms & Inputs ── */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-1">Forms &amp; Inputs</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Accessible forms are critical in education \u2014 students interact with
          inputs constantly. Follow these patterns:
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border bg-card p-5 space-y-3">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <IconCircleCheck stroke={1.75}size={14} className="text-green-600 dark:text-green-400" />
              Required Patterns
            </h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>Every input must have an associated <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">&lt;Label&gt;</code> (visible, not placeholder-only)</li>
              <li>Required fields are marked with visible text, not color alone</li>
              <li>Error messages use <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">aria-describedby</code> to link to the input</li>
              <li>Error text explains what went wrong and how to fix it</li>
              <li>Group related fields with <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">fieldset</code> and <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">legend</code></li>
              <li>Autocomplete attributes are set for common fields (name, email)</li>
            </ul>
          </div>
          <div className="rounded-lg border bg-card p-5 space-y-3">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <IconAlertTriangle stroke={1.75}size={14} className="text-yellow-600 dark:text-yellow-400" />
              Common Mistakes
            </h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>Using placeholder text as the only label</li>
              <li>Showing errors only on form submission (show inline as user moves)</li>
              <li>Vague error messages like &ldquo;Invalid input&rdquo;</li>
              <li>Custom dropdowns that don&apos;t support keyboard navigation</li>
              <li>Disabling paste on password or OTP fields</li>
              <li>Time-limited forms without an extension mechanism</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Touch Targets ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconPointer stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">Touch Targets &amp; Sizing</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          K\u201312 students frequently use tablets and touchscreens. Large touch
          targets are essential for younger students and users with motor
          disabilities.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-4 font-medium">Target</th>
                <th className="py-2 pr-4 font-medium">Minimum</th>
                <th className="py-2 font-medium">Recommended</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-2.5 pr-4 font-medium">Buttons</td>
                <td className="py-2.5 pr-4 font-mono text-xs">44 \u00d7 44 px</td>
                <td className="py-2.5 font-mono text-xs">48 \u00d7 48 px</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium">Icon-only actions</td>
                <td className="py-2.5 pr-4 font-mono text-xs">44 \u00d7 44 px</td>
                <td className="py-2.5 font-mono text-xs">48 \u00d7 48 px</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium">Inline links</td>
                <td className="py-2.5 pr-4 font-mono text-xs">24px line height</td>
                <td className="py-2.5 font-mono text-xs">28px+ with padding</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-medium">Spacing between targets</td>
                <td className="py-2.5 pr-4 font-mono text-xs">8px gap</td>
                <td className="py-2.5 font-mono text-xs">12px+ gap</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          90% of U.S. K\u201312 schools now provide tablets or laptops to students.
          WCAG 2.2 specifically enhanced requirements for touch-screen devices and
          users with motor impairments.
        </p>
      </section>

      {/* ── Compliance Frameworks ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconScale stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">
            Compliance &amp; Legal Frameworks
          </h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Flint operates in a regulated space. These frameworks define our
          accessibility and privacy obligations for K\u201312 education.
        </p>
        <div className="space-y-3">
          {complianceFrameworks.map((f) => (
            <div key={f.name} className="rounded-lg border bg-card p-4">
              <div className="flex flex-wrap items-baseline gap-2 mb-1">
                <h3 className="text-sm font-semibold">{f.name}</h3>
                <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">
                  {f.deadline}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-1.5">{f.scope}</p>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── COPPA UI Requirements ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconBabyCarriage stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">
            COPPA: UI &amp; Design Requirements
          </h2>
        </div>
        <p className="text-sm text-muted-foreground mb-2">
          The Children&apos;s Online Privacy Protection Act (updated June 2025)
          mandates specific design patterns for any service directed at children
          under 13. Violations carry penalties up to $51,744 per affected child.
        </p>
        <p className="text-sm text-muted-foreground mb-6">
          Treat consent as a product feature, not a checkbox. Build an
          &ldquo;edtech mode&rdquo; with minimized identifiers and short data
          retention by default.
        </p>
        <div className="space-y-6">
          {coppaUiRequirements.map((req) => (
            <div key={req.title} className="rounded-lg border bg-card overflow-hidden">
              <div className="p-5 pb-3">
                <h3 className="text-sm font-semibold mb-1">{req.title}</h3>
                <p className="text-sm text-muted-foreground">{req.description}</p>
              </div>
              <div className="grid sm:grid-cols-2 border-t">
                <div className="p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wider">
                    Do
                  </p>
                  {req.doList.map((item, i) => (
                    <p key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <IconCircleCheck stroke={1.75}
                        size={14}
                        className="text-green-600 dark:text-green-400 mt-0.5 shrink-0"
                      />
                      {item}
                    </p>
                  ))}
                </div>
                <div className="p-4 space-y-1.5 border-t sm:border-t-0 sm:border-l">
                  <p className="text-xs font-semibold text-destructive uppercase tracking-wider">
                    Don&apos;t
                  </p>
                  {req.dontList.map((item, i) => (
                    <p key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <IconCircleX
                        stroke={1.75}
                        size={14}
                        className="text-destructive mt-0.5 shrink-0"
                      />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GDPR Age-Appropriate Design ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconShieldCheck stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">
            GDPR: Age-Appropriate Design
          </h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          The EU Digital Services Act and UK Age-Appropriate Design Code impose
          strict privacy-by-default requirements for services accessible to
          children. Consent UX is now scrutinized for manipulation \u2014 dark patterns
          can result in significant penalties.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {gdprDesignRequirements.map((section) => (
            <div key={section.title} className="rounded-lg border bg-card p-5 space-y-3">
              <h3 className="text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-1.5">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <IconLock stroke={1.75}size={12} className="text-primary mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testing Checklist ── */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-1">
          <IconFileCheck stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">Accessibility Testing Checklist</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Run through this checklist for every new feature and page. Test with
          real users with disabilities whenever possible.
        </p>
        <div className="space-y-4">
          {testingChecklist.map((section) => (
            <div key={section.category} className="rounded-lg border bg-card p-5">
              <h3 className="text-sm font-semibold mb-3">{section.category}</h3>
              <ul className="space-y-1.5">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <div className="mt-1 h-3.5 w-3.5 rounded border border-muted-foreground/30 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tools & Resources ── */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <IconGauge stroke={1.75}size={20} className="text-primary" />
          <h2 className="text-xl font-semibold">Tools &amp; Resources</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Recommended tools for auditing and validating accessibility.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "axe DevTools",
              description: "Browser extension for automated WCAG auditing. Catches ~57% of issues.",
              url: "https://www.deque.com/axe/devtools/",
            },
            {
              name: "Lighthouse",
              description: "Built into Chrome DevTools. Run an accessibility audit on any page.",
              url: "https://developer.chrome.com/docs/lighthouse/",
            },
            {
              name: "VoiceOver (macOS)",
              description: "Built-in screen reader. Press Cmd+F5 to toggle. Test every interactive flow.",
              url: "https://support.apple.com/guide/voiceover/",
            },
            {
              name: "NVDA (Windows)",
              description: "Free, open-source screen reader for Windows. Essential for cross-platform testing.",
              url: "https://www.nvaccess.org/",
            },
            {
              name: "Contrast Checker",
              description: "WebAIM tool for checking color contrast ratios against WCAG standards.",
              url: "https://webaim.org/resources/contrastchecker/",
            },
            {
              name: "Accessibility Insights",
              description: "Microsoft\u2019s tool for web accessibility testing with guided assessments.",
              url: "https://accessibilityinsights.io/",
            },
          ].map((tool) => (
            <div key={tool.name} className="rounded-lg border bg-card p-4 space-y-1">
              <h3 className="text-sm font-semibold">{tool.name}</h3>
              <p className="text-xs text-muted-foreground">{tool.description}</p>
              <p className="text-xs">
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {tool.url.replace("https://", "").replace(/\/$/, "")}
                </a>
              </p>
            </div>
          ))}
        </div>
      </section>
    </ShowcaseLayout>
  );
}
