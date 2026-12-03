"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { sectionOf, sectionTheme, sidebarNav } from "@/lib/nav-config"

/**
 * Sidebar list. On desktop it shows only the current section (the header tabs pick the
 * section); the mobile sheet passes `all` to show every section.
 */
export function DocsNavList({
  onNavigate,
  className,
  all,
}: {
  onNavigate?: () => void
  className?: string
  all?: boolean
}) {
  const pathname = usePathname()
  const current = sectionOf(pathname)
  const groups = all || !current ? sidebarNav : sidebarNav.filter((g) => g.section === current)
  // Exact match, else the longest item href that prefixes the path (e.g. a component's /usage tab).
  const hrefs = sidebarNav.flatMap((g) => g.items.map((i) => i.href))
  const activeHref =
    hrefs.find((h) => h === pathname) ??
    hrefs.filter((h) => pathname.startsWith(`${h}/`)).sort((a, b) => b.length - a.length)[0]

  return (
    <nav className={cn("flex flex-col", className)}>
      {groups.map((group, i) => {
        const newSection = groups[i - 1]?.section !== group.section
        const bar = sectionTheme(group.section).bar
        return (
          <div key={`${group.section}-${group.title ?? ""}`} className={cn(newSection && i > 0 && "mt-8")}>
            {newSection ? (
              <h4 className="mb-3 font-heading text-[1rem] font-semibold text-foreground">{group.section}</h4>
            ) : null}
            {group.title ? (
              <h5 className="mt-6 mb-2 text-[0.65rem] font-semibold tracking-[0.04em] text-muted-foreground uppercase">
                {group.title}
              </h5>
            ) : null}
            <ul className="flex flex-col gap-1">
              {group.items.map((item) => {
                const active = activeHref === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center justify-between gap-2 rounded-md px-3 py-[7px] text-[0.875rem] transition-colors",
                        active
                          ? "bg-[var(--color-bg-200)] font-semibold text-foreground"
                          : "text-foreground/85 hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {active ? (
                        <span
                          aria-hidden
                          className="absolute top-0 bottom-0 left-0 w-[3px] rounded-l-md"
                          style={{ background: bar.replace("90deg", "180deg") }}
                        />
                      ) : null}
                      <span>{item.title}</span>
                      {item.badge ? (
                        <span className="rounded-md bg-[var(--color-primary-100)] px-2 py-0.5 text-[0.75rem] font-semibold text-[var(--color-primary-300)]">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

export function DocsSidebar({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "sticky top-16 hidden h-[calc(100vh-4rem)] w-[240px] shrink-0 overflow-y-auto border-r py-10 pr-3 pl-1 lg:block",
        className
      )}
    >
      <DocsNavList />
    </aside>
  )
}
