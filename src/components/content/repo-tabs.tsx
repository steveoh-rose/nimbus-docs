import { Children, isValidElement } from "react"

import { UnderlineTabPanel, UnderlineTabs } from "@/components/underline-tabs"

/** One tab of <RepoTabs>; its children are ordinary MDX content. */
export function RepoTab({ children }: { name: string; children: React.ReactNode }) {
  return <>{children}</>
}

/**
 * Tabs keyed by repository (nimbus-ui / nimbus-assets / cc-design-tokens), each with a GitHub mark.
 * Usage in MDX: <RepoTabs><RepoTab name="nimbus-ui">…</RepoTab>…</RepoTabs>
 */
export function RepoTabs({ children }: { children: React.ReactNode }) {
  const tabs = Children.toArray(children).filter(
    (c): c is React.ReactElement<{ name: string; children: React.ReactNode }> => isValidElement(c) && !!(c.props as { name?: string }).name
  )
  return (
    <UnderlineTabs
      className="my-8"
      items={tabs.map((t) => ({ value: t.props.name, label: t.props.name, icon: "github" as const }))}
    >
      {tabs.map((t) => (
        <UnderlineTabPanel key={t.props.name} value={t.props.name} className="prose max-w-none pt-2">
          {t.props.children}
        </UnderlineTabPanel>
      ))}
    </UnderlineTabs>
  )
}
