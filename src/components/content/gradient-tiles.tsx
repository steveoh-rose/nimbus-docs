"use client"

import * as React from "react"

const DIRECTIONS = [
  { label: "Top right", css: "to top right" },
  { label: "Right", css: "to right" },
  { label: "Bottom right", css: "to bottom right" },
  { label: "Bottom", css: "to bottom" },
]

type Gradient = { name: string; stops: Array<{ label: string; hex: string }> }

/** The four brand gradients, with a direction picker so you can preview each angle. */
export function GradientTiles({ gradients }: { gradients: Gradient[] }) {
  const [direction, setDirection] = React.useState(DIRECTIONS[0].css)
  return (
    <div className="not-prose">
      <div className="-mt-14 mb-6 flex justify-end">
        <label className="sr-only" htmlFor="gradient-direction">
          Gradient direction
        </label>
        <select
          id="gradient-direction"
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
          className="h-8 rounded-md border bg-background px-2.5 text-[0.8rem] text-foreground"
        >
          {DIRECTIONS.map((d) => (
            <option key={d.css} value={d.css}>
              {d.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-x-0 gap-y-6 lg:grid-cols-4">
        {gradients.map((g) => (
          <div key={g.name}>
            <div
              className="h-[120px]"
              style={{ background: `linear-gradient(${direction}, ${g.stops.map((s) => s.hex).join(", ")})` }}
            />
            <div className="mt-2.5 pr-3">
              <div className="text-[0.8rem] font-semibold text-foreground">{g.name}</div>
              {g.stops.map((s) => (
                <div key={s.label} className="mt-1 flex items-center gap-1.5 text-[0.68rem] text-muted-foreground">
                  <span aria-hidden className="size-2.5 rounded-[2px]" style={{ background: s.hex }} />
                  <span className="text-foreground/85">{s.label}</span>
                  <span className="font-mono">{s.hex}</span>
                  <span>· 50%</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
