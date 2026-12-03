import { Atom, Braces, SquareTerminal } from "lucide-react"

export type CodeFileIconName = "react" | "json" | "terminal"

/** Small file-type glyph for code panel headers. */
export function CodeFileIcon({ name }: { name: CodeFileIconName }) {
  if (name === "react") return <Atom aria-hidden className="size-4 text-[#149eca]" />
  if (name === "json") return <Braces aria-hidden className="size-4 text-[#8bb33c]" />
  return <SquareTerminal aria-hidden className="size-4 text-foreground/70" />
}
