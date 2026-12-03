import fs from "node:fs"
import path from "node:path"
import Link from "next/link"
import { ArrowRight } from "@nimbus/assets/icons/app"
import { CirclePlay } from "lucide-react"

import { HeroPanels } from "@/components/nimbus/hero-panels"
import { BrandBackdrop, Floating } from "@/components/brand/brand-backdrop"
import { NimbusLogo, Shape, Snake, type ShapeName } from "@/components/brand/brand-art"
import type { GradientName } from "@/components/brand/brand-constants"
import { reelData } from "@/lib/reel-data"
import { listContent } from "@/lib/content"
import { sidebarNav } from "@/lib/nav-config"

function syncInfo() {
  try {
    const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src", "nimbus", "SOURCE.json"), "utf8"))
    return meta.sources as Record<string, { version: string }>
  } catch {
    return null
  }
}

function SectionHeading({
  kicker,
  title,
  children,
  id,
}: {
  kicker: string
  title: string
  children?: React.ReactNode
  id?: string
}) {
  return (
    <div>
      <p className="text-[0.8rem] font-semibold text-[var(--color-brand-purple)]">{kicker}</p>
      <h2 id={id} className="mt-2 scroll-mt-24 font-heading text-[1.75rem] leading-tight font-semibold text-foreground">
        {title}
      </h2>
      {children ? <p className="mt-3 max-w-[68ch] text-[0.95rem] leading-relaxed text-foreground/80">{children}</p> : null}
    </div>
  )
}

const pill =
  "inline-flex h-10 items-center gap-2 rounded-full px-5 text-[0.9rem] font-semibold transition-all hover:-translate-y-0.5 focus-visible:-translate-y-0.5"

export default function Home() {
  const { stats } = reelData()
  const patternCount = listContent("patterns").length
  const tokenPages = sidebarNav.filter((g) => g.section === "Design tokens").reduce((n, g) => n + g.items.length, 0)
  const guidePages = sidebarNav.filter((g) => g.section === "Getting started").reduce((n, g) => n + g.items.length, 0)
  const sources = syncInfo()

  const explore: Array<{
    href: string
    title: string
    meta: string
    body: string
    link: string
    shape: ShapeName
    gradient: GradientName
  }> = [
    {
      href: "/docs/introduction",
      title: "Getting started",
      meta: `${guidePages} guides`,
      body: "Set up Nimbus, find the Figma libraries and learn how to contribute.",
      link: "Get started",
      shape: "gem",
      gradient: "luscious-green",
    },
    {
      href: "/docs/foundations/overview",
      title: "Design tokens",
      meta: `${tokenPages} pages`,
      body: "Searchable tokens, colours, type, dimension, shadow and borders.",
      link: "See design tokens",
      shape: "circle",
      gradient: "purple-rain",
    },
    {
      href: "/docs/components",
      title: "Components",
      meta: `${stats.components} components`,
      body: "Core primitives and complex components, each with live, editable examples.",
      link: "All components",
      shape: "corner",
      gradient: "luscious-green",
    },
    {
      href: "/docs/patterns/overview",
      title: "Patterns",
      meta: `${patternCount} patterns`,
      body: "Recurring UI behaviour, like form validation, built from Nimbus components.",
      link: "All patterns",
      shape: "capsule",
      gradient: "the-way-of-water",
    },
  ]

  return (
    <div className="flex flex-1 flex-col">
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative isolate overflow-hidden">
        <BrandBackdrop hatch={false} />
        <Floating className="top-[22%] -left-16 hidden md:block" rotate={-10} duration={11}>
          <Shape name="flower" size={220} gradient="blue-hour" />
        </Floating>
        <Floating className="top-10 -right-8 hidden md:block" duration={12} bob={-8} sway={2}>
          <Snake size={260} gradient="the-way-of-water" />
        </Floating>
        <Floating className="-right-20 bottom-[12%] hidden md:block" duration={10} bob={-12}>
          <Shape name="circle" size={300} gradient="the-way-of-water" />
        </Floating>

        <div className="relative mx-auto flex max-w-[900px] flex-col items-center px-4 pt-20 pb-36 text-center lg:pt-24 lg:pb-44">
          <h1 className="sr-only">Nimbus design system</h1>
          <NimbusLogo animated width="min(620px, 82vw)" />
          <p className="nb-fade-up mt-10 max-w-[52ch] text-[0.95rem] leading-relaxed text-foreground/85">
            Nimbus is the design system for Console Connect. Built from accessible components, tokens, and patterns to
            help you create cohesive, customisable user experiences.
          </p>
          <div className="nb-fade-up mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/docs/introduction" className={`${pill} bg-[var(--color-brand-navy)] text-white shadow-[var(--shadow-lift)]`}>
              Get started <ArrowRight className="size-4" />
            </Link>
            <Link href="/docs/components" className={`${pill} border bg-background text-foreground shadow-[var(--shadow-soft)]`}>
              Browse components
            </Link>
          </div>
          {sources ? (
            <p className="nb-fade-up mt-6 flex flex-wrap items-center justify-center gap-x-2.5 text-[0.7rem] text-muted-foreground">
              <span>nimbus-ui v{sources["nimbus-ui"].version}</span>
              <span aria-hidden>•</span>
              <span>cc-design-tokens v{sources["cc-design-tokens"].version}</span>
              <span aria-hidden>•</span>
              <span>nimbus-assets v{sources["nimbus-assets"].version}</span>
            </p>
          ) : null}
          <Link
            href="/showcase"
            className="nb-fade-up mt-8 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-[var(--color-primary-300)] hover:underline"
          >
            <CirclePlay aria-hidden className="size-4" />
            Show reel
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------------------ Explore */}
      <section className="mx-auto w-full max-w-[1080px] px-4 pt-20 lg:px-0">
        <div className="mb-10">
          <SectionHeading kicker="Explore" title="Find your way around" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex min-h-[264px] flex-col overflow-hidden rounded-xl border bg-background p-6 pt-16 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              <span aria-hidden className="absolute -top-12 -right-8 transition-transform duration-500 group-hover:rotate-[12deg]">
                <Shape name={card.shape} size={150} gradient={card.gradient} />
              </span>
              <span className="relative text-[0.75rem] text-muted-foreground">{card.meta}</span>
              <h3 className="mt-2 font-heading text-[1.1rem] font-semibold text-foreground">{card.title}</h3>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-foreground/75">{card.body}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.8rem] font-semibold text-[var(--color-primary-300)]">
                {card.link}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ Live components */}
      <section className="mx-auto w-full max-w-[1080px] px-4 py-20 lg:px-0">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker="Components" title={`${stats.components} components`}>
            Every example on this site is a working Nimbus component on React Aria. Open the menu, pick a state, tab
            through the form.
          </SectionHeading>
          <Link href="/docs/components" className="group inline-flex items-center gap-2 text-[0.85rem] font-semibold text-[var(--color-primary-300)]">
            All components
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <HeroPanels />
      </section>
    </div>
  )
}
