import { componentGroups, componentSlug } from "@/lib/nimbus-nav"
import type { GradientName } from "@/components/brand/brand-constants"

export interface NavItem {
  title: string
  href: string
  /** Small pill shown after the title in the sidebar, e.g. "Internal-only". */
  badge?: string
}

export interface NavGroup {
  /** Top-level section label (Getting started, Design tokens, Icons, Components, Patterns). */
  section: string
  /** Optional sub-heading, used to split a section into categories. */
  title?: string
  items: NavItem[]
}

export const siteConfig = {
  name: "Nimbus",
  description:
    "The Nimbus design system: design tokens, icons, core React components and patterns for Console Connect products.",
  githubUrl: "https://github.com/ConsoleConnect/nimbus-ui",
}

export const mainNav: NavItem[] = [
  { title: "Getting started", href: "/docs/introduction" },
  { title: "Design tokens", href: "/docs/foundations/overview" },
  { title: "Icons", href: "/docs/icons" },
  { title: "Components", href: "/docs/components" },
  { title: "Patterns", href: "/docs/patterns/overview" },
]

export const sidebarNav: NavGroup[] = [
  {
    section: "Getting started",
    items: [
      { title: "Welcome", href: "/docs/introduction" },
      { title: "For designers", href: "/docs/for-designers" },
      { title: "For developers", href: "/docs/for-developers" },
      { title: "Contributing", href: "/docs/contributing" },
      { title: "Working with AI", href: "/docs/working-with-ai" },
    ],
  },
  {
    section: "Design tokens",
    items: [
      { title: "Overview", href: "/docs/foundations/overview" },
      { title: "All tokens", href: "/docs/foundations/tokens" },
      { title: "Colours", href: "/docs/foundations/colors" },
      { title: "Typography", href: "/docs/foundations/typography" },
      { title: "Dimension", href: "/docs/foundations/dimension" },
      { title: "Shadow", href: "/docs/foundations/shadow" },
      { title: "Borders", href: "/docs/foundations/borders" },
    ],
  },
  {
    section: "Icons",
    items: [
      { title: "Overview", href: "/docs/icons" },
      { title: "App icons", href: "/docs/icons/app" },
      { title: "Brand icons", href: "/docs/icons/brand" },
    ],
  },
  {
    section: "Components",
    items: [{ title: "Overview", href: "/docs/components" }],
  },
  ...componentGroups().map((g) => ({
    section: "Components",
    title: g.title,
    items: g.items.map((c) => ({
      title: c.label,
      href: `/docs/components/${componentSlug(c.name)}`,
      badge: c.badge,
    })),
  })),
  {
    section: "Patterns",
    items: [
      { title: "Overview", href: "/docs/patterns/overview" },
      { title: "Form validation", href: "/docs/patterns/form-validation" },
    ],
  },
]

/** Footer columns. Mirrors the design: a short list of entry points per section. */
export const footerNav: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Getting started",
    items: [
      { title: "Welcome", href: "/docs/introduction" },
      { title: "Contributing", href: "/docs/contributing" },
      { title: "Testing guide", href: "/docs/testing-guide" },
    ],
  },
  {
    title: "Design tokens",
    items: [
      { title: "Tone of voice", href: "/docs/foundations/tone-of-voice" },
      { title: "Colour system", href: "/docs/foundations/color-system" },
      { title: "All tokens", href: "/docs/foundations/tokens" },
      { title: "Colours", href: "/docs/foundations/colors" },
      { title: "Typography", href: "/docs/foundations/typography" },
    ],
  },
  {
    title: "Icons",
    items: [
      { title: "Overview", href: "/docs/icons" },
      { title: "App icons", href: "/docs/icons/app" },
      { title: "Brand icons", href: "/docs/icons/brand" },
    ],
  },
  {
    title: "Components",
    items: [
      { title: "Overview", href: "/docs/components" },
      { title: "Button", href: "/docs/components/button" },
      { title: "TextInput", href: "/docs/components/textinput" },
      { title: "TextArea", href: "/docs/components/textarea" },
      { title: "Checkbox", href: "/docs/components/checkbox" },
    ],
  },
  {
    title: "Patterns",
    items: [
      { title: "Overview", href: "/docs/patterns/overview" },
      { title: "Form validation", href: "/docs/patterns/form-validation" },
    ],
  },
]

/** Top-level sections (header tabs) — each links to its section's landing page, not a sidebar anchor. */
export const sectionTabs = mainNav

/** Which section a pathname belongs to (for the active tab, the per-section sidebar and the theme). */
export function sectionOf(pathname: string): string | null {
  const exact = sidebarNav.find((g) => g.items.some((i) => i.href === pathname))
  if (exact) return exact.section
  const prefixes: Array<[string, string]> = [
    ["/docs/components", "Components"],
    ["/docs/patterns", "Patterns"],
    ["/docs/icons", "Icons"],
    ["/docs/foundations", "Design tokens"],
    ["/docs/testing-guide", "Getting started"],
  ]
  return prefixes.find(([p]) => pathname.startsWith(p))?.[1] ?? null
}

type HeroShape = "gem" | "circle" | "capsule" | "flower" | "corner" | "leaf"

export type SectionTheme = {
  /** Text colour for the kicker and "On this page" heading. */
  accent: string
  /** Fill for the active tab underline and the sidebar / TOC indicator bars. */
  bar: string
  /** Hero art: a large shape clipped at the top right and a smaller one rising from the bottom edge. */
  hero: { top: HeroShape; topGradient: GradientName; bottom: HeroShape; bottomGradient: GradientName }
}

const MAGENTA = "color-mix(in srgb, var(--color-brand-pink) 62%, var(--color-brand-purple))"

/** Each section has its own accent, as in the designs: blue for guides, magenta for tokens, aqua for icons. */
export const SECTION_THEMES: Record<string, SectionTheme> = {
  "Getting started": {
    accent: "var(--color-primary-300)",
    bar: "linear-gradient(90deg, var(--color-brand-purple), var(--color-brand-aqua))",
    hero: { top: "gem", topGradient: "luscious-green", bottom: "circle", bottomGradient: "blue-hour" },
  },
  "Design tokens": {
    accent: MAGENTA,
    bar: `linear-gradient(90deg, var(--color-brand-purple), ${MAGENTA})`,
    hero: { top: "capsule", topGradient: "purple-rain", bottom: "flower", bottomGradient: "purple-rain" },
  },
  Icons: {
    accent: "color-mix(in srgb, var(--color-brand-aqua) 55%, var(--color-brand-blue))",
    bar: "linear-gradient(90deg, var(--color-brand-aqua), var(--color-brand-blue))",
    hero: { top: "corner", topGradient: "luscious-green", bottom: "circle", bottomGradient: "luscious-green" },
  },
  Components: {
    accent: "var(--color-primary-300)",
    bar: "linear-gradient(90deg, var(--color-brand-aqua), var(--color-brand-purple))",
    hero: { top: "corner", topGradient: "luscious-green", bottom: "circle", bottomGradient: "blue-hour" },
  },
  Patterns: {
    accent: "var(--color-brand-purple)",
    bar: "linear-gradient(90deg, var(--color-brand-purple), var(--color-brand-blue))",
    hero: { top: "leaf", topGradient: "the-way-of-water", bottom: "circle", bottomGradient: "purple-rain" },
  },
}

export const DEFAULT_THEME = SECTION_THEMES["Getting started"]

export function sectionTheme(section: string | null): SectionTheme {
  return (section && SECTION_THEMES[section]) || DEFAULT_THEME
}
