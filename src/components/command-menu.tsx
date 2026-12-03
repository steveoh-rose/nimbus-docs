"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search as SearchIcon } from "@nimbus/assets/icons/app"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { sidebarNav } from "@/lib/nav-config"

const sections = Object.entries(
  sidebarNav.reduce<Record<string, { title: string; href: string }[]>>((acc, g) => {
    ;(acc[g.section] ??= []).push(...g.items)
    return acc
  }, {})
)

/** Sections inside pages that people search for by name. */
const JUMP_TO = [
  { title: "Brand colours", href: "/docs/foundations/colors#brand-colours", keywords: "navy pink purple colors" },
  { title: "Brand gradients", href: "/docs/foundations/colors#gradients", keywords: "purple-rain luscious-green blue-hour the-way-of-water" },
  { title: "Palette colours", href: "/docs/foundations/colors#palette-colours", keywords: "sky lavender ocean emerald gold amber ruby graphite stone slate colors" },
  { title: "Semantic colours", href: "/docs/foundations/colors#semantic-colours", keywords: "text bg system status colors" },
  { title: "All tokens (searchable)", href: "/docs/foundations/tokens", keywords: "css scss javascript figma variables" },
  { title: "Spacing scale", href: "/docs/foundations/dimension#spacing", keywords: "spacer margin padding gap" },
  { title: "Proposed 4pt sizing scale", href: "/docs/foundations/dimension#size", keywords: "size scale" },
  { title: "Shadow scale", href: "/docs/foundations/shadow", keywords: "elevation box-shadow" },
  { title: "Border radius", href: "/docs/foundations/borders#border-radius", keywords: "rounded corners" },
  { title: "App icons", href: "/docs/icons/app", keywords: "currentColor" },
  { title: "Brand icons", href: "/docs/icons/brand", keywords: "gradient contrastMode illustration" },
  { title: "Breakpoints & screen sizes", href: "/docs/foundations/layout#breakpoints", keywords: "responsive grid" },
  { title: "Layout anatomy", href: "/docs/foundations/layout#layout-anatomy", keywords: "columns gutter grid" },
  { title: "Showcase reel", href: "/showcase", keywords: "video motion animation" },
  { title: "Case study reel: Product Fruits", href: "/showcase/product-fruits", keywords: "onboarding announcement modal" },
]

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  function onSelect(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-[30px] min-w-0 flex-1 items-center gap-2.5 rounded-md border bg-[var(--color-bg-200)] pr-1.5 pl-3.5 text-[0.75rem] text-foreground/80 transition-colors hover:border-[var(--color-primary-200)] hover:bg-background sm:max-w-[16.25rem] sm:flex-none sm:basis-[16.25rem]"
      >
        <SearchIcon className="size-4 shrink-0" />
        <span className="flex-1 truncate text-left">Search documentation…</span>
        <kbd className="pointer-events-none hidden select-none rounded border bg-background px-1.5 py-px font-mono text-[10px] text-muted-foreground sm:block">
          Ctrl K
        </kbd>
        <span className="sr-only">Search docs</span>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search foundations, components, patterns…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Jump to">
            {JUMP_TO.map((item) => (
              <CommandItem key={item.href} value={`${item.title} ${item.keywords}`} onSelect={() => onSelect(item.href)}>
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
          {sections.map(([section, items]) => (
            <CommandGroup key={section} heading={section}>
              {items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`${section} ${item.title}`}
                  onSelect={() => onSelect(item.href)}
                >
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}
