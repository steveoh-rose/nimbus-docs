import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"

import { mdxComponents } from "@/components/mdx-components"
import { CODE_THEME } from "@/components/code-block"
import { ApiTable, StoriesList, StoryBlock } from "@/components/nimbus/blocks"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Do, DoDont, Dont, Note } from "@/components/content/guidance"
import { ToneTraits } from "@/components/content/tone-traits"
import { PatternIndex } from "@/components/content/pattern-index"
import { ValidationDemo } from "@/components/content/validation-demo"
import { ContrastConsistencyTable, PaletteFamilySwatches } from "@/components/content/color-system-visuals"
import { List, Info } from "@nimbus/assets/icons/app"
import { CodeBlock } from "@/components/code-block"
import { CodeFile } from "@/components/code-file"
import { CommandTabs } from "@/components/content/command-tabs"
import {
  FeedbackCard,
  InfoCallout,
  Principles,
  ResourceCard,
  ResourceGrid,
  ScreenshotPanel,
} from "@/components/content/getting-started"
import { TokenDiagram } from "@/components/content/token-diagram"
import { RepoTab, RepoTabs } from "@/components/content/repo-tabs"
import { GuideCard } from "@/components/content/getting-started"

/** Stand-ins for legacy nimbus-ui pieces some Storybook pages embed inline. */
function InlineMessage({ description }: { variant?: string; description?: React.ReactNode }) {
  return (
    <Alert className="not-prose my-4">
      <Info />
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  )
}

const components = {
  ...mdxComponents,
  InlineMessage,
  List,
  StoryBlock,
  StoriesList,
  ApiTable,
  // guidance + foundations content
  Do,
  Dont,
  DoDont,
  Note,
  ToneTraits,
  PatternIndex,
  ValidationDemo,
  ContrastConsistencyTable,
  PaletteFamilySwatches,
  // getting started + design tokens overview
  CodeBlock,
  CodeFile,
  CommandTabs,
  FeedbackCard,
  InfoCallout,
  Principles,
  ResourceCard,
  ResourceGrid,
  ScreenshotPanel,
  TokenDiagram,
  RepoTab,
  RepoTabs,
  GuideCard,
}

export function MdxBody({ source, format = "mdx" }: { source: string; format?: "mdx" | "md" }) {
  return (
    <div className="prose max-w-none prose-headings:scroll-mt-32 prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
      <MDXRemote
        source={source}
        components={components}
        options={{
          // All MDX here comes from this repo or the vendored Nimbus source, so allow plain JS
          // expressions in props (e.g. <CommandTabs options={[…]} />); eval-style JS stays blocked.
          blockJS: false,
          mdxOptions: {
            format,
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: "wrap" }],
              [rehypePrettyCode, { theme: CODE_THEME, defaultLang: { block: "tsx" }, keepBackground: true }],
            ],
          },
        }}
      />
    </div>
  )
}
