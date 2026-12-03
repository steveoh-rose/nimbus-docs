import { DocShell } from "@/components/doc-shell"
import { TokenSection } from "@/components/content/token-ui"
import { TokenExplorer, type ExplorerToken } from "@/components/nimbus/token-explorer"
import { TOKEN_CATEGORIES, categoryId } from "@/lib/token-categories"
import { allTokens, semanticTokens } from "@/lib/tokens"

export const metadata = { title: "All tokens" }

const LABEL: Record<string, string> = { Color: "Colors" }

function categoryOf(name: string): string | null {
  if (name.startsWith("--color-")) return "Color"
  if (name.startsWith("--font-family-")) return "Font family"
  if (name.startsWith("--font-weight-")) return "Font weight"
  if (name.startsWith("--font-")) return /-(size|line-height)$/.test(name) ? null : "Font"
  if (name.startsWith("--size-spacer-")) return "Spacing"
  if (name.startsWith("--shadow-")) return "Shadow"
  return null
}

function buildIndex(): ExplorerToken[] {
  const aliases = new Map<string, string>()
  for (const g of semanticTokens()) {
    for (const t of g.tokens) {
      if (t.alias.startsWith("$")) aliases.set(t.name, `--${t.alias.slice(1)}`)
    }
  }
  const out: ExplorerToken[] = []
  for (const t of allTokens()) {
    if (t.deprecatedNote) continue
    const category = categoryOf(t.name)
    if (!category) continue
    out.push({ name: t.name, value: t.value, category, alias: aliases.get(t.name) })
  }
  return out
}

export default function AllTokensPage() {
  const tokens = buildIndex()
  const headings = [
    { depth: 2 as const, text: "Design token list", slug: "design-token-list" },
    ...TOKEN_CATEGORIES.filter((c) => tokens.some((t) => t.category === c)).map((c) => ({
      depth: 3 as const,
      text: LABEL[c] ?? c,
      slug: categoryId(c),
    })),
  ]
  return (
    <DocShell title="All tokens" description="A list of design tokens we use for building apps at Console Connect." headings={headings}>
      <TokenSection
        id="design-token-list"
        title="Design token list"
        intro={
          <p>
            Every colour, typography, spacing and shadow token in cc-design-tokens, searchable by name or value. Switch
            the format to see each name as it appears in Figma, Sass, CSS or JavaScript. Semantic colours link to the
            palette token they point at.
          </p>
        }
      >
        <TokenExplorer tokens={tokens} />
      </TokenSection>
    </DocShell>
  )
}
