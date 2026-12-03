# nimbus-docs

Documentation site for the Nimbus design system, built with Next.js, Tailwind and shadcn/ui,
styled with the Nimbus design tokens and using the Nimbus asset icons for its own UI.

It follows the Nimbus structure:

- **Getting started**: welcome, guides for designers and developers, contributing, working with AI
  (hand-written, in `content/getting-started`)
- **Design tokens** from `cc-design-tokens`: overview, all tokens, colours, typography, dimension,
  shadow, borders (plus tone of voice and the colour system, hand-written in `content/foundations`)
- **Icons** from `nimbus-assets`: searchable app and brand icon sets
- **Components** from `nimbus-ui/src/core`: live previews, source and prop tables, generated
  from the same Storybook stories and MDX pages, with usage rules from `docs/*.docs.md`
- **Patterns**: form validation, with a live demo (hand-written, in `content/patterns`)

### Component usage rules

`docs/<name>.docs.md` holds the usage rules for each component (front matter, overview, usage
guidance, usage, do / don't, implementation notes). `src/lib/component-rules.ts` maps each file to
a component and the site shows them on the component's Overview and Usage tabs. The Examples and
API reference sections of those files aren't published: their code uses props the components don't
have, and each page already has live examples and a generated prop table. Components with rules
but no code yet (Select, Drawer, ...) get a guidelines-only page, listed under `GUIDELINES_ONLY` in
`src/lib/nimbus-nav.ts`.

## How it works

The three source repos are private, so their source is **vendored** into this repo and the site builds
anywhere (Vercel included) without access to them.

```
nimbus-ui/src/{core,utils,styles,icons,docs}  ->  src/nimbus/
nimbus-assets/icons                            ->  src/nimbus/assets/icons
cc-design-tokens/{tokens,build}                ->  src/nimbus/tokens
```

`npm run sync` (`scripts/sync-nimbus.mjs`) copies them, rewrites Storybook/webpack-only imports
(`@/`, `~` Sass imports) so they compile under Next, and generates `src/generated/`
(story manifest, prop tables). The source repos are only read, never modified.

Pages are generated from that source:

| Route | Source |
| --- | --- |
| `/docs/components/[name]` | each component's `*.mdx` + `*.stories.tsx` (Storybook doc blocks are mapped onto site components), plus the usage guidance from `docs/<name>.docs.md` |
| `/docs/components/[name]/usage` | the Usage tab: usage rules, do / don't and implementation notes from `docs/<name>.docs.md` (only for components with a rules file) |
| `/docs/foundations/tokens` | searchable index of every token (color, typography, spacing, shadows); reads `cc-design-tokens` built CSS variables + shadow tokens directly |
| `/docs/foundations/{colors,typography,dimension,shadow,borders,layout}` | one page per token category, reusing the same token-reading helpers as the index |
| `/docs/components` | components overview: thumbnail grid split into core and complex components |
| `/docs/introduction`, `/docs/for-designers`, ... | `content/getting-started/<name>.mdx` (not synced; edit directly). `/docs/testing-guide` still comes from nimbus-ui |
| `/docs/icons`, `/docs/icons/{app,brand}` | `nimbus-assets` icon components, read directly |
| `/docs/foundations/[name]`, `/docs/patterns/[name]` | `content/<section>/<name>.mdx` (not synced; edit directly) |

Live previews run the real Nimbus components. Example code is read from the story source, and the
Controls under a preview map Storybook `argTypes` onto small form controls.

## Develop

```bash
npm install
npm run dev
```

Update from local checkouts of the source repos (expected as siblings of this repo, with tokens and
icons already built via their `npm run build`):

```bash
npm run sync
# or point at other locations
NIMBUS_UI_PATH=... NIMBUS_TOKENS_PATH=... NIMBUS_ASSETS_PATH=... npm run sync
```

`src/nimbus/SOURCE.json` records which versions and commits were synced. See
[docs/keeping-docs-in-sync.md](docs/keeping-docs-in-sync.md) for the automated sync workflow.

## Deploy on Vercel

Import the repo in Vercel: the Next.js preset works with no configuration (Node 22, `npm run build`).
Every push to `main`, including the automated sync commits, triggers a deployment.

## Notes

- Code uses Geist Mono with the GitHub Light Shiki theme on pale panels (`src/components/code-block.tsx`, `mdx-pre.tsx`).
- Nimbus is light-only, so there is no dark mode; previews always render on a white surface.
- Nimbus core components are pinned to the same versions as nimbus-ui (`react-aria`, `react-aria-components`,
  `react-stately`, ...). Keep them in step when nimbus-ui upgrades.
- Legacy components in `nimbus-ui/src/components` are not documented, only `core`.
