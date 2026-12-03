import { DocShell } from "@/components/doc-shell"
import { TokenSection } from "@/components/content/token-ui"
import { BrandColourTiles, BrandGradientTiles, PaletteRamps } from "@/components/content/colour-views"
import { SemanticTokens } from "@/components/content/token-tables"

export const metadata = { title: "Colours" }

const HEADINGS = [
  { depth: 2 as const, text: "Colour palettes", slug: "colour-palettes" },
  { depth: 2 as const, text: "Brand colours", slug: "brand-colours" },
  { depth: 2 as const, text: "Gradients", slug: "gradients" },
  { depth: 2 as const, text: "Palette colours", slug: "palette-colours" },
  { depth: 2 as const, text: "Semantic colours", slug: "semantic-colours" },
]

export default function ColoursPage() {
  return (
    <DocShell
      title="Colours"
      description="Colour guidance helps teams create consistent, engaging, and accessible user interfaces across digital products and experiences."
      headings={HEADINGS}
    >
      <TokenSection
        id="colour-palettes"
        title="Colour palettes"
        intro={
          <>
            <p>
              Colour plays a central role in establishing hierarchy, usability, and brand expression across our
              products. In the UI, colour must not only reflect our brand identity but also serve a functional purpose —
              guiding interaction, supporting accessibility, and maintaining visual clarity.
            </p>
            <p>To achieve this, we define two distinct palettes: the Brand Palette and the UI Palette.</p>
          </>
        }
      />

      <TokenSection id="brand-colours" title="Brand colours" intro={<p>Used for brand icons, illustrations, decorative graphics, and selected menu states.</p>}>
        <BrandColourTiles />
      </TokenSection>

      <TokenSection
        id="gradients"
        title="Gradients"
        intro={
          <p>
            Used to emphasise the brand and bring vibrancy to icons, graphics, illustrations, and backgrounds. They
            should be used sparingly.
          </p>
        }
      >
        <BrandGradientTiles />
      </TokenSection>

      <TokenSection
        id="palette-colours"
        title="Palette colours"
        intro={
          <p>
            Used to support usability, consistency and accessibility. These foundational colours form the basis of all
            colours in the UI.
          </p>
        }
      >
        <PaletteRamps />
      </TokenSection>

      <TokenSection
        id="semantic-colours"
        title="Semantic colours"
        intro={
          <p>
            Semantic tokens give a palette colour a job. Reference these in product code rather than palette values, so
            your UI follows when the palette shifts.
          </p>
        }
      >
        <SemanticTokens />
      </TokenSection>
    </DocShell>
  )
}
