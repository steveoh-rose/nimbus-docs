import * as appIcons from "@nimbus/assets/icons/app"
import * as brandIcons from "@nimbus/assets/icons/brand"

import { DocShell } from "@/components/doc-shell"
import { CommandTabs } from "@/components/content/command-tabs"
import { ResourceCard, ResourceGrid } from "@/components/content/getting-started"
import { TokenSection } from "@/components/content/token-ui"
import { BrandIconStrip } from "@/components/brand/brand-icon-strip"

export const metadata = { title: "Icons" }

const HEADINGS = [
  { depth: 2 as const, text: "Icon sets", slug: "icon-sets" },
  { depth: 2 as const, text: "Installation", slug: "installation" },
]

const count = (mod: Record<string, unknown>) => Object.keys(mod).filter((k) => k !== "default").length

export default function IconsOverviewPage() {
  return (
    <DocShell
      title="Overview"
      description="Icons from @console/nimbus-assets: single-colour app icons for the interface, and gradient brand icons for illustration."
      headings={HEADINGS}
    >
      <TokenSection
        id="icon-sets"
        title="Icon sets"
        intro={
          <p>
            Nimbus has two icon sets. Use app icons inside the product UI, and brand icons where you want a moment of
            illustration, such as empty states and feature highlights.
          </p>
        }
      >
        <BrandIconStrip
          className="mb-6 gap-5"
          size={44}
          items={[
            { name: "Cloud", gradient: "luscious-green" },
            { name: "Network", gradient: "the-way-of-water" },
            { name: "Security", gradient: "blue-hour" },
            { name: "Idea", gradient: "purple-rain" },
          ]}
        />
        <ResourceGrid>
          <ResourceCard icon="guide" title={`App icons (${count(appIcons)})`} href="/docs/icons/app">
            Single-colour icons that take their colour and size from the surrounding text.
          </ResourceCard>
          <ResourceCard icon="guide" title={`Brand icons (${count(brandIcons)})`} href="/docs/icons/brand">
            Two-tone illustrative icons with a gradient and a light or dark outline.
          </ResourceCard>
        </ResourceGrid>
      </TokenSection>

      <TokenSection id="installation" title="Installation" intro={<p>Both sets ship in one package.</p>}>
        <CommandTabs
          options={[
            { label: "npm", command: "npm i @console/nimbus-assets@latest" },
            { label: "pnpm", command: "pnpm add @console/nimbus-assets@latest" },
            { label: "yarn", command: "yarn add @console/nimbus-assets@latest" },
          ]}
        />
      </TokenSection>
    </DocShell>
  )
}
