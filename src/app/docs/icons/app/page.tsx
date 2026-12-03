import * as appIcons from "@nimbus/assets/icons/app"

import { DocShell } from "@/components/doc-shell"
import { CodeBlock } from "@/components/code-block"
import { TokenSection } from "@/components/content/token-ui"
import { IconGallery } from "@/components/nimbus/icon-gallery"

export const metadata = { title: "App icons" }

const HEADINGS = [
  { depth: 2 as const, text: "Usage", slug: "usage" },
  { depth: 2 as const, text: "Gallery", slug: "gallery" },
]

export default function AppIconsPage() {
  const count = Object.keys(appIcons).filter((k) => k !== "default").length
  return (
    <DocShell
      title="App icons"
      description={`${count} single-colour interface icons for actions, navigation and status.`}
      headings={HEADINGS}
    >
      <TokenSection
        id="usage"
        title="Usage"
        intro={
          <p>
            App icons inherit their colour from CSS <code>color</code> and their size from <code>font-size</code>, so
            they sit naturally inside text and controls. Pair an icon with a visible label, or give it an accessible
            name when it stands alone.
          </p>
        }
      >
        <CodeBlock title="App.tsx" icon="react" code={"import { Add } from '@console/nimbus-assets/icons/app';\n\n<Add />"} />
      </TokenSection>
      <TokenSection id="gallery" title="Gallery">
        <IconGallery set="app" />
      </TokenSection>
    </DocShell>
  )
}
