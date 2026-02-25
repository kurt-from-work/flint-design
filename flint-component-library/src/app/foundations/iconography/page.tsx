"use client";

import { ShowcaseLayout } from "@/client/components/showcase-layout";
import { ShowcaseSection } from "@/client/components/showcase-section";
import {
  IconHome,
  IconSearch,
  IconBell,
  IconMessageCircle,
  IconLayoutGrid,
  IconBook,
  IconTable,
  IconCalendar,
  IconChartBar,
  IconLibrary,
  IconSettings,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconPlus,
  IconUser,
  IconUsers,
  IconLogout,
  IconX,
  IconMenu2,
  IconSun,
  IconMoon,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconArrowsUpDown,
  IconCheck,
  IconCopy,
  IconDownload,
  IconUpload,
  IconFilter,
  IconEye,
  IconInfoCircle,
  IconAlertTriangle,
  IconFileText,
  IconFolder,
  IconFolderPlus,
  IconPin,
  IconPaperclip,
  IconMicrophone,
  IconCamera,
  IconSparkles,
  IconRobot,
  IconBulb,
  IconCalculator,
  IconMapPin,
  IconClock,
  IconTrendingUp,
  IconGitBranch,
  IconThumbUp,
  IconThumbDown,
  IconRefresh,
  IconPlug,
  IconShieldCheck,
  IconVideo,
  IconPhoto,
  IconList,
  IconBookmark,
  IconCookie,
  IconMail,
  IconLoader2,
  IconTerminal,
  IconBolt,
  IconCurrencyDollar,
  IconClipboard,
  IconScissors,
  IconBold,
  IconItalic,
  IconUnderline,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
  IconInbox,
  IconDots,
  IconPalette,
  IconTypography,
  IconRuler2,
  IconShape,
  IconAccessible,
  IconBraces,
  IconRectangle,
  IconLayoutDashboard,
  IconClick,
  IconForms,
  IconColumns,
  IconMessage,
  IconStack2,
  IconNavigation,
  IconUserPlus,
  IconMessagePlus,
  IconSelector,
  IconLayoutSidebarRightCollapse,
  IconLayoutSidebarRightExpand,
  IconClipboardList,
} from "@tabler/icons-react";
import type { TablerIcon } from "@tabler/icons-react";

/* ── Data ── */

type IconEntry = {
  name: string;
  icon: TablerIcon;
  token: string;
  usage: string;
};

type IconCategory = {
  title: string;
  description: string;
  icons: IconEntry[];
};

const iconCategories: IconCategory[] = [
  {
    title: "Navigation & Layout",
    description: "Wayfinding, sidebar controls, and structural UI elements.",
    icons: [
      { name: "Home", icon: IconHome, token: "Home", usage: "Home / dashboard link" },
      { name: "Search", icon: IconSearch, token: "Search", usage: "Search trigger, filter inputs" },
      { name: "Menu", icon: IconMenu2, token: "Menu", usage: "Mobile hamburger menu" },
      { name: "X", icon: IconX, token: "X", usage: "Close dialogs, drawers, modals" },
      { name: "Bell", icon: IconBell, token: "Bell", usage: "Notifications" },
      { name: "Settings", icon: IconSettings, token: "Settings", usage: "Settings page, preferences" },
      { name: "LogOut", icon: IconLogout, token: "LogOut", usage: "Sign out action" },
      { name: "PanelLeftClose", icon: IconLayoutSidebarLeftCollapse, token: "PanelLeftClose", usage: "Collapse sidebar" },
      { name: "PanelLeftOpen", icon: IconLayoutSidebarLeftExpand, token: "PanelLeftOpen", usage: "Expand sidebar" },
      { name: "PanelRightClose", icon: IconLayoutSidebarRightCollapse, token: "PanelRightClose", usage: "Close right panel (Sparky)" },
      { name: "PanelRightOpen", icon: IconLayoutSidebarRightExpand, token: "PanelRightOpen", usage: "Open right panel (Sparky)" },
      { name: "LayoutDashboard", icon: IconLayoutDashboard, token: "LayoutDashboard", usage: "Get Started / overview page" },
      { name: "Navigation", icon: IconNavigation, token: "Navigation", usage: "Layout & Navigation section" },
      { name: "MoreHorizontal", icon: IconDots, token: "MoreHorizontal", usage: "Overflow menu (three dots)" },
    ],
  },
  {
    title: "Chevrons & Arrows",
    description: "Directional indicators for navigation, sorting, and disclosure.",
    icons: [
      { name: "ChevronDown", icon: IconChevronDown, token: "ChevronDown", usage: "Dropdowns, accordions, select triggers" },
      { name: "ChevronLeft", icon: IconChevronLeft, token: "ChevronLeft", usage: "Back navigation, pagination prev" },
      { name: "ChevronRight", icon: IconChevronRight, token: "ChevronRight", usage: "Breadcrumbs, pagination next, drill-in" },
      { name: "ChevronsUpDown", icon: IconSelector, token: "ChevronsUpDown", usage: "Combobox / sortable column toggle" },
      { name: "ArrowLeft", icon: IconArrowLeft, token: "ArrowLeft", usage: "Back action, carousel prev" },
      { name: "ArrowRight", icon: IconArrowRight, token: "ArrowRight", usage: "Forward action, carousel next" },
      { name: "ArrowUp", icon: IconArrowUp, token: "ArrowUp", usage: "Send message, scroll to top" },
      { name: "ArrowUpDown", icon: IconArrowsUpDown, token: "ArrowUpDown", usage: "Sort toggle on tables" },
    ],
  },
  {
    title: "Content & Teaching",
    description: "Icons for classes, content types, and educational features.",
    icons: [
      { name: "LayoutGrid", icon: IconLayoutGrid, token: "LayoutGrid", usage: "Activities grid, class overview" },
      { name: "BookOpen", icon: IconBook, token: "BookOpen", usage: "Syllabus, reading content" },
      { name: "BookMarked", icon: IconBookmark, token: "BookMarked", usage: "Bookmarked / saved content" },
      { name: "Library", icon: IconLibrary, token: "Library", usage: "Content library" },
      { name: "FileText", icon: IconFileText, token: "FileText", usage: "Documents, text content, files" },
      { name: "Folder", icon: IconFolder, token: "Folder", usage: "Folders in library" },
      { name: "FolderPlus", icon: IconFolderPlus, token: "FolderPlus", usage: "Create new folder" },
      { name: "Table2", icon: IconTable, token: "Table2", usage: "Gradebook, data tables" },
      { name: "CalendarDays", icon: IconCalendar, token: "CalendarDays", usage: "Events calendar" },
      { name: "Calculator", icon: IconCalculator, token: "Calculator", usage: "Math / calculations" },
      { name: "Video", icon: IconVideo, token: "Video", usage: "Video content in library" },
      { name: "ImageIcon", icon: IconPhoto, token: "ImageIcon", usage: "Image uploads, media" },
    ],
  },
  {
    title: "Communication & AI",
    description: "Chat, brainstorms, Sparky AI assistant, and messaging.",
    icons: [
      { name: "MessageCircle", icon: IconMessageCircle, token: "MessageCircle", usage: "Brainstorms, chat threads" },
      { name: "MessageSquare", icon: IconMessage, token: "MessageSquare", usage: "Feedback & overlays section" },
      { name: "MessageSquarePlus", icon: IconMessagePlus, token: "MessageSquarePlus", usage: "Start new chat" },
      { name: "Sparkles", icon: IconSparkles, token: "Sparkles", usage: "AI-generated content, Sparky actions" },
      { name: "Bot", icon: IconRobot, token: "Bot", usage: "AI / Sparky assistant indicator" },
      { name: "Lightbulb", icon: IconBulb, token: "Lightbulb", usage: "Tips, suggestions, ideas" },
      { name: "GitBranch", icon: IconGitBranch, token: "GitBranch", usage: "Brainstorm branches / variations" },
      { name: "ThumbsUp", icon: IconThumbUp, token: "ThumbsUp", usage: "Positive feedback on AI response" },
      { name: "ThumbsDown", icon: IconThumbDown, token: "ThumbsDown", usage: "Negative feedback on AI response" },
      { name: "ClipboardList", icon: IconClipboardList, token: "ClipboardList", usage: "Sparky task list / summary" },
    ],
  },
  {
    title: "People & Analytics",
    description: "User profiles, student data, and performance metrics.",
    icons: [
      { name: "User", icon: IconUser, token: "User", usage: "User profile, account" },
      { name: "Users", icon: IconUsers, token: "Users", usage: "Student roster, class members" },
      { name: "UserPlus", icon: IconUserPlus, token: "UserPlus", usage: "Invite / add user" },
      { name: "BarChart3", icon: IconChartBar, token: "BarChart3", usage: "Analytics dashboard" },
      { name: "TrendingUp", icon: IconTrendingUp, token: "TrendingUp", usage: "Performance trends, growth" },
      { name: "Eye", icon: IconEye, token: "Eye", usage: "View / preview, visibility toggle" },
    ],
  },
  {
    title: "Actions & Controls",
    description: "Common interactive actions across the interface.",
    icons: [
      { name: "Plus", icon: IconPlus, token: "Plus", usage: "Add / create new (most used action icon)" },
      { name: "Check", icon: IconCheck, token: "Check", usage: "Checkboxes, selection confirmation" },
      { name: "Copy", icon: IconCopy, token: "Copy", usage: "Copy to clipboard" },
      { name: "Clipboard", icon: IconClipboard, token: "Clipboard", usage: "Paste / clipboard reference" },
      { name: "Download", icon: IconDownload, token: "Download", usage: "Export / download files" },
      { name: "Upload", icon: IconUpload, token: "Upload", usage: "Upload files to library" },
      { name: "Filter", icon: IconFilter, token: "Filter", usage: "Filter controls on tables" },
      { name: "Pin", icon: IconPin, token: "Pin", usage: "Pin activity or item" },
      { name: "RefreshCw", icon: IconRefresh, token: "RefreshCw", usage: "Regenerate, retry, sync" },
      { name: "Scissors", icon: IconScissors, token: "Scissors", usage: "Cut / trim action" },
    ],
  },
  {
    title: "Input & Media",
    description: "Chat input controls and media-related actions.",
    icons: [
      { name: "Paperclip", icon: IconPaperclip, token: "Paperclip", usage: "Attach file to message" },
      { name: "Mic", icon: IconMicrophone, token: "Mic", usage: "Voice input" },
      { name: "Camera", icon: IconCamera, token: "Camera", usage: "Camera / photo input" },
      { name: "Mail", icon: IconMail, token: "Mail", usage: "Email input, contact" },
      { name: "DollarSign", icon: IconCurrencyDollar, token: "DollarSign", usage: "Currency / payment fields" },
    ],
  },
  {
    title: "Text Formatting",
    description: "Rich text editor toolbar icons.",
    icons: [
      { name: "Bold", icon: IconBold, token: "Bold", usage: "Bold text formatting" },
      { name: "Italic", icon: IconItalic, token: "Italic", usage: "Italic text formatting" },
      { name: "Underline", icon: IconUnderline, token: "Underline", usage: "Underline text formatting" },
      { name: "AlignLeft", icon: IconAlignLeft, token: "AlignLeft", usage: "Left align text" },
      { name: "AlignCenter", icon: IconAlignCenter, token: "AlignCenter", usage: "Center align text" },
      { name: "AlignRight", icon: IconAlignRight, token: "AlignRight", usage: "Right align text" },
    ],
  },
  {
    title: "Status & Feedback",
    description: "Informational and state indicators.",
    icons: [
      { name: "Info", icon: IconInfoCircle, token: "Info", usage: "Info tooltips, helper text" },
      { name: "AlertTriangle", icon: IconAlertTriangle, token: "AlertTriangle", usage: "Warnings, caution states" },
      { name: "Loader2", icon: IconLoader2, token: "Loader2", usage: "Loading spinner (animated)" },
      { name: "Terminal", icon: IconTerminal, token: "Terminal", usage: "Code / technical alerts" },
      { name: "Inbox", icon: IconInbox, token: "Inbox", usage: "Empty state indicator" },
      { name: "Zap", icon: IconBolt, token: "Zap", usage: "Quick action, energy" },
      { name: "ShieldCheck", icon: IconShieldCheck, token: "ShieldCheck", usage: "Security / permissions" },
      { name: "Plug", icon: IconPlug, token: "Plug", usage: "Integrations / connections" },
      { name: "Cookie", icon: IconCookie, token: "Cookie", usage: "Privacy / cookie settings" },
    ],
  },
  {
    title: "Theme & System",
    description: "Theme toggles and system-level controls.",
    icons: [
      { name: "Sun", icon: IconSun, token: "Sun", usage: "Light mode indicator" },
      { name: "Moon", icon: IconMoon, token: "Moon", usage: "Dark mode indicator" },
      { name: "MapPin", icon: IconMapPin, token: "MapPin", usage: "Location / venue on events" },
      { name: "Clock", icon: IconClock, token: "Clock", usage: "Time, schedule, duration" },
      { name: "List", icon: IconList, token: "List", usage: "List view toggle" },
    ],
  },
  {
    title: "Design System Sidebar",
    description: "Icons used in the component library sidebar navigation.",
    icons: [
      { name: "Palette", icon: IconPalette, token: "Palette", usage: "Color foundations page" },
      { name: "Type", icon: IconTypography, token: "Type", usage: "Typography foundations page" },
      { name: "Ruler", icon: IconRuler2, token: "Ruler", usage: "Spacing foundations page" },
      { name: "Shapes", icon: IconShape, token: "Shapes", usage: "Iconography foundations page" },
      { name: "RectangleHorizontal", icon: IconRectangle, token: "RectangleHorizontal", usage: "Border & Radius foundations page" },
      { name: "Accessibility", icon: IconAccessible, token: "Accessibility", usage: "Accessibility foundations page" },
      { name: "Braces", icon: IconBraces, token: "Braces", usage: "Tokens foundations page" },
      { name: "MousePointerClick", icon: IconClick, token: "MousePointerClick", usage: "Buttons & Toggle components" },
      { name: "FormInput", icon: IconForms, token: "FormInput", usage: "Inputs & Forms components" },
      { name: "PanelTop", icon: IconColumns, token: "PanelTop", usage: "Cards & Containers components" },
      { name: "Layers", icon: IconStack2, token: "Layers", usage: "Surfaces & Layers components" },
    ],
  },
];

type EmojiEntry = {
  emoji: string;
  name: string;
  unicode: string;
  usage: string;
};

type EmojiCategory = {
  title: string;
  description: string;
  emojis: EmojiEntry[];
};

const emojiCategories: EmojiCategory[] = [
  {
    title: "Subject & Class Identifiers",
    description: "Emoji assigned to classes as lightweight visual identifiers in the sidebar, class cards, and headers.",
    emojis: [
      { emoji: "⚛️", name: "Atom Symbol", unicode: "U+269B", usage: "Physics classes" },
      { emoji: "📚", name: "Books", unicode: "U+1F4DA", usage: "English / literature classes" },
      { emoji: "🔢", name: "Input Numbers", unicode: "U+1F522", usage: "Algebra / math classes" },
      { emoji: "📐", name: "Triangular Ruler", unicode: "U+1F4D0", usage: "Geometry classes" },
      { emoji: "🧬", name: "DNA", unicode: "U+1F9EC", usage: "Biology classes" },
      { emoji: "🌍", name: "Globe Europe-Africa", unicode: "U+1F30D", usage: "World History classes" },
    ],
  },
  {
    title: "Activity & Content Type",
    description: "Emoji used on activity cards and content items to indicate what kind of learning experience they represent.",
    emojis: [
      { emoji: "🧙", name: "Mage", unicode: "U+1F9D9", usage: "Gamified / wizard-themed activities" },
      { emoji: "📋", name: "Clipboard", unicode: "U+1F4CB", usage: "Lesson planners, study guides" },
      { emoji: "📈", name: "Chart Increasing", unicode: "U+1F4C8", usage: "Graphing and data activities" },
      { emoji: "💨", name: "Dashing Away", unicode: "U+1F4A8", usage: "Science lab activities (e.g., air resistance)" },
      { emoji: "🌎", name: "Globe Americas", unicode: "U+1F30E", usage: "Geography / exploration activities" },
      { emoji: "✍️", name: "Writing Hand", unicode: "U+270D", usage: "Writing feedback, essay practice" },
      { emoji: "🥐", name: "Croissant", unicode: "U+1F950", usage: "World language / culture activities" },
      { emoji: "📝", name: "Memo", unicode: "U+1F4DD", usage: "Test prep, practice sets" },
      { emoji: "📊", name: "Bar Chart", unicode: "U+1F4CA", usage: "Quizzes, assessments, data analysis" },
    ],
  },
  {
    title: "Chat & Activity Prompts",
    description: "Emoji on the staging app's home screen prompt buttons for starting chats and creating activities.",
    emojis: [
      { emoji: "📊", name: "Bar Chart", unicode: "U+1F4CA", usage: "\"Quiz me on material\" / \"Quiz my friends\"" },
      { emoji: "📚", name: "Books", unicode: "U+1F4DA", usage: "\"Tutor me on a topic\" / \"Tutor them\"" },
      { emoji: "✍️", name: "Writing Hand", unicode: "U+270D", usage: "\"Give me writing feedback\"" },
      { emoji: "🗣", name: "Speaking Head", unicode: "U+1F5E3", usage: "\"Speak a world language with me\"" },
      { emoji: "🔍", name: "Magnifying Glass Left", unicode: "U+1F50D", usage: "\"Help me research\"" },
      { emoji: "🏛", name: "Classical Building", unicode: "U+1F3DB", usage: "\"Help me with college apps\"" },
      { emoji: "🤔", name: "Thinking Face", unicode: "U+1F914", usage: "\"Help me with something else\"" },
      { emoji: "🧩", name: "Puzzle Piece", unicode: "U+1F9E9", usage: "\"Give problem solving practice\"" },
      { emoji: "🎭", name: "Performing Arts", unicode: "U+1F3AD", usage: "\"Debate against them\"" },
      { emoji: "➕", name: "Plus", unicode: "U+2795", usage: "\"Create a custom activity\"" },
    ],
  },
];

/* ── Page ── */

export default function IconographyPage() {
  return (
    <ShowcaseLayout>
      {/* Hero */}
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
          Foundations
        </p>
        <h1
          className="text-3xl font-bold tracking-tight mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Iconography
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Flint uses <strong>Tabler Icons</strong> for interface icons and{" "}
          <strong>native emoji</strong> for content identifiers. Together they
          provide a consistent, lightweight visual language across the
          application — icons for UI actions, emoji for educational content.
        </p>
      </div>

      {/* Approach */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold mb-3">Two icon systems, one purpose</h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
          Flint intentionally separates structural icons from content icons.
          Tabler handles the chrome — navigation, actions, controls, and status.
          Emoji handle the content — subjects, activity types, and chat prompts.
          This lets the UI feel clean and systematic while the content layer
          stays colorful and expressive.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <IconSparkles size={18} className="text-primary" />
              <h3 className="text-sm font-semibold">Tabler Icons</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              Open-source icon library with 5,700+ icons. Stroke-based, 24×24 default
              viewbox. Default stroke width is 2px but Flint uses{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">stroke={"{1.75}"}</code>{" "}
              for a slightly lighter feel. Tree-shakeable — only imported icons
              are bundled.
            </p>
            <p className="text-xs">
              <span className="font-medium">Install: </span>
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">npm i @tabler/icons-react</code>
            </p>
            <p className="text-xs mt-1">
              <span className="font-medium">Browse: </span>
              <a href="https://tabler.io/icons" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono text-[11px]">
                tabler.io/icons
              </a>
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">📚</span>
              <h3 className="text-sm font-semibold">Native Emoji</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              Platform-native emoji rendered by the OS. No additional bundle cost.
              Used as visual identifiers for classes, activities, and chat prompt
              categories on{" "}
              <a href="https://app.staging.flintk12.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                app.staging.flintk12.com
              </a>.
            </p>
            <p className="text-xs">
              <span className="font-medium">Reference: </span>
              <a href="https://emojipedia.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-mono text-[11px]">
                emojipedia.org
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Icon Sizing & Style */}
      <ShowcaseSection
        title="Icon Sizing & Style"
        description="Tabler icons follow a consistent sizing convention across the interface. All icons use the same stroke-based style with rounded joins. Flint's standard stroke weight is 1.75."
      >
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Size</th>
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Pixels</th>
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Preview</th>
                  <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Context</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: 14, context: "Inline with small text, badges, sidebar labels" },
                  { size: 16, context: "Sidebar nav items, buttons, compact UI (most common)" },
                  { size: 18, context: "Section headers, medium emphasis" },
                  { size: 20, context: "Mobile header, prominent actions" },
                  { size: 22, context: "Mobile hamburger menu" },
                  { size: 24, context: "Hero icons, empty states, large containers" },
                ].map((s) => (
                  <tr key={s.size} className={`border-b border-border/50 ${s.size === 16 ? "bg-primary/5" : ""}`}>
                    <td className="py-2.5 pr-4 font-mono text-xs font-medium">
                      {s.size}
                      {s.size === 16 && <span className="ml-1.5 text-[9px] font-sans text-primary font-semibold">★</span>}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs">{s.size}px</td>
                    <td className="py-2.5 pr-4">
                      <IconSparkles size={s.size} className="text-foreground" />
                    </td>
                    <td className="py-2.5 text-xs text-muted-foreground">{s.context}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="text-primary">★</span> 16px is the default icon size for most UI contexts. Use{" "}
            <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">size={"{16}"}</code> or
            omit the prop for the default.
          </p>
        </div>
      </ShowcaseSection>

      {/* Tabler Icon Inventory */}
      {iconCategories.map((category) => (
        <ShowcaseSection
          key={category.title}
          title={category.title}
          description={category.description}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {category.icons.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.token}
                  className="flex flex-col items-center gap-2 rounded-md border border-border/50 bg-background p-3 text-center"
                >
                  <Icon size={20} className="text-foreground" />
                  <span className="font-mono text-[10px] text-muted-foreground leading-tight">{item.token}</span>
                  <span className="text-[10px] text-muted-foreground/70 leading-tight">{item.usage}</span>
                </div>
              );
            })}
          </div>
        </ShowcaseSection>
      ))}

      {/* Emoji Inventory */}
      <section className="mb-10 mt-4">
        <h2 className="text-lg font-semibold mb-1">Emoji in Use</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Native emoji used across the Flint prototype and{" "}
          <a href="https://app.staging.flintk12.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            app.staging.flintk12.com
          </a>{" "}
          as visual identifiers for educational content.
        </p>
      </section>

      {emojiCategories.map((category) => (
        <ShowcaseSection
          key={category.title}
          title={category.title}
          description={category.description}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-14">Emoji</th>
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Name</th>
                  <th className="py-2 pr-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Unicode</th>
                  <th className="py-2 font-medium text-xs uppercase tracking-wide text-muted-foreground">Usage</th>
                </tr>
              </thead>
              <tbody>
                {category.emojis.map((e) => (
                  <tr key={e.unicode + e.usage} className="border-b border-border/50">
                    <td className="py-2.5 pr-4 text-xl">{e.emoji}</td>
                    <td className="py-2.5 pr-4 text-xs font-medium">{e.name}</td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">{e.unicode}</td>
                    <td className="py-2.5 text-xs text-muted-foreground">{e.usage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ShowcaseSection>
      ))}

      {/* Usage in Code */}
      <ShowcaseSection
        title="Using Icons in Code"
        description="How to import and use Tabler icons and emoji in Flint components."
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold mb-1">Tabler Icons import</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Import individual icons by name — all Tabler icons use the{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">Icon</code> prefix.
              Only imported icons are included in the bundle (tree-shaking).
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs text-muted-foreground space-y-1 overflow-x-auto">
              <p>{"import { IconSparkles, IconPlus, IconSearch } from \"@tabler/icons-react\";"}</p>
              <p></p>
              <p><span className="text-foreground/50">{"// Flint standard — size + stroke weight"}</span></p>
              <p>{"<IconSparkles className=\"size-4\" stroke={1.75} />"}</p>
              <p></p>
              <p><span className="text-foreground/50">{"// With color"}</span></p>
              <p>{"<IconSparkles className=\"size-4 text-primary\" stroke={1.75} />"}</p>
              <p></p>
              <p><span className="text-foreground/50">{"// Stroke weight convention:"}</span></p>
              <p><span className="text-foreground/50">{"//   1.75 → standard UI (Flint default)"}</span></p>
              <p><span className="text-foreground/50">{"//   2    → emphasis / selection indicators"}</span></p>
              <p><span className="text-foreground/50">{"//   1.5  → dense / small contexts (12–14px)"}</span></p>
            </div>
          </div>

          <div className="border-t border-border/50 pt-6">
            <h3 className="text-sm font-semibold mb-1">Emoji in JSX</h3>
            <p className="text-xs text-muted-foreground mb-3">
              Use emoji characters directly in JSX. Wrap in a{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">span</code> with{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">role=&quot;img&quot;</code> and{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">aria-label</code> for accessibility.
            </p>
            <div className="bg-muted/50 rounded-md p-3 font-mono text-xs text-muted-foreground space-y-1 overflow-x-auto">
              <p><span className="text-foreground/50">{"// Accessible emoji"}</span></p>
              <p>{"<span role=\"img\" aria-label=\"Physics\">⚛️</span>"}</p>
              <p></p>
              <p><span className="text-foreground/50">{"// Decorative (hidden from screen readers)"}</span></p>
              <p>{"<span aria-hidden=\"true\">📚</span>"}</p>
            </div>
          </div>
        </div>
      </ShowcaseSection>

      {/* Usage Guidelines */}
      <ShowcaseSection
        title="Usage Guidelines"
        description="Best practices for using icons and emoji consistently across the interface."
      >
        <div className="space-y-4 text-sm">
          <div>
            <h3 className="font-semibold mb-1">Tabler for UI, emoji for content</h3>
            <p className="text-muted-foreground">
              Use Tabler icons for navigation, actions, controls, and status indicators.
              Use emoji for subject identifiers, activity types, and category labels.
              Never mix the two in the same role.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Consistent sizing</h3>
            <p className="text-muted-foreground">
              Default to 16px for most UI icons. Use 14px for compact contexts (badges,
              inline text) and 20–24px for prominent placements (empty states, hero sections).
              Avoid arbitrary sizes outside the standard set.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Always pair with text</h3>
            <p className="text-muted-foreground">
              Icons should reinforce meaning, not replace it. Every icon-only button needs an{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">aria-label</code>.
              Tooltips on icon-only actions are strongly recommended.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Match stroke to context</h3>
            <p className="text-muted-foreground">
              Flint uses <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">stroke={"{1.75}"}</code>{" "}
              as the standard weight — slightly lighter than Tabler&apos;s default of 2.
              Use <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">stroke={"{2}"}</code>{" "}
              for emphasis (e.g. selection checkmarks). Drop to{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">stroke={"{1.5}"}</code>{" "}
              only for dense, small contexts (12–14px icons). Never mix stroke widths
              within the same component or toolbar.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Color follows the text</h3>
            <p className="text-muted-foreground">
              Icons inherit color from their parent text via{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">currentColor</code>.
              Use <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">text-primary</code>{" "}
              for active/selected states and{" "}
              <code className="font-mono text-[11px] bg-muted px-1 py-0.5 rounded">text-muted-foreground</code>{" "}
              for secondary icons.
            </p>
          </div>
        </div>
      </ShowcaseSection>
    </ShowcaseLayout>
  );
}
