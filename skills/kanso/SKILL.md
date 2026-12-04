---
name: kanso
description: Build Svelte 5 + SvelteKit 3 + Tailwind CSS v4 interfaces with Kanso UI components. Use whenever a project has Kanso components under src/lib/components/ui/ or uses @ui-sdk/svelte with Kanso CSS.
---

# Kanso UI Skill

Kanso is a CSS-first, zero-radius monochrome UI kit for Svelte 5, SvelteKit 3, and Tailwind CSS v4, built on `@ui-sdk/svelte`.

## Unbreakable Rules

1. **CSS layer order (`src/routes/layout.css`)** — always put `@import '@ui-sdk/core/layer.css';` on line 1, above `@import 'tailwindcss';`.
2. **One modifier contract everywhere** — use `data-variant` and `data-size` on **every** component (both interactive and presentational). Never pass `variant=` or `size=` Svelte props. `"default"` is the default and may be omitted.
3. **Zero style-merge runtime** — override styles directly with Tailwind v4 utilities in `class="..."`. Never import or write `cn()`, `clsx`, `tailwind-merge`, or `tailwind-variants`. Component CSS lives in `@layer components`, so `@layer utilities` wins natively.
4. **Zero-wrapper `@ui-sdk/svelte` primitives** — import from `#lib/components/ui/<name>/index.js` (this imports the colocated CSS for automatic Vite tree-shaking and re-exports `@ui-sdk/svelte/*` untouched). Use `bind:value`, `bind:open`, `bind:checked`, and `{#snippet render({ props })}` directly.
   - **One name per part.** Single components are named imports: `Button`, `Badge`, `Kbd`, `Spinner`, `Skeleton`, `Separator`, `Textarea`. Everything else is a namespace: `import * as Select from '…/select/index.js'`, then `Select.Root`, `Select.Trigger`. There is no `SelectTrigger` and no `Button.Root`.
5. **AI-agent readiness** — every interactive primitive is discoverable via `createAgent()` from `@ui-sdk/svelte/agent` and WebMCP:
   - Give every control a clear label (`Field.Label`, visible text, or `aria-label`).
   - Add `data-agent-confirm="Reason..."` on destructive actions (`AlertDialog.Close`, delete buttons).
   - Add `data-agent-secret` on passwords/API keys.
   - Never use `FieldControl` — always pair `Field.Root` with `Input.Root`, `Select.Root`, or `Textarea`.

## Do NOT Hallucinate (Common `shadcn-svelte` Mistakes)

- Do NOT write `<Badge variant="outline">` → write `<Badge data-variant="outline">`.
- Do NOT write `<Button variant="destructive" size="sm">` → write `<Button data-variant="destructive" data-size="sm">`.
- Do NOT write `<Card.Root size="sm">` → write `<Card.Root data-size="sm">`.
- Do NOT write `<Dialog.Header>` or `<Dialog.Footer>` → compose directly with flex utilities inside `<Dialog.Content>`.
- Do NOT write `<Button asChild>` or `child` snippets → use `{#snippet render({ props })}<a {...props} href="...">...</a>{/snippet}`.
- Do NOT write `text-destructive` or `text-green-600` for colored text → write `text-destructive-text`, `text-success-text`, `text-warning-text` (they pass AA in both themes). Do NOT fade text with `/70`-style opacity; `text-muted-foreground` is the quietest readable step.
- Do NOT write pixel sizes like `text-[13px]` or `leading-[1.4]` → use Tailwind's scale (`text-xs`, `text-sm`, `text-base`, `text-xl`…, `leading-snug`, `leading-relaxed`). Components use the same scale.
- Do NOT wrap classes in `cn(...)` → pass plain strings or Svelte 5 class arrays `class={['...', active && '...']}`.

## Component Cheat Sheet

- **Button**: `data-variant`: `default | outline | secondary | ghost | destructive | link`; `data-size`: `default | sm | lg | icon | icon-sm | icon-lg`
- **Badge**: `data-variant`: `default | secondary | destructive | success | warning | outline | ghost`
- **Alert**: `Alert.Root`, `Alert.Title`, `Alert.Description`; `data-variant`: `default | destructive | success | warning`
- **Card**: `Card.Root`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Content`, `Card.Footer`; `data-size`: `default | sm`
- **Dialog / AlertDialog**: `Root`, `Trigger`, `Backdrop`, `Content`, `Title`, `Description`, `Close`
- **Button-like parts** — `Dialog.Trigger`/`Close`, `AlertDialog.Trigger`/`Close`, `Popover.Trigger`/`Close`, `Toast.Action`/`Close` — take exactly `Button`'s `data-variant` and `data-size`. With no `data-variant` they are the filled default, like `<Button>`; write `data-variant="outline"` for a secondary action such as Cancel.
- **DropdownMenu**: `Root`, `Trigger`, `Content`, `Group`, `GroupLabel`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`
- **Select**: `Root` (`items`), `Trigger`, `Value`, `Content`, `Item`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`; `Trigger` `data-size`: `default | sm | lg`
- **Tabs**: `Root`, `List` (`data-variant="underline"`), `Tab`, `Indicator`, `Panel`
- **Toggle**: `Toggle.Root`, `Toggle.Group`; `data-variant`: `default | outline`; `data-size`: `default | sm | lg`
- **Input / Textarea / Field**: `Field.Root`, `Field.Label`, `Field.Description`, `Field.Error`, `Input.Root` (`data-size`: `default | sm | lg`), `Input.Group`, `Input.Clear`, `Textarea`
- **Feedback & Display**: `Avatar` (`data-size`: `default | sm | lg`), `Progress` (`Root`, `Label`, `Value`, `Track`, `Indicator`), `Skeleton`, `Spinner` (`data-size`: `default | sm | lg`), `Toast` (`Region`, `Root`, `Title`, `Description`, `Action`, `Close`, `toast`), `Tooltip` (`Root`, `Trigger`, `Content`), `Popover` (`Root`, `Trigger`, `Content`, `Title`, `Description`, `Close`), `Kbd`, `Separator`, `Table`
- **Controls**: `Accordion`, `Checkbox` (`Root`, `Indicator`, `Group`), `Collapsible`, `RadioGroup` (`Root`, `Item`, `Indicator`), `Slider` (`Root`, `Control`, `Track`, `Indicator`, `Thumb`, `Value`), `Switch` (`Root`, `Thumb`)

## Validated Forms (`@formisch/svelte` + `valibot`)

Use `#lib/form.js` (`fieldProps`, `textControlProps`, `selectControlProps`) to bridge Formisch fields to Kanso's `Field.Root`, `Input.Root`, `Textarea`, and `Select.Root` with zero boilerplate.

## Machine-Readable Endpoints

- `/llms.txt` — compact index + contract
- `/llms-full.txt` — full usage reference for all components
- `/registry.json` — machine-readable registry index
- `/r/<slug>.json` — raw source files + dependency graph for any component
