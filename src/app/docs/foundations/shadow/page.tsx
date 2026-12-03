import { DocShell } from "@/components/doc-shell"
import { SpecCard, SpecGrid, TokenSection } from "@/components/content/token-ui"
import { shadowSpecs } from "@/lib/tokens"

export const metadata = { title: "Shadow" }

const HEADINGS = [{ depth: 2 as const, text: "Shadow scale", slug: "shadow-scale" }]

const DESCRIPTIONS: Record<string, string> = {
  "shadow-container": "A subtle lift for cards, panels and grouped content.",
  "shadow-navbar": "Separates the top navigation bar from the content scrolling beneath it.",
  "shadow-sidebar": "Casts to the left, lifting a side panel off the page.",
  "shadow-hover": "Feedback for interactive surfaces on hover.",
  "shadow-modal": "Brings dialogs and modals forward from the surrounding page.",
}

export default function ShadowPage() {
  const shadows = shadowSpecs()
  return (
    <DocShell title="Shadow" description="Representation of elevation on the surface." headings={HEADINGS}>
      <TokenSection
        id="shadow-scale"
        title="Shadow scale"
        intro={
          <p>
            The shadow scale defines {shadows.length} levels of elevation, from subtle separation for cards to stronger
            depth for overlays. Every shadow uses the same colour with graduated offset, blur and opacity, which creates
            a clear visual hierarchy and keeps layered surfaces feeling cohesive.
          </p>
        }
      >
        <SpecGrid>
          {shadows.map((s) => (
            <SpecCard
              key={s.name}
              name={s.name}
              description={DESCRIPTIONS[s.name] ?? "Elevation token."}
              preview={<div className="size-[84px] rounded-md bg-white" style={{ boxShadow: `var(${s.token})` }} />}
              spec={
                <>
                  <span className="mr-2">X {s.x}</span>
                  <span className="mr-2">Y {s.y}</span>
                  <span>Blur {s.blur}</span>
                  <br />
                  {s.hex} · {Math.round(s.alpha * 100)}% opacity
                </>
              }
            />
          ))}
        </SpecGrid>
      </TokenSection>
    </DocShell>
  )
}
