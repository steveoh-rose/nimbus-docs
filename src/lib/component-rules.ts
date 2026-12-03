import "server-only"
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

/**
 * Component usage rules, hand-written in /docs/<name>.docs.md. Each file has front matter (purpose,
 * when to use, ...) and sections: Overview, Preview, Usage Guidance, Usage, Examples, Implementation
 * notes and sometimes an API reference.
 *
 * The site publishes the guidance (overview, usage guidance, usage, do / don't, implementation notes).
 * The Examples and API reference sections are left out: their code uses props the real components
 * don't have (e.g. `isLoading`, `variant="destructive"`), and each page already has live examples
 * and a generated prop table from the component source.
 */
const DOCS_DIR = path.join(process.cwd(), "docs")

/** Component name (as in the nimbus-ui manifest) → rules file. */
const RULES_FILES: Record<string, string> = {
  Button: "button",
  Checkbox: "checkbox",
  CheckboxGroup: "checkbox-group",
  ComboBox: "combo-box",
  DatePicker: "date-picker",
  DateRangePicker: "date-range-picker",
  Drawer: "drawer",
  FileTrigger: "file-trigger",
  Label: "label",
  Modal: "modal",
  Popover: "popover",
  Radio: "radio-group",
  Select: "select",
  TagsInput: "tags-input",
  TextInput: "text-input",
  Tooltip: "tooltip",
}

export type RulesMeta = {
  componentName?: string
  purpose?: string
  primaryUserAction?: string
  keyInputs?: string
  recommendedWhen?: string
  recommendedNotWhen?: string
}

export type RulesSubsection = { title: string; body: string }
export type DoDont = { do: string[]; dont: string[] }

export type ComponentRules = {
  file: string
  meta: RulesMeta
  overview?: string
  preview?: string
  guidance: RulesSubsection[]
  /** Intro copy under "## Usage", before its first sub-heading. */
  usageIntro?: string
  usage: RulesSubsection[]
  doDont?: DoDont
  implementation?: string
}

/** Split markdown into [heading, body] pairs at the given heading depth ("## " or "### "). */
function splitAt(md: string, marker: "## " | "### "): Array<{ title: string; body: string }> {
  const out: Array<{ title: string; body: string }> = []
  let current: { title: string; lines: string[] } = { title: "", lines: [] }
  let fence = false
  for (const line of md.split("\n")) {
    if (line.trim().startsWith("```")) fence = !fence
    if (!fence && line.startsWith(marker)) {
      out.push({ title: current.title, body: current.lines.join("\n").trim() })
      current = { title: line.slice(marker.length).trim(), lines: [] }
      continue
    }
    current.lines.push(line)
  }
  out.push({ title: current.title, body: current.lines.join("\n").trim() })
  return out
}

const stripTags = (s: string) =>
  s
    .replace(/<\/?(?:strong|b)>/g, "**")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim()

/** Do / don't items, from either <Do><li>…</li></Do> markup or "- Do …" / "- Don't …" bullets. */
function parseDoDont(body: string): DoDont {
  const result: DoDont = { do: [], dont: [] }
  const block = (tag: "Do" | "Dont") => new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(body)?.[1] ?? ""
  const items = (html: string) => [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1]))
  result.do.push(...items(block("Do")))
  result.dont.push(...items(block("Dont")))
  for (const line of body.split("\n")) {
    const m = /^\s*[-*]\s+(Do|Don't|Don’t)\s+(.*)$/.exec(line)
    if (!m) continue
    const text = `${m[1]} ${m[2]}`.trim()
    ;(m[1] === "Do" ? result.do : result.dont).push(text)
  }
  return result
}

export function rulesFileFor(component: string): string | null {
  return RULES_FILES[component] ?? null
}

export function getComponentRules(component: string): ComponentRules | null {
  const file = rulesFileFor(component)
  if (!file) return null
  const full = path.join(DOCS_DIR, `${file}.docs.md`)
  if (!fs.existsSync(full)) return null
  const raw = fs.readFileSync(full, "utf8")
  if (!raw.trim()) return null

  const { data, content } = matter(raw)
  const meta: RulesMeta = {
    componentName: data.component_name,
    purpose: data.purpose,
    primaryUserAction: data.primary_user_action,
    keyInputs: data.key_inputs,
    recommendedWhen: data.recommended_when,
    recommendedNotWhen: data.recommended_not_when,
  }

  const sections = new Map<string, string>()
  for (const s of splitAt(content, "## ")) {
    if (!s.title) continue
    sections.set(s.title.replace(/\(NEW TAB\)/i, "").trim().toLowerCase(), s.body)
  }

  const guidance = splitAt(sections.get("usage guidance") ?? "", "### ")
    .filter((s) => s.title && s.body)
    .map((s) => ({ title: s.title, body: s.body }))

  let doDont: DoDont | undefined
  const usage: RulesSubsection[] = []
  const usageParts = splitAt(sections.get("usage") ?? "", "### ")
  const usageIntro = usageParts[0]?.title === "" ? usageParts[0].body : undefined
  for (const s of usageParts) {
    if (!s.title || !s.body) continue
    if (/do\s*\/\s*don[’']?t/i.test(s.title)) {
      doDont = parseDoDont(s.body)
      continue
    }
    usage.push({ title: s.title, body: s.body })
  }

  return {
    file: `docs/${file}.docs.md`,
    meta,
    overview: sections.get("overview") || undefined,
    preview: sections.get("preview") || undefined,
    guidance,
    usageIntro: usageIntro || undefined,
    usage,
    doDont: doDont && (doDont.do.length || doDont.dont.length) ? doDont : undefined,
    implementation: sections.get("implementation notes") || undefined,
  }
}
