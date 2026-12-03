import { DocShell } from "@/components/doc-shell"
import { TokenSection } from "@/components/content/token-ui"
import { FontSpecimens, TypeScale } from "@/components/content/typography-views"

export const metadata = { title: "Typography" }

const HEADINGS = [
  { depth: 2 as const, text: "Fonts", slug: "fonts" },
  { depth: 2 as const, text: "Typescale", slug: "typescale" },
]

export default function TypographyPage() {
  return (
    <DocShell
      title="Typography"
      description="Font and type guidance to help teams create better hierarchy and structure for typography."
      headings={HEADINGS}
    >
      <TokenSection
        id="fonts"
        title="Fonts"
        intro={
          <p>
            Nimbus uses Open Sans for interface text and Montserrat as an accent for brand moments. The tokens ship two
            weights: Regular (400) for reading and SemiBold (600) for headings and emphasis.
          </p>
        }
      >
        <FontSpecimens />
      </TokenSection>

      <TokenSection
        id="typescale"
        title="Typescale"
        intro={
          <p>
            Each style is a composite token (weight, size, line height and family) so text stays consistent wherever
            it&apos;s used. Sizes are shown in px at the 14px root Nimbus apps use.
          </p>
        }
      >
        <TypeScale group="heading" title="Headings" />
        <TypeScale group="body" title="Body" />
        <TypeScale group="article" title="Article" />
        <TypeScale group="community" title="Community" />
      </TokenSection>
    </DocShell>
  )
}
