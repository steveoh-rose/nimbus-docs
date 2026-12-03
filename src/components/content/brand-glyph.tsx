"use client"

import { useSyncExternalStore, type ComponentType, type SVGProps } from "react"
import * as BrandIcons from "@nimbus/assets/icons/brand"

import type { GradientName } from "@/components/brand/brand-constants"

type BrandIcon = ComponentType<SVGProps<SVGSVGElement> & { gradient?: GradientName; contrastMode?: "light" | "dark" }>
const icons = BrandIcons as unknown as Record<string, BrandIcon>
const noopSubscribe = () => () => {}

/** One nimbus-assets brand icon. Rendered client-side only (each icon mints a random gradient id). */
export function BrandGlyph({
  name,
  gradient = "the-way-of-water",
  size = 48,
  label,
}: {
  name: string
  gradient?: GradientName
  size?: number
  label?: string
}) {
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const Icon = icons[name]
  if (!Icon) return null
  return (
    <span className="inline-flex" style={{ fontSize: size }}>
      {isClient ? (
        <Icon gradient={gradient} aria-label={label} aria-hidden={label ? undefined : true} role={label ? "img" : undefined} />
      ) : (
        <span style={{ width: "1em", height: "1em" }} />
      )}
    </span>
  )
}
