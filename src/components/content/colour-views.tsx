import { allTokens, contrastRatio, PALETTE_STEPS } from "@/lib/tokens"
import { GradientTiles } from "@/components/content/gradient-tiles"

const tokenValue = (name: string) => allTokens().find((t) => t.name === name)?.value ?? ""

/** Dark or white text, whichever reads better on the swatch. */
function inkFor(hex: string) {
  return contrastRatio(hex, "#16263f") >= contrastRatio(hex, "#ffffff") ? "var(--color-brand-navy)" : "#ffffff"
}

const BRAND = [
  ["Grey", "light-grey"],
  ["Green", "green"],
  ["Aqua", "aqua"],
  ["Blue", "blue"],
  ["Pink", "pink"],
  ["Purple", "purple"],
  ["Dark blue", "dark-blue"],
] as const

/** Brand colour tiles: one row of seven, with navy spanning the full width underneath. */
export function BrandColourTiles() {
  const navy = tokenValue("--color-brand-navy")
  return (
    <div className="not-prose overflow-hidden rounded-md">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
        {BRAND.map(([label, key]) => {
          const hex = tokenValue(`--color-brand-${key}`)
          return (
            <div key={key} className="flex h-[92px] flex-col justify-end p-3" style={{ background: hex, color: inkFor(hex) }}>
              <span className="text-[0.8rem] font-semibold">{label}</span>
              <span className="font-mono text-[0.68rem] uppercase">{hex}</span>
            </div>
          )
        })}
      </div>
      <div className="flex h-[112px] flex-col justify-end p-4 text-white" style={{ background: navy }}>
        <span className="text-[0.8rem] font-semibold">Navy</span>
        <span className="font-mono text-[0.68rem] uppercase">{navy}</span>
      </div>
    </div>
  )
}

const GRADIENTS: Array<{ name: string; stops: Array<[label: string, token: string]> }> = [
  { name: "Purple rain", stops: [["Pink", "pink"], ["Purple", "purple"]] },
  { name: "Luscious green", stops: [["Blue", "blue"], ["Green", "green"]] },
  { name: "Blue hour", stops: [["Purple", "purple"], ["Green", "green"]] },
  { name: "Way of water", stops: [["Purple", "purple"], ["Aqua", "aqua"]] },
]

export function BrandGradientTiles() {
  const gradients = GRADIENTS.map((g) => ({
    name: g.name,
    stops: g.stops.map(([label, key]) => ({ label, hex: tokenValue(`--color-brand-${key}`).toUpperCase() })),
  }))
  return <GradientTiles gradients={gradients} />
}

const FAMILY_ORDER = ["graphite", "stone", "slate", "sky", "lavender", "ocean", "emerald", "gold", "amber", "ruby"]

/** One ramp per palette family: "Aa" swatches with the step and hex underneath. */
export function PaletteRamps() {
  const byName = new Map(allTokens().map((t) => [t.name, t.value]))
  return (
    <div className="not-prose space-y-7">
      {FAMILY_ORDER.map((family) => {
        const steps = PALETTE_STEPS.map((step) => ({ step, hex: byName.get(`--color-palette-${family}-${step}`) })).filter(
          (s): s is { step: (typeof PALETTE_STEPS)[number]; hex: string } => !!s.hex
        )
        if (!steps.length) return null
        return (
          <div key={family} id={`palette-${family}`} className="scroll-mt-28">
            <h3 className="mb-2.5 font-heading text-[0.9rem] font-semibold text-foreground capitalize">{family}</h3>
            <div className="overflow-x-auto">
              <div className="grid min-w-[620px] grid-cols-11">
                {steps.map((s) => (
                  <div key={s.step}>
                    <div
                      className="flex h-11 items-center justify-center text-[0.75rem] font-semibold first:rounded-l-sm"
                      style={{ background: s.hex, color: inkFor(s.hex) }}
                    >
                      Aa
                    </div>
                    <div className="mt-2 text-[0.75rem] text-foreground">{s.step}</div>
                    <div className="font-mono text-[0.62rem] text-muted-foreground uppercase">{s.hex}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
