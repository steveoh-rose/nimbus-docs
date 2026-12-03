import { codeToHtml } from "shiki"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/copy-button"
import { CodeFileIcon, type CodeFileIconName } from "@/components/code-file-icon"

/** Light theme, to match the design's pale code panels. */
export const CODE_THEME = "github-light"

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
  text: "Text",
}

/** Shared frame for every code panel: pale surface, gradient top rule, header row with a copy button. */
export const codePanel =
  "not-prose relative my-5 overflow-hidden rounded-lg border bg-[var(--color-bg-200)] text-foreground"
export const codeRule = "linear-gradient(90deg, var(--color-brand-blue), var(--color-brand-green))"

export async function CodeBlock({
  code,
  lang = "tsx",
  title,
  icon,
  className,
  bare,
}: {
  code: string
  lang?: string
  /** File name shown in the header (e.g. "App.tsx"); defaults to the language label. */
  title?: string
  icon?: CodeFileIconName
  className?: string
  /** No header row, just the code and a floating copy button (for one-line commands). */
  bare?: boolean
}) {
  const trimmed = code.trim()
  const html = await codeToHtml(trimmed, { lang, theme: CODE_THEME })
  const body = (
    <div
      className="max-h-[720px] overflow-auto [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:px-4 [&_pre]:py-3.5 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-[1.7]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )

  if (bare) {
    return (
      <div className={cn(codePanel, "flex items-start", className)}>
        <div className="min-w-0 flex-1">{body}</div>
        <CopyButton text={trimmed} className="m-1.5 shrink-0" />
      </div>
    )
  }

  return (
    <div className={cn(codePanel, className)}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-[2px]" style={{ background: codeRule }} />
      <div className="flex items-center justify-between border-b py-1.5 pr-1.5 pl-3.5">
        <span className="flex items-center gap-2 font-mono text-[12px] text-foreground/85">
          {icon ? <CodeFileIcon name={icon} /> : null}
          {title ?? LANG_LABEL[lang] ?? lang}
        </span>
        <CopyButton text={trimmed} />
      </div>
      {body}
    </div>
  )
}
