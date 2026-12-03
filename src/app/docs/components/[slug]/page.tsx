import { notFound } from "next/navigation"

import { DocShell } from "@/components/doc-shell"
import { MdxBody } from "@/components/nimbus/mdx-body"
import { ShareLinksBar } from "@/components/nimbus/blocks"
import { InfoCallout } from "@/components/content/getting-started"
import {
  ComponentTabs,
  RulesAtAGlance,
  rulesGuidanceHeadings,
  rulesGuidanceMarkdown,
} from "@/components/nimbus/component-rules"
import { componentHeadings, getComponentSections, type ComponentDocSection } from "@/lib/nimbus"
import { getComponentRules } from "@/lib/component-rules"
import {
  componentBySlug,
  componentLabel,
  componentSlug,
  componentTiers,
  documentedComponents,
  isGuidelinesOnly,
  isPlanned,
} from "@/lib/nimbus-nav"

export const dynamicParams = false

export function generateStaticParams() {
  return documentedComponents().map((c) => ({ slug: componentSlug(c.name) }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const c = componentBySlug(slug)
  return c ? { title: componentLabel(c.name) } : {}
}

/**
 * Splits the first Storybook section into its intro + live preview, and everything from its first
 * "## " heading on, so the usage guidance can sit between the preview and the examples.
 */
function splitAfterPreview(sections: ComponentDocSection[]): [ComponentDocSection[], ComponentDocSection[]] {
  const [first, ...rest] = sections
  if (!first) return [[], []]
  const lines = first.body.split("\n")
  let fence = false
  const at = lines.findIndex((line) => {
    if (line.trim().startsWith("```")) fence = !fence
    return !fence && /^#{1,2}\s/.test(line)
  })
  if (at <= 0) return [[first], rest]
  // The Storybook "## Usage" block is the import snippet; call it "Import" so it isn't confused with the Usage tab.
  const tail = lines.slice(at).join("\n").replace(/^## Usage\s*$/m, "## Import")
  return [[{ ...first, body: lines.slice(0, at).join("\n") }], [{ ...first, title: undefined, body: tail }, ...rest]]
}

function Sections({ sections }: { sections: ComponentDocSection[] }) {
  return sections.map((section, i) => (
    <div key={i}>
      {section.title ? (
        <h2 id={section.title.toLowerCase()} className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight">
          {section.title}
        </h2>
      ) : null}
      <MdxBody source={section.body} />
    </div>
  ))
}

export default async function ComponentPage({ params }: PageProps) {
  const { slug } = await params
  const component = componentBySlug(slug)
  if (!component) notFound()

  const label = componentLabel(component.name)
  const rules = getComponentRules(component.name)
  const planned = isGuidelinesOnly(component.name)
  const notBuilt = isPlanned(component.name)
  const isComplex = componentTiers().complex.includes(component.name)
  const sections = planned ? [] : getComponentSections(component.name, isComplex)
  const [preview, rest] = rules ? splitAfterPreview(sections) : [sections, []]
  const guidance = rules ? rulesGuidanceMarkdown(rules) : ""

  const links = notBuilt
    ? null
    : {
        github: `https://github.com/ConsoleConnect/nimbus-ui/tree/main/src/core/${component.name}`,
        ...(sections.find((s) => Object.keys(s.links).length)?.links ?? {}),
      }

  const headings = [
    ...(rules ? [{ depth: 2 as const, text: "At a glance", slug: "at-a-glance" }] : []),
    ...componentHeadings(preview),
    ...(rules ? rulesGuidanceHeadings(rules) : []),
    ...componentHeadings(rest),
  ]

  return (
    <DocShell
      title={label}
      description={rules?.overview ?? rules?.meta.purpose}
      headings={headings}
      actions={links ? <ShareLinksBar links={links} /> : null}
      tabs={rules ? <ComponentTabs slug={slug} active="overview" /> : null}
    >
      {planned ? (
        <InfoCallout>
          {notBuilt ? (
            <p>
              <strong>Not in nimbus-ui yet.</strong> These are the agreed usage rules for {label}, ready for when
              it&apos;s built. There&apos;s no component to import today.
            </p>
          ) : (
            <p>
              <strong>No live examples yet.</strong> {label} is in nimbus-ui, but it has no Storybook stories to build
              previews and a prop table from, so this page holds its usage rules only.
            </p>
          )}
        </InfoCallout>
      ) : null}
      {rules ? <RulesAtAGlance rules={rules} /> : null}
      {planned && rules?.preview ? <MdxBody source={rules.preview} format="md" /> : null}
      <Sections sections={preview} />
      {guidance ? <MdxBody source={guidance} format="md" /> : null}
      <Sections sections={rest} />
    </DocShell>
  )
}
