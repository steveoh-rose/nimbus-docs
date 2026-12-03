import { cn } from "@/lib/utils"

/** Page section with an anchored h2 and intro copy, styled like the designs' token pages. */
export function TokenSection({
  id,
  title,
  intro,
  children,
  className,
}: {
  id: string
  title: string
  intro?: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 pb-12", className)}>
      <h2 className="font-heading text-[1.6rem] leading-tight font-semibold tracking-[-0.01em] text-foreground">{title}</h2>
      {intro ? <div className="mt-3 max-w-[72ch] space-y-3 text-[0.95rem] leading-relaxed text-foreground/85">{intro}</div> : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  )
}

/** Sub-heading inside a token section (e.g. "Global tokens", "Graphite"). */
export function TokenSubheading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="mt-8 mb-3 scroll-mt-28 font-heading text-[0.95rem] font-semibold text-foreground">
      {children}
    </h3>
  )
}

/**
 * Card used on the Shadow and Borders pages: a tinted preview well on the left, and the token
 * name, description and spec on the right.
 */
export function SpecCard({
  name,
  description,
  spec,
  preview,
}: {
  name: string
  description: React.ReactNode
  spec: React.ReactNode
  preview: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[112px_1fr] overflow-hidden rounded-lg border bg-background sm:grid-cols-[140px_1fr]">
      <div className="flex items-center justify-center bg-[var(--color-bg-200)] p-5">{preview}</div>
      <div className="flex flex-col p-5">
        <code className="font-mono text-[12.5px] text-foreground">{name}</code>
        <p className="mt-2 text-[0.85rem] leading-snug text-foreground/85">{description}</p>
        <div className="mt-auto border-t pt-3 text-[0.72rem] leading-relaxed text-muted-foreground">{spec}</div>
      </div>
    </div>
  )
}

export function SpecGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-5 md:grid-cols-2">{children}</div>
}

/** Plain bordered table with a tinted header row, as on the Dimension page. */
export function ScaleTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full text-left text-[0.8rem] tabular-nums">
        <thead className="bg-[var(--color-bg-200)] text-[0.75rem] text-foreground">
          <tr>
            {columns.map((c, i) => (
              <th key={i} className="px-3 py-2.5 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((cells, r) => (
            <tr key={r}>
              {cells.map((cell, i) => (
                <td key={i} className="px-3 py-2.5 align-middle text-foreground/85">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** The gradient bar used to visualise a size on the Dimension page. */
export function SizeBar({ px, max }: { px: number; max: number }) {
  if (px <= 0) return null
  return (
    <span
      aria-hidden
      className="block h-3.5 rounded-[3px]"
      style={{
        width: `${Math.max(2, (px / max) * 100)}%`,
        background: "linear-gradient(90deg, var(--color-brand-purple), var(--color-brand-aqua))",
      }}
    />
  )
}
