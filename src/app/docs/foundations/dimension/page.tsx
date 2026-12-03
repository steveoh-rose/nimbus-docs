import { DocShell } from "@/components/doc-shell"
import { Note } from "@/components/content/guidance"
import { ScaleTable, SizeBar, TokenSection } from "@/components/content/token-ui"
import { spacingTokens, toPx } from "@/lib/tokens"

export const metadata = { title: "Dimension" }

const HEADINGS = [
  { depth: 2 as const, text: "Spacing", slug: "spacing" },
  { depth: 2 as const, text: "Size", slug: "size" },
]

/**
 * Not in cc-design-tokens yet: a draft 4pt element-sizing scale (carried over from the old Size
 * page), shown as proposed so nobody mistakes it for a shipped token.
 */
const PROPOSED_4PT_SCALE = [4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64]

export default function DimensionPage() {
  const spacers = spacingTokens()
  const max = Math.max(...spacers.map((t) => toPx(t.value)))
  return (
    <DocShell
      title="Dimension"
      description="A standardised size scale to provide visual hierarchy and proportional balance to UIs."
      headings={HEADINGS}
    >
      <TokenSection
        id="spacing"
        title="Spacing"
        intro={
          <p>
            The spacer scale is the single starting point for every margin, padding and layout gap in Nimbus. It runs
            from {spacers[0]?.value} for tight details up to {spacers.at(-1)?.value} between larger blocks. Use a step
            from the scale rather than a one-off value so layouts stay consistent and easy to build.
          </p>
        }
      >
        <ScaleTable
          columns={["Name", "Value", ""]}
          rows={spacers.map((t) => [
            <code key="n" className="font-mono text-[12px]">
              {t.name.slice(2)}
            </code>,
            t.value,
            <div key="b" className="w-[320px] max-w-full">
              <SizeBar px={toPx(t.value)} max={max} />
            </div>,
          ])}
        />
      </TokenSection>

      <TokenSection
        id="size"
        title="Size"
        intro={
          <p>
            Nimbus doesn&apos;t ship an element-sizing token set yet, so icons, avatars and other fixed-size elements
            borrow from the spacer scale above. The spacer scale isn&apos;t 4pt-aligned, which makes it a poor fit for
            sizing, so a 4pt scale has been proposed as a new <code className="font-mono text-[0.85em]">size.element</code> token group.
          </p>
        }
      >
        <Note title="Proposed — not a shipped token">
          Nothing in this table is in cc-design-tokens yet. It&apos;s a draft for review.
        </Note>
        <ScaleTable
          columns={["Name", "Size", ""]}
          rows={PROPOSED_4PT_SCALE.map((px) => [
            <code key="n" className="font-mono text-[12px]">
              size-element-{px}
            </code>,
            `${px}px`,
            <div key="b" className="w-[320px] max-w-full">
              <SizeBar px={px} max={64} />
            </div>,
          ])}
        />
      </TokenSection>
    </DocShell>
  )
}
