import { DocShell } from "@/components/doc-shell"
import { SpecCard, SpecGrid, TokenSection } from "@/components/content/token-ui"

export const metadata = { title: "Borders" }

const HEADINGS = [
  { depth: 2 as const, text: "Border radius", slug: "border-radius" },
  { depth: 2 as const, text: "Border width", slug: "border-width" },
  { depth: 2 as const, text: "Border style", slug: "border-style" },
]

/**
 * Nimbus has no border tokens yet: these are the conventions found in the component SCSS.
 * Radii come from the spacer scale; widths and styles are hardcoded.
 */
const RADII = [
  { name: "0", value: 0, source: "none", use: "Square corners where a surface sits flush, like the subtle Callout." },
  { name: "size-spacer-xs", value: 5, source: "$size-spacer-xs", use: "Default for controls and surfaces: Button, TextInput, Callout, Table, Popover, Menu." },
  { name: "toast-neutral", value: 8, source: "Toast component", use: "The neutral Toast only." },
  { name: "size-spacer-sm", value: 10, source: "$size-spacer-sm", use: "Larger containers, such as Disclosure groups." },
  { name: "button-rounded", value: 30, source: "$button-borderRadius-rounded", use: "Pill buttons, via the Button rounded prop." },
]

const WIDTHS = [
  { name: "0", value: 0, use: "No border, for open or flush surfaces." },
  { name: "1px", value: 1, use: "The only width in use: inputs, callouts, cards and popovers." },
]

const STYLES = [
  { name: "none", value: "none", use: "No visible boundary; use fill or spacing." },
  { name: "solid", value: "solid", use: "Continuous outlines for everyday surfaces. The Nimbus default." },
  { name: "dashed", value: "dashed", use: "Only seen in placeholder stories, not a component convention." },
]

const box = "size-[60px] bg-white"
const stroke = "var(--color-brand-navy)"

export default function BordersPage() {
  return (
    <DocShell
      title="Borders"
      description="Corner radius, stroke width and stroke style conventions used across Nimbus components."
      headings={HEADINGS}
    >
      <TokenSection
        id="border-radius"
        title="Border radius"
        intro={
          <p>
            Nimbus has no radius tokens yet. Components take their radius from the spacer scale, and almost everything
            converges on 5px. Use consistent radii to give related controls and surfaces a shared shape, and don&apos;t
            invent intermediate values.
          </p>
        }
      >
        <SpecGrid>
          {RADII.map((r) => (
            <SpecCard
              key={r.name}
              name={r.name}
              description={r.use}
              spec={`${r.value}px · ${r.source}`}
              preview={<div className={box} style={{ border: `1px solid ${stroke}`, borderRadius: r.value }} />}
            />
          ))}
        </SpecGrid>
      </TokenSection>

      <TokenSection
        id="border-width"
        title="Border width"
        intro={
          <p>
            There are no border-width tokens. Every component border in the SCSS is hardcoded to 1px against a semantic
            colour token, so a different width is a deliberate exception rather than a token lookup.
          </p>
        }
      >
        <SpecGrid>
          {WIDTHS.map((w) => (
            <SpecCard
              key={w.name}
              name={w.name}
              description={w.use}
              spec={`${w.value}px · Inside stroke`}
              preview={<div className={`${box} rounded-[5px]`} style={{ boxShadow: w.value ? `inset 0 0 0 ${w.value}px ${stroke}` : undefined }} />}
            />
          ))}
        </SpecGrid>
      </TokenSection>

      <TokenSection
        id="border-style"
        title="Border style"
        intro={<p>Named stroke patterns for different boundary types. Examples use a consistent 2px stroke for comparison.</p>}
      >
        <SpecGrid>
          {STYLES.map((s) => (
            <SpecCard
              key={s.name}
              name={s.name}
              description={s.use}
              spec={s.value}
              preview={<div className={`${box} rounded-[5px]`} style={{ border: s.value === "none" ? undefined : `2px ${s.value} ${stroke}` }} />}
            />
          ))}
        </SpecGrid>
      </TokenSection>
    </DocShell>
  )
}
