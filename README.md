# Kanso

Kanso (簡素) means simplicity. It is a set of Svelte 5 components you copy into your project:
behavior from [@ui-sdk/svelte](https://ui-sdk.dev), styles in plain CSS layers, and one typed
style API your coding agent can't get wrong.

- **Plain CSS, no merge runtime.** Component styles live in `@layer components`, so any Tailwind
  class you add wins by the cascade. No `cn()`, tailwind-merge or tailwind-variants.
- **Behavior you don't maintain.** Interactive parts are @ui-sdk/svelte, re-exported with a CSS file
  next to them. Keyboard, focus, ARIA, `bind:` and right-to-left come from ui-sdk.
- **One style API.** Components are styled only through `data-slot`, `data-variant` and
  `data-size`, and the allowed values are typed.
- **Readable by agents.** At runtime through `createAgent()` and WebMCP; at coding time through
  `/llms.txt`, a Markdown version of every component page (`/docs/components/<name>.md`) and an
  agent skill.
- **Monochrome and square.** Neutral OKLCH tokens and `--radius: 0px` by default.

## Use it in your project

The CLI isn't on npm yet. Clone Kanso once and alias it:

```bash
git clone https://github.com/oliverkutner/kanso ~/kanso
alias kanso="node ~/kanso/bin/kanso.mjs"
```

Then, in your SvelteKit project:

```bash
pnpm add @ui-sdk/core @ui-sdk/svelte @lucide/svelte @fontsource-variable/inter @fontsource-variable/geist-mono
kanso init                         # tokens, types, utils and the agent skill
kanso add button dialog select     # copies each component, plus the CSS it shares
```

```svelte
<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button data-variant="outline" data-size="sm">Save</Button>
```

The docs site covers [installation](src/routes/docs/installation/+page.svelte), theming and every
component with live examples.

## Work on Kanso

```bash
pnpm install
pnpm dev               # docs site on http://localhost:5173
pnpm lint              # prettier + eslint
pnpm check             # svelte-check
pnpm test:registry     # every data-variant / data-size used matches the contract
pnpm build
```

| Path                                | What's there                                                   |
| ----------------------------------- | -------------------------------------------------------------- |
| `src/lib/components/ui/<name>/`     | One component: `index.ts`, its CSS, and any plain Svelte parts |
| `src/lib/components/ui/contract.ts` | Allowed `data-variant` / `data-size` values per `data-slot`    |
| `src/lib/docs/registry.ts`          | Docs metadata: description, files, usage, notes for agents     |
| `src/lib/docs/examples/<name>/`     | Examples; `00-demo.svelte` is the page's preview               |
| `bin/kanso.mjs`                     | The `kanso` CLI (`init`, `add`)                                |
| `benchmarks/`                       | Size and runtime comparisons with shadcn-svelte and daisyUI    |

## License

[MIT](LICENSE)
