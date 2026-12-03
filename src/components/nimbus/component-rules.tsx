import Link from "next/link"
import { slug } from "github-slugger"
import { CheckCircle, CancelCircle } from "@nimbus/assets/icons/app"

import { cn } from "@/lib/utils"
import { MdxBody } from "@/components/nimbus/mdx-body"
import type { ComponentRules, DoDont } from "@/lib/component-rules"

/** Overview / Usage tabs under a component's hero. They're links, so each tab has its own URL and TOC. */
export function ComponentTabs({ slug, active }: { slug: string; active: "overview" | "usage" }) {
  const tabs = [
    { key: "overview", label: "Overview", href: `/docs/components/${slug}` },
    { key: "usage", label: "Usage", href: `/docs/components/${slug}/usage` },
  ] as const
  return (
    <nav aria-label="Component documentation" className="mb-10 flex gap-2 border-b-2 border-[var(--border)] sm:mx-8">
      {tabs.map((t) => (
        <Link
          key={t.key}
          href={t.href}
          aria-current={t.key === active ? "page" : undefined}
          className={cn(
            "-mb-[2px] border-b-2 px-4 py-2.5 text-[0.9rem] transition-colors",
            t.key === active
              ? "border-[var(--color-primary-300)] font-semibold text-foreground"
              : "border-transparent text-foreground/70 hover:text-foreground"
          )}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  )
}

/** The rules file's front matter as a quick reference card. */
export function RulesAtAGlance({ rules }: { rules: ComponentRules }) {
  const m = rules.meta
  const rows: Array<[string, string | undefined]> = [
    ["Purpose", m.purpose],
    ["Primary action", m.primaryUserAction],
    ["Inputs", m.keyInputs],
    ["Use when", m.recommendedWhen],
    ["Don't use when", m.recommendedNotWhen],
  ]
  const shown = rows.filter((r): r is [string, string] => !!r[1])
  if (!shown.length) return null
  return (
    <section id="at-a-glance" className="not-prose mb-10 scroll-mt-28">
      <h2 className="mb-4 font-heading text-[1.6rem] font-semibold tracking-[-0.01em] text-foreground">At a glance</h2>
      <dl className="divide-y overflow-hidden rounded-lg border">
        {shown.map(([label, value]) => (
          <div key={label} className="grid gap-1 px-4 py-3 sm:grid-cols-[150px_1fr] sm:gap-4">
            <dt className="text-[0.8rem] font-semibold text-foreground">{label}</dt>
            <dd className="text-[0.88rem] leading-relaxed text-foreground/85">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** "Usage guidance" (tips, when to use, when to use something else) as markdown. */
export function rulesGuidanceMarkdown(rules: ComponentRules) {
  if (!rules.guidance.length) return ""
  return `## Usage guidance\n\n${rules.guidance.map((s) => `### ${s.title}\n\n${s.body}`).join("\n\n")}\n`
}

export function rulesGuidanceHeadings(rules: ComponentRules) {
  if (!rules.guidance.length) return []
  return [
    { depth: 2 as const, text: "Usage guidance", slug: "usage-guidance" },
    ...rules.guidance.map((s) => ({ depth: 3 as const, text: s.title, slug: slugify(s.title) })),
  ]
}

/** Same algorithm rehype-slug uses for heading ids, so TOC links match. */
const slugify = (s: string) => slug(s)

function DoDontCards({ value }: { value: DoDont }) {
  const card = (tone: "do" | "dont", items: string[]) => (
    <div
      className={cn(
        "rounded-lg border p-5",
        tone === "do"
          ? "border-[var(--color-success-200)] bg-[var(--color-success-100)]"
          : "border-[var(--color-error-200)] bg-[var(--color-error-100)]"
      )}
    >
      <div
        className={cn(
          "mb-3 flex items-center gap-2 font-heading font-semibold",
          tone === "do" ? "text-[var(--color-success-500)]" : "text-[var(--color-error-500)]"
        )}
      >
        {tone === "do" ? <CheckCircle className="size-5" /> : <CancelCircle className="size-5" />}
        {tone === "do" ? "Do" : "Don't"}
      </div>
      <ul className="space-y-2 text-[0.9rem] leading-relaxed text-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-current opacity-50" />
            <span>{item.replace(/^(Do|Don't|Don’t)\s+/, (m) => m.charAt(0).toUpperCase() + m.slice(1))}</span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="not-prose grid gap-4 md:grid-cols-2">
      {value.do.length ? card("do", value.do) : null}
      {value.dont.length ? card("dont", value.dont) : null}
    </div>
  )
}

/** Everything on the Usage tab, in the rules file's order. */
export function RulesUsage({ rules }: { rules: ComponentRules }) {
  const md = [
    rules.usageIntro ?? "",
    ...rules.usage.map((s) => `## ${s.title}\n\n${s.body}`),
  ]
    .filter(Boolean)
    .join("\n\n")
  return (
    <div>
      {md ? <MdxBody source={md} format="md" /> : null}
      {rules.doDont ? (
        <section id="design-do-and-dont" className="mt-10 scroll-mt-28">
          <h2 className="mb-4 font-heading text-[1.6rem] font-semibold tracking-[-0.01em] text-foreground">
            Design do and don&apos;t
          </h2>
          <DoDontCards value={rules.doDont} />
        </section>
      ) : null}
      {rules.implementation ? (
        <div className="mt-10">
          <MdxBody source={`## Implementation notes\n\n${rules.implementation}`} format="md" />
        </div>
      ) : null}
    </div>
  )
}

export function rulesUsageHeadings(rules: ComponentRules) {
  return [
    ...rules.usage.map((s) => ({ depth: 2 as const, text: s.title, slug: slugify(s.title) })),
    ...(rules.doDont ? [{ depth: 2 as const, text: "Design do and don't", slug: "design-do-and-dont" }] : []),
    ...(rules.implementation ? [{ depth: 2 as const, text: "Implementation notes", slug: "implementation-notes" }] : []),
  ]
}
