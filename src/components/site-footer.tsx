import Link from "next/link"

import { BrandBackdrop } from "@/components/brand/brand-backdrop"
import { NimbusLogo, Trail } from "@/components/brand/brand-art"
import { GitHubMarkIcon } from "@/components/icons"
import { footerNav, siteConfig } from "@/lib/nav-config"

export function SiteFooter() {
  return (
    <footer className="relative isolate mt-auto overflow-hidden text-white">
      <BrandBackdrop tone="navy" hatch={false} />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 hidden opacity-50 lg:block">
        <Trail name="zig" width={420} progress={1} />
      </div>
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 pt-14 pb-10 lg:grid-cols-[300px_1fr] lg:gap-[240px] lg:px-8">
        <div>
          <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
            <NimbusLogo width={260} color="#fff" />
          </Link>
          <p className="mt-5 font-heading text-[1.15rem] font-semibold text-[var(--color-brand-aqua)]">
            collaborate. accelerate.
          </p>
          <p className="mt-3 max-w-[38ch] text-[0.875rem] leading-relaxed text-white/75">
            Nimbus is the design system behind Console Connect. Built from accessible components, tokens, and
            patterns to help you create cohesive, customisable user experiences.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {footerNav.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-heading text-[0.8rem] font-semibold text-white">{col.title}</h2>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[0.85rem] text-white/70 transition-colors hover:text-white">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="relative border-t border-white/10 bg-[var(--color-brand-navy)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-end px-4 py-4 lg:px-8">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-white/60 transition-colors hover:text-white"
          >
            <GitHubMarkIcon className="size-4 text-white" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
