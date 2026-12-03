import { Braces, Code2, FileCode2, Paintbrush } from "lucide-react"

import { cn } from "@/lib/utils"

type NodeIcon = "token" | "css" | "scss" | "js"
type DiagramNode = { label: string; swatch?: string; icon?: NodeIcon }

function NodeIconGlyph({ icon }: { icon: NodeIcon }) {
  const cls = "size-3.5 shrink-0"
  if (icon === "token") return <Paintbrush aria-hidden className={cn(cls, "text-[var(--color-primary-300)]")} />
  if (icon === "css") return <FileCode2 aria-hidden className={cn(cls, "text-[#2965f1]")} />
  if (icon === "scss") return <Code2 aria-hidden className={cn(cls, "text-[#cd6799]")} />
  return <Braces aria-hidden className={cn(cls, "text-[#c9a800]")} />
}

function Chip({ node }: { node: DiagramNode }) {
  return (
    <span className="relative z-10 inline-flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 font-mono text-[0.72rem] text-foreground shadow-[0_1px_0_rgba(0,0,0,0.03)]">
      {node.swatch ? (
        <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: node.swatch }} />
      ) : null}
      {node.icon ? <NodeIconGlyph icon={node.icon} /> : null}
      {node.label}
    </span>
  )
}

const dash = "border-dashed border-[var(--color-primary-300)]"

/** A token resolving into one or more tokens or platform outputs, joined by dashed connectors. */
export function TokenDiagram({ from, to }: { from: DiagramNode; to: DiagramNode[] }) {
  const n = to.length
  return (
    <figure
      className="not-prose my-6 flex flex-col items-center rounded-lg border bg-[var(--color-bg-200)] px-4 py-8"
      aria-label={`${from.label} resolves to ${to.map((t) => t.label).join(", ")}`}
    >
      <Chip node={from} />
      <span aria-hidden className={cn("h-6 border-l-2", dash)} />
      {n > 1 ? (
        <div className="relative w-full max-w-[560px]">
          <span
            aria-hidden
            className={cn("absolute top-0 border-t-2", dash)}
            style={{ left: `${50 / n}%`, right: `${50 / n}%` }}
          />
          <div className="grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {to.map((node) => (
              <div key={node.label} className="flex flex-col items-center">
                <span aria-hidden className={cn("h-5 border-l-2", dash)} />
                <span aria-hidden className="-mt-1 mb-0.5 size-2 rotate-45 bg-[var(--color-primary-300)]" />
                <Chip node={node} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <span aria-hidden className={cn("h-5 border-l-2", dash)} />
          <span aria-hidden className="-mt-1 mb-0.5 size-2 rotate-45 bg-[var(--color-primary-300)]" />
          {to[0] ? <Chip node={to[0]} /> : null}
        </>
      )}
    </figure>
  )
}
