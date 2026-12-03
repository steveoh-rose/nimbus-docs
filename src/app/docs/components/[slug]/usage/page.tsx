import { notFound } from "next/navigation"

import { DocShell } from "@/components/doc-shell"
import { ComponentTabs, RulesUsage, rulesUsageHeadings } from "@/components/nimbus/component-rules"
import { getComponentRules } from "@/lib/component-rules"
import { componentBySlug, componentLabel, componentSlug, documentedComponents } from "@/lib/nimbus-nav"

export const dynamicParams = false

/** Only components with a rules file in /docs get a Usage tab. */
export function generateStaticParams() {
  return documentedComponents()
    .filter((c) => getComponentRules(c.name))
    .map((c) => ({ slug: componentSlug(c.name) }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const c = componentBySlug(slug)
  return c ? { title: `${componentLabel(c.name)} usage` } : {}
}

export default async function ComponentUsagePage({ params }: PageProps) {
  const { slug } = await params
  const component = componentBySlug(slug)
  const rules = component ? getComponentRules(component.name) : null
  if (!component || !rules) notFound()

  return (
    <DocShell
      title={componentLabel(component.name)}
      description={rules.overview ?? rules.meta.purpose}
      headings={rulesUsageHeadings(rules)}
      tabs={<ComponentTabs slug={slug} active="usage" />}
    >
      <RulesUsage rules={rules} />
    </DocShell>
  )
}
