"use client"

import * as React from "react"

import type { CodeFileIconName } from "@/components/code-file-icon"

export const CodeFileContext = React.createContext<{ title: string; icon?: CodeFileIconName } | null>(null)

/**
 * Gives the fenced code block inside it a file-name header, e.g.
 * <CodeFile title="App.tsx" icon="react"> ```tsx … ``` </CodeFile>
 */
export function CodeFile({ title, icon, children }: { title: string; icon?: CodeFileIconName; children: React.ReactNode }) {
  return <CodeFileContext.Provider value={{ title, icon }}>{children}</CodeFileContext.Provider>
}
