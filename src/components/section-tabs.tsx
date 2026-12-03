"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { sectionOf, sectionTabs, sectionTheme } from "@/lib/nav-config"

/** Header tab row. The active section is underlined with that section's accent bar. */
export function SectionTabs() {
  const pathname = usePathname()
  const active = sectionOf(pathname)

  return (
    <nav aria-label="Sections" className="flex items-center gap-7">
      {sectionTabs.map((tab) => {
        const isActive = active === tab.title
        return (
          <Link
            key={tab.title}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative flex h-10 shrink-0 items-center text-[0.875rem] font-semibold text-foreground transition-colors",
              !isActive && "hover:text-[var(--color-primary-300)]"
            )}
          >
            {tab.title}
            {isActive ? (
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                style={{ background: sectionTheme(active).bar }}
              />
            ) : null}
          </Link>
        )
      })}
    </nav>
  )
}
