import type { Heading } from "@/lib/mdx"
import { TableOfContents } from "@/components/table-of-contents"
import { SectionKicker } from "@/components/section-kicker"
import { SectionHeroArt } from "@/components/section-hero-art"
import { BrandBackdrop } from "@/components/brand/brand-backdrop"

/**
 * Page frame used by every docs page: a hero card (section kicker, title, description, the
 * section's brand shapes), the page body, and the "On this page" list on the right.
 */
export function DocShell({
  title,
  description,
  kicker,
  headings = [],
  actions,
  tabs,
  children,
}: {
  title: string
  description?: React.ReactNode
  /** Overrides the kicker text (defaults to the section name). */
  kicker?: string
  headings?: Heading[]
  /** Pill links shown under the description (React Aria docs, Source, ...). */
  actions?: React.ReactNode
  /** Rendered directly under the hero, above the body (e.g. Overview / Usage tabs). */
  tabs?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-12">
      <article className="min-w-0 flex-1 pt-10 pb-20">
        <header className="relative isolate mb-10 overflow-hidden rounded-[24px] px-6 py-10 sm:px-9 sm:py-12">
          <BrandBackdrop rings={false} hatch={false} />
          <SectionHeroArt />
          <div className="relative max-w-[min(100%,40rem)]">
            <SectionKicker label={kicker} />
            <h1 className="scroll-mt-32 font-heading text-[2.4rem] leading-[1.1] font-semibold tracking-[-0.01em] text-foreground sm:text-[3rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-3 max-w-[62ch] text-[1rem] leading-relaxed text-foreground/85">{description}</p>
            ) : null}
            {actions ? <div className="mt-6 flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        </header>
        {tabs}
        <div className="px-0 sm:px-8">{children}</div>
      </article>
      <TableOfContents headings={headings} />
    </div>
  )
}
