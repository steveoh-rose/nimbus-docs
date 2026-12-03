"use client"

import * as React from "react"
import { Cancel, ChevronDown, Link as LinkIcon, MoreHorizontal, Search } from "@nimbus/assets/icons/app"

import { cn } from "@/lib/utils"
import { TOKEN_CATEGORIES, categoryId } from "@/lib/token-categories"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type ExplorerToken = {
  /** CSS custom property name, e.g. --color-primary-300 */
  name: string
  value: string
  category: string
  /** For semantic tokens: the token this one points at (CSS name). */
  alias?: string
}


const FORMATS = ["Figma", "SCSS", "CSS", "JavaScript"] as const
type Format = (typeof FORMATS)[number]

function formatName(cssName: string, format: Format) {
  const bare = cssName.replace(/^--/, "")
  if (format === "SCSS") return `$${bare}`
  if (format === "CSS") return `var(${cssName})`
  if (format === "JavaScript") return bare.replace(/-([a-z0-9])/g, (_m, c: string) => c.toUpperCase())
  return bare
}

const anchorFor = (cssName: string) => `token-${cssName.replace(/^--/, "")}`

function Glyph({ token }: { token: ExplorerToken }) {
  if (token.category === "Color")
    return <span aria-hidden className="size-4 shrink-0 rounded-[3px] border" style={{ background: `var(${token.name})` }} />
  if (token.category === "Shadow")
    return <span aria-hidden className="size-4 shrink-0 rounded-[3px] bg-white" style={{ boxShadow: `var(${token.name})` }} />
  if (token.category === "Spacing") return <span aria-hidden className="h-1.5 w-4 shrink-0 rounded-full bg-[var(--color-primary-300)]" />
  return (
    <span aria-hidden className="w-4 shrink-0 text-center text-[0.8rem] font-semibold text-foreground">
      A
    </span>
  )
}

function TokenRow({ token, format }: { token: ExplorerToken; format: Format }) {
  const name = formatName(token.name, format)
  return (
    <div id={anchorFor(token.name)} className="flex scroll-mt-28 items-center gap-4 px-3.5 py-2.5 target:bg-[var(--color-primary-100)]">
      <Glyph token={token} />
      <code className="min-w-0 flex-1 truncate text-[0.8rem] text-foreground">{name}</code>
      {token.alias ? (
        <a
          href={`#${anchorFor(token.alias)}`}
          className="flex shrink-0 items-center gap-1.5 text-[0.72rem] text-foreground/80 hover:text-foreground"
        >
          {token.category === "Color" ? (
            <span aria-hidden className="size-3.5 rounded-[3px] border" style={{ background: `var(${token.alias})` }} />
          ) : null}
          <span className="underline underline-offset-2">{formatName(token.alias, format)}</span>
          <LinkIcon aria-hidden className="size-3 text-muted-foreground" />
        </a>
      ) : (
        <span className="max-w-[45%] shrink-0 truncate font-mono text-[0.7rem] text-muted-foreground uppercase">{token.value}</span>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions for ${name}`}
          className="flex size-6 shrink-0 items-center justify-center rounded text-foreground/70 hover:bg-muted hover:text-foreground"
        >
          <MoreHorizontal className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {FORMATS.map((f) => (
            <DropdownMenuItem key={f} onSelect={() => navigator.clipboard.writeText(formatName(token.name, f))}>
              Copy {f} name
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem onSelect={() => navigator.clipboard.writeText(token.value)}>Copy value</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

/** Searchable, filterable list of every token, grouped by category, in the naming format you pick. */
export function TokenExplorer({ tokens }: { tokens: ExplorerToken[] }) {
  const [query, setQuery] = React.useState("")
  const [format, setFormat] = React.useState<Format>("Figma")
  const [filters, setFilters] = React.useState<string[]>([])

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const matches = tokens.filter((t) => {
      if (filters.length && !filters.includes(t.category)) return false
      if (!q) return true
      return [t.name, t.value, t.alias ?? "", formatName(t.name, format)].some((s) => s.toLowerCase().includes(q))
    })
    return TOKEN_CATEGORIES.map((c) => ({ category: c, items: matches.filter((t) => t.category === c) })).filter(
      (g) => g.items.length
    )
  }, [tokens, query, filters, format])

  const toggle = (c: string) => setFilters((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c]))

  return (
    <div className="not-prose">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-10 min-w-[260px] flex-1 items-center gap-2 rounded-md border bg-background pr-2 pl-3 focus-within:ring-2 focus-within:ring-[var(--color-primary-200)]">
          <Search aria-hidden className="size-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tokens"
            aria-label="Search tokens"
            className="h-full min-w-0 flex-1 bg-transparent text-[0.85rem] outline-none placeholder:text-muted-foreground"
          />
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 rounded px-1.5 py-1 text-[0.8rem] text-foreground hover:bg-muted">
              Filter
              {filters.length ? (
                <span className="rounded bg-[var(--color-bg-200)] px-1.5 text-[0.7rem]">{filters.length}</span>
              ) : null}
              <ChevronDown aria-hidden className="size-3.5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {TOKEN_CATEGORIES.map((c) => (
                <DropdownMenuCheckboxItem
                  key={c}
                  checked={filters.includes(c)}
                  onCheckedChange={() => toggle(c)}
                  onSelect={(e) => e.preventDefault()}
                >
                  {c}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div role="radiogroup" aria-label="Name format" className="flex h-10 items-center gap-0.5 rounded-md bg-[var(--color-bg-200)] p-1">
          {FORMATS.map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={format === f}
              onClick={() => setFormat(f)}
              className={cn(
                "h-full rounded px-3 text-[0.8rem] transition-colors",
                format === f ? "bg-background font-semibold text-foreground shadow-sm" : "text-foreground/75 hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filters.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => toggle(c)}
              className="inline-flex items-center gap-1.5 rounded bg-[var(--color-bg-200)] px-2 py-1 text-[0.8rem] text-foreground hover:bg-muted"
            >
              {c}
              <Cancel aria-label={`Remove ${c} filter`} className="size-3" />
            </button>
          ))}
        </div>
      ) : null}

      {grouped.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">No tokens match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="mt-6 space-y-8">
          {grouped.map((g) => (
            <section key={g.category} id={categoryId(g.category)} className="scroll-mt-28">
              <h3 className="mb-2.5 text-[0.9rem] text-foreground">
                {g.category === "Color" ? "Colors" : g.category}{" "}
                <span className="text-muted-foreground">({g.items.length})</span>
              </h3>
              <div className="divide-y overflow-hidden rounded-md border">
                {g.items.map((t) => (
                  <TokenRow key={t.name} token={t} format={format} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
