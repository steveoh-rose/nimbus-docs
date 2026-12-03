import { fontTokens, toPx, type Token } from "@/lib/tokens"

const PANGRAM = "The quick brown fox jumps over the lazy dog"

const WEIGHT_NAMES: Record<string, string> = { "400": "Regular", "600": "SemiBold" }

/** Font specimens: one block per family token, with a pangram at every weight the tokens ship. */
export function FontSpecimens() {
  const { families, weights } = fontTokens()
  const shipped = [...new Set(weights.map((w) => w.value))].sort((a, b) => Number(b) - Number(a))
  return (
    <div className="not-prose space-y-8">
      {families.map((family) => {
        const name = family.value.split(",")[0].replace(/['"]/g, "")
        return (
          <div key={family.name}>
            <div className="flex items-baseline justify-between border-b pb-2">
              <h3 className="text-[0.9rem] tracking-wide text-foreground">{name}</h3>
              <code className="font-mono text-[0.72rem] text-muted-foreground">{family.name.slice(2)}</code>
            </div>
            <div className="mt-4 grid items-center gap-4 sm:grid-cols-[140px_1fr]">
              <div className="text-[4rem] leading-none font-semibold text-foreground" style={{ fontFamily: `var(${family.name})` }}>
                Aa
              </div>
              <dl className="grid grid-cols-[90px_1fr] gap-x-6 gap-y-1.5 text-[0.85rem]" style={{ fontFamily: `var(${family.name})` }}>
                {shipped.map((w) => (
                  <div key={w} className="contents">
                    <dt className="text-foreground/80" style={{ fontWeight: Number(w) }}>
                      {WEIGHT_NAMES[w] ?? w}
                    </dt>
                    <dd className="text-foreground" style={{ fontWeight: Number(w) }}>
                      {PANGRAM}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Split a CSS font shorthand ("600 2.50rem/3.21rem 'Open Sans', sans-serif") into its parts. */
function parseFont(value: string) {
  const m = /^(\d+)\s+([\d.]+r?em|[\d.]+px)\/([\d.]+r?em|[\d.]+px)\s+(.+)$/.exec(value.trim())
  if (!m) return null
  return { weight: m[1], size: m[2], lineHeight: m[3], family: m[4].split(",")[0].replace(/['"]/g, "") }
}

function labelFor(token: Token, group: string) {
  return token.name
    .slice(`--font-${group}-`.length)
    .split("-")
    .map((p, i) => (i === 0 ? p.charAt(0).toUpperCase() + p.slice(1) : p))
    .join(" ")
}

/** A type-scale group: each style rendered at its real size, with weight / size / line height alongside. */
export function TypeScale({ group, title }: { group: "heading" | "body" | "article" | "community"; title: string }) {
  const f = fontTokens()
  const tokens = { heading: f.headings, body: f.body, article: f.article, community: f.community }[group]
  const rows = tokens.map((t) => ({ t, font: parseFont(t.value) })).filter((r) => r.font)
  const family = rows[0]?.font?.family
  return (
    <div className="not-prose mt-8">
      <h3 className="font-heading text-[0.95rem] font-semibold text-foreground">{title}</h3>
      {family ? (
        <div className="mt-3 border-b pb-3">
          <div className="text-[0.6rem] tracking-[0.08em] text-muted-foreground uppercase">Font family</div>
          <div className="text-[0.8rem] font-semibold text-foreground">{family}</div>
        </div>
      ) : null}
      <div className="divide-y">
        {rows.map(({ t, font }) => {
          const px = toPx(font!.size)
          return (
            <div key={t.name} className="grid items-center gap-4 py-3 sm:grid-cols-[1fr_150px]">
              <div
                className="min-w-0 truncate text-foreground"
                style={{ fontFamily: `'${font!.family}'`, fontWeight: Number(font!.weight), fontSize: px, lineHeight: `${toPx(font!.lineHeight)}px` }}
              >
                {labelFor(t, group)} ({px}px)
              </div>
              <div className="text-[0.66rem] leading-snug text-muted-foreground">
                <code className="font-mono text-foreground/80">{t.name.slice(2)}</code>
                <br />
                Weight: {WEIGHT_NAMES[font!.weight] ?? font!.weight} ({font!.weight})
                <br />
                Size: {px}px · Line height: {toPx(font!.lineHeight)}px
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
