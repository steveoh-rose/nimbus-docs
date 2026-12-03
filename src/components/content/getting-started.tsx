import Image from "next/image"
import { OpenInNew, InfoOutline } from "@nimbus/assets/icons/app"
import { BookOpenText } from "lucide-react"

import { cn } from "@/lib/utils"
import { BrandGlyph } from "@/components/content/brand-glyph"
import figmaLogo from "@/nimbus/docs/assets/figma-logo.png"
import githubLogo from "@/nimbus/docs/assets/github-logo.png"

/* ------------------------------------------------------------------ Principles */

const PRINCIPLES = [
  { title: "Efficiency", icon: "Speed", gradient: "luscious-green" },
  { title: "Simplicity", icon: "Toggle", gradient: "luscious-green" },
  { title: "Inclusivity", icon: "Network", gradient: "blue-hour" },
] as const

/** The three Nimbus principles, each on a soft circle with its brand icon. */
export function Principles() {
  return (
    <ul className="not-prose my-8 flex flex-wrap gap-12">
      {PRINCIPLES.map((p) => (
        <li key={p.title} className="flex w-[120px] flex-col items-center gap-5">
          <span className="flex size-[120px] items-center justify-center rounded-full bg-[var(--color-bg-200)]">
            <BrandGlyph name={p.icon} gradient={p.gradient} size={76} />
          </span>
          <span className="font-heading text-[1.05rem] font-semibold text-foreground">{p.title}</span>
        </li>
      ))}
    </ul>
  )
}

/* ------------------------------------------------------------------ Feedback card */

export function FeedbackCard({ href, children }: { href: string; children?: React.ReactNode }) {
  return (
    <div className="not-prose my-8 max-w-[285px] rounded-lg border bg-background p-6">
      <div className="flex items-center gap-3">
        <BrandGlyph name="Discussion" gradient="purple-rain" size={36} />
        <p className="font-heading text-[1.05rem] font-semibold text-foreground">Help us improve</p>
      </div>
      <p className="mt-4 text-[0.95rem] leading-relaxed text-foreground/90">
        {children ?? "Tell us what's working, what's not, what's missing!"}
      </p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-[var(--color-primary-300)] hover:underline"
      >
        Give us feedback <OpenInNew className="size-4" />
      </a>
    </div>
  )
}

/* ------------------------------------------------------------------ Info callout */

export function InfoCallout({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-8 flex gap-3 rounded-r-md border-l-4 border-[var(--color-primary-300)] bg-[var(--color-primary-100)] px-4 py-3.5 text-[0.93rem] leading-relaxed text-[var(--color-primary-500)] [&_a]:font-semibold [&_a]:text-[var(--color-primary-300)] [&_a:hover]:underline">
      <InfoOutline aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="[&_p]:m-0 [&_p+p]:mt-2">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ Resource cards */

type ResourceIcon = "figma" | "npm" | "github" | "guide"

function ResourceGlyph({ icon }: { icon: ResourceIcon }) {
  if (icon === "figma") return <Image src={figmaLogo} alt="" height={20} style={{ width: "auto", height: 20 }} />
  if (icon === "github") return <Image src={githubLogo} alt="" width={20} height={20} style={{ width: 20, height: 20 }} />
  if (icon === "npm")
    return (
      <span aria-hidden className="inline-flex h-3.5 items-center bg-[#cb3837] px-1 font-mono text-[9px] leading-none font-bold text-white">
        npm
      </span>
    )
  return <BookOpenText aria-hidden className="size-5 text-[var(--color-brand-blue)]" />
}

/** Grid of small cards linking to libraries, packages and guides. */
export function ResourceGrid({ children }: { children: React.ReactNode }) {
  return <div className="not-prose my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
}

export function ResourceCard({
  icon,
  title,
  href,
  children,
}: {
  icon: ResourceIcon
  title: string
  href?: string
  children: React.ReactNode
}) {
  const body = (
    <>
      <ResourceGlyph icon={icon} />
      <p className="mt-3 border-b pb-3 font-heading text-[0.9rem] font-semibold text-foreground">{title}</p>
      <p className="mt-3 text-[0.75rem] leading-relaxed text-foreground/80">{children}</p>
    </>
  )
  const cls = "block rounded-lg border bg-background p-4"
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className={cn(cls, "transition-shadow hover:shadow-[var(--shadow-soft)]")}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  )
}

/* ------------------------------------------------------------------ Figures */

/** Pale lavender panel that frames a product screenshot, as in the designer contribution steps. */
export function ScreenshotPanel({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-lg bg-[color-mix(in_srgb,var(--color-brand-purple)_6%,white)] p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="mx-auto h-auto max-w-full" />
    </div>
  )
}

/* ------------------------------------------------------------------ Guide cards */

/** Engineering guide card (Confluence-style). Without an href it renders as a plain card. */
export function GuideCard({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <ResourceCard icon="guide" title={title} href={href}>
      {children}
    </ResourceCard>
  )
}
