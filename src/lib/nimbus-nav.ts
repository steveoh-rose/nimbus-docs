import { nimbusComponents } from "@/generated/nimbus-manifest"

/** Client-safe helpers (no fs): used by the sidebar, search and route params. */
export const componentSlug = (name: string) => name.toLowerCase()

/**
 * Components that have usage rules in /docs but no code in nimbus-ui yet. They get a
 * guidelines-only page so the rules are published, clearly marked as not yet built.
 */
export const GUIDELINES_ONLY = ["CheckboxGroup", "DateRangePicker", "Select", "TagsInput", "Drawer"] as const

/** In nimbus-ui, with usage rules, but no Storybook stories to build live examples from. */
const RULES_WITHOUT_STORIES = ["Label"]

const hasStories = (name: string) => (nimbusComponents[name]?.stories.length ?? 0) > 0

/** True when the page can only show guidelines (no stories to render). */
export function isGuidelinesOnly(name: string) {
  return !hasStories(name) && [...GUIDELINES_ONLY, ...RULES_WITHOUT_STORIES].includes(name)
}

/** True when the component doesn't exist in nimbus-ui at all yet. */
export function isPlanned(name: string) {
  return (GUIDELINES_ONLY as readonly string[]).includes(name) && !nimbusComponents[name]
}

export function documentedComponents() {
  const built = Object.entries(nimbusComponents)
    .filter(([, v]) => v.stories.length > 0)
    .map(([name, v]) => ({ name, ...v }))
  const planned = [...GUIDELINES_ONLY, ...RULES_WITHOUT_STORIES].filter((n) => !hasStories(n)).map((name) => ({
    name,
    stories: [] as string[],
    docs: [] as string[],
  }))
  return [...built, ...planned]
}

export function componentBySlug(slug: string) {
  return documentedComponents().find((c) => componentSlug(c.name) === slug) ?? null
}

/** Display names used in the sidebar, following the design ("Date Picker", "Combo Box", ...). */
const LABELS: Record<string, string> = {
  Radio: "RadioGroup",
  CheckboxGroup: "Checkbox Group",
  DatePicker: "Date Picker",
  ComboBox: "Combo Box",
  DateRangePicker: "Date Range Picker",
  TagsInput: "Tags Input",
  FileTrigger: "File Trigger",
}

export const componentLabel = (name: string) => LABELS[name] ?? name

const BADGES: Record<string, string> = { Dialog: "Internal-only" }

/**
 * Sidebar groups, in the order of the design. Components the design doesn't place (TextArea,
 * Switch, Menu, ...) sit in their natural group; anything new falls into "More".
 */
const CATEGORIES: Record<string, string[]> = {
  Buttons: ["Button"],
  Inputs: [
    "TextInput",
    "Label",
    "Radio",
    "Checkbox",
    "CheckboxGroup",
    "DatePicker",
    "ComboBox",
    "Select",
    "DateRangePicker",
    "TagsInput",
    "FileTrigger",
    "TextArea",
    "Switch",
  ],
  Overlays: ["Dialog", "Drawer", "Popover", "Modal", "Tooltip", "Menu", "Toast"],
  "Data display": ["Callout", "Badge", "Spinner", "Table", "Pagination", "Disclosure"],
  Layout: ["Flex"],
}

export function componentGroups() {
  const all = documentedComponents().map((c) => c.name)
  const used = new Set<string>()
  const toItem = (name: string) => ({ name, label: componentLabel(name), badge: BADGES[name] })
  const groups = Object.entries(CATEGORIES)
    .map(([title, names]) => ({ title, items: names.filter((n) => all.includes(n)).map(toItem) }))
    .filter((g) => g.items.length)
  groups.forEach((g) => g.items.forEach((i) => used.add(i.name)))
  const rest = all.filter((n) => !used.has(n))
  if (rest.length) groups.push({ title: "More", items: rest.map(toItem) })
  return groups
}

export const storyAnchor = (exportName: string) =>
  exportName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()

/** Single-purpose primitives vs. composite/overlay-driven components, for the components overview page. */
const CORE_COMPONENTS = [
  "Button",
  "Badge",
  "Callout",
  "Checkbox",
  "Disclosure",
  "Label",
  "Radio",
  "Spinner",
  "Switch",
  "TextArea",
  "TextInput",
]

export function componentTiers() {
  const all = documentedComponents()
    .filter((c) => !isGuidelinesOnly(c.name))
    .map((c) => c.name)
  const core = CORE_COMPONENTS.filter((n) => all.includes(n))
  const complex = all.filter((n) => !core.includes(n))
  return { core, complex }
}
