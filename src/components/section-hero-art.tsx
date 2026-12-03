"use client"

import { usePathname } from "next/navigation"

import { Shape } from "@/components/brand/brand-art"
import { sectionOf, sectionTheme } from "@/lib/nav-config"

/** The two brand shapes on a page hero: one clipped at the top right, one rising from the bottom edge. */
export function SectionHeroArt() {
  const { hero } = sectionTheme(sectionOf(usePathname()))
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <span className="absolute -top-[38px] -right-[34px] hidden sm:block">
        <Shape name={hero.top} size={200} gradient={hero.topGradient} />
      </span>
      <span className="absolute right-[18%] -bottom-[62px] hidden md:block">
        <Shape name={hero.bottom} size={140} gradient={hero.bottomGradient} />
      </span>
    </div>
  )
}
