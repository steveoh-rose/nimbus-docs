"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { GitHubMarkIcon } from "@/components/icons"

export type UnderlineTabItem = { value: string; label: string; icon?: "github" }

/** Tabs with a full-width rule and an accent underline on the active tab, as in the design. */
export function UnderlineTabs({
  items,
  defaultValue,
  value,
  onValueChange,
  className,
  listClassName,
  children,
}: {
  items: UnderlineTabItem[]
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  className?: string
  listClassName?: string
  children: React.ReactNode
}) {
  return (
    <TabsPrimitive.Root
      defaultValue={defaultValue ?? items[0]?.value}
      value={value}
      onValueChange={onValueChange}
      className={className}
    >
      <TabsPrimitive.List className={cn("not-prose flex items-end gap-2 border-b-2 border-[var(--border)]", listClassName)}>
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            className={cn(
              "relative -mb-[2px] inline-flex items-center gap-1.5 border-b-2 border-transparent px-4 py-2.5 text-[0.9rem] text-foreground/70 transition-colors hover:text-foreground",
              "data-[state=active]:border-[var(--color-primary-300)] data-[state=active]:font-semibold data-[state=active]:text-foreground",
              "focus-visible:outline-2 focus-visible:outline-[var(--color-primary-300)]"
            )}
          >
            {item.icon === "github" ? <GitHubMarkIcon className="size-4" /> : null}
            {item.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {children}
    </TabsPrimitive.Root>
  )
}

export function UnderlineTabPanel({
  value,
  className,
  children,
}: {
  value: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <TabsPrimitive.Content value={value} className={cn("outline-none", className)}>
      {children}
    </TabsPrimitive.Content>
  )
}
