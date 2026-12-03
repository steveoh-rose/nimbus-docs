"use client"

import { usePathname } from "next/navigation"

import { sectionOf, sectionTheme } from "@/lib/nav-config"

/** Kicker naming the page's section, in that section's accent colour (or an explicit label). */
export function SectionKicker({ label }: { label?: string }) {
  const section = sectionOf(usePathname())
  const text = label ?? section
  return text ? (
    <p className="mb-2 text-[0.95rem] font-semibold" style={{ color: sectionTheme(section).accent }}>
      {text}
    </p>
  ) : null
}
