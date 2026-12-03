import { notFound } from "next/navigation"

import { DocShell } from "@/components/doc-shell"
import { MdxBody } from "@/components/nimbus/mdx-body"
import { listContent, readContent } from "@/lib/content"
import { getHeadings } from "@/lib/mdx"
import { readDocFile } from "@/lib/nimbus"

export const dynamicParams = false

/**
 * Getting-started pages. Most are hand-written in content/getting-started; the testing guide is
 * still read from nimbus-ui's Storybook docs.
 */
const SYNCED_GUIDES = {
  "testing-guide": {
    title: "Testing guide",
    description: "Testing a local Nimbus package in a consuming app.",
    file: "pages/testing-guide.mdx",
  },
} as const

export function generateStaticParams() {
  return [...listContent("getting-started"), ...Object.keys(SYNCED_GUIDES)].map((slug) => ({ slug }))
}

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const page = readContent("getting-started", slug)
  if (page) return { title: page.title, description: page.description }
  const g = SYNCED_GUIDES[slug as keyof typeof SYNCED_GUIDES]
  return g ? { title: g.title } : {}
}

function clean(raw: string) {
  let fence = false
  let titleDropped = false
  return raw
    .split("\n")
    .filter((line) => {
      if (line.trim().startsWith("```")) fence = !fence
      if (fence) return true
      // The page title comes from the shell, so drop the document's own first top-level heading.
      if (!titleDropped && /^# /.test(line)) {
        titleDropped = true
        return false
      }
      return !/^import\s/.test(line)
    })
    .join("\n")
    .replace(/<Meta[\s\S]*?\/>/g, "")
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params

  const page = readContent("getting-started", slug)
  if (page) {
    return (
      <DocShell title={page.title} description={page.description} headings={getHeadings(page.body)}>
        <MdxBody source={page.body} />
      </DocShell>
    )
  }

  const guide = SYNCED_GUIDES[slug as keyof typeof SYNCED_GUIDES]
  if (!guide) notFound()
  const source = clean(readDocFile(guide.file))
  return (
    <DocShell title={guide.title} description={guide.description} headings={getHeadings(source)}>
      <MdxBody source={source} format="md" />
    </DocShell>
  )
}
