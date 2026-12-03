"use client"

import * as React from "react"
import { SquareTerminal } from "lucide-react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"

/**
 * A command panel with a tab per variant (npm / pnpm / yarn, SSH / HTTPS / GitHub CLI),
 * as in the design's install blocks.
 */
export function CommandTabs({ options }: { options: Array<{ label: string; command: string }> }) {
  const [active, setActive] = React.useState(0)
  const current = options[active] ?? options[0]
  return (
    <div className="not-prose relative my-5 overflow-hidden rounded-lg border bg-[var(--color-bg-200)]">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, var(--color-brand-blue), var(--color-brand-green))" }}
      />
      <div className="flex items-center justify-between border-b py-1.5 pr-1.5 pl-3">
        <div role="tablist" aria-label="Command variant" className="flex items-center gap-1">
          <SquareTerminal aria-hidden className="mr-1.5 size-4 text-foreground/70" />
          {options.map((o, i) => (
            <button
              key={o.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "rounded px-2 py-0.5 font-mono text-[12px] transition-colors",
                i === active ? "border bg-background text-foreground" : "text-foreground/70 hover:text-foreground"
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
        <CopyButton text={current.command} />
      </div>
      <pre className="m-0 overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.7]">
        <code>{current.command}</code>
      </pre>
    </div>
  )
}
