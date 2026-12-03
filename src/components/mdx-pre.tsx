"use client"

import * as React from "react"
import { Check as CheckIcon, Copy as CopyIcon } from "@nimbus/assets/icons/app"

import { Button } from "@/components/ui/button"
import { CodeFileContext } from "@/components/code-file"
import { CodeFileIcon } from "@/components/code-file-icon"

const LANG_LABEL: Record<string, string> = {
  tsx: "TSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  jsx: "JSX",
  js: "JavaScript",
  javascript: "JavaScript",
  css: "CSS",
  scss: "SCSS",
  bash: "Shell",
  sh: "Shell",
  json: "JSON",
  html: "HTML",
  md: "Markdown",
}

/** Fenced code in MDX: the same pale panel as CodeBlock (see code-block.tsx). */
export function MdxPre({ children, style, ...props }: React.ComponentProps<"pre">) {
  const preRef = React.useRef<HTMLPreElement>(null)
  const [copied, setCopied] = React.useState(false)
  const lang = (props as Record<string, unknown>)["data-language"] as string | undefined
  const file = React.useContext(CodeFileContext)
  const plain = !file && (!lang || lang === "plaintext" || lang === "text")

  const copy = (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-7 shrink-0 text-muted-foreground hover:text-foreground"
      onClick={async () => {
        await navigator.clipboard.writeText(preRef.current?.textContent ?? "")
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
      <span className="sr-only">Copy code</span>
    </Button>
  )

  const pre = (
    <pre
      ref={preRef}
      {...props}
      style={{ ...style, backgroundColor: "transparent" }}
      className="m-0 max-h-[720px] min-w-0 flex-1 overflow-auto px-4 py-3.5 font-mono text-[13px] leading-[1.7]"
    >
      {children}
    </pre>
  )

  // Plain blocks (file trees, shell one-liners) have no header, like the design's command panels.
  if (plain) {
    return (
      <div className="not-prose relative my-5 flex items-start overflow-hidden rounded-lg border bg-[var(--color-bg-200)]">
        {pre}
        <div className="p-1.5">{copy}</div>
      </div>
    )
  }

  return (
    <div className="not-prose relative my-5 overflow-hidden rounded-lg border bg-[var(--color-bg-200)]">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: "linear-gradient(90deg, var(--color-brand-blue), var(--color-brand-green))" }}
      />
      <div className="flex items-center justify-between border-b py-1.5 pr-1.5 pl-3.5">
        <span className="flex items-center gap-2 font-mono text-[12px] text-foreground/85">
          {file?.icon ? <CodeFileIcon name={file.icon} /> : null}
          {file?.title ?? (lang ? (LANG_LABEL[lang] ?? lang) : "Code")}
        </span>
        {copy}
      </div>
      {pre}
    </div>
  )
}
