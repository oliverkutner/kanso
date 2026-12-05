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
4. **Zero-wrapper `@ui-sdk/svelte` primitives (plus zero-JS `Button`)** — import from `#lib/components/ui/<name>/index.js` (this imports the colocated CSS for automatic Vite tree-shaking and re-exports `@ui-sdk/svelte/*` untouched). Use `bind:value`, `bind:open`, `bind:checked`, and `{#snippet render({ props })}` directly on `@ui-sdk/svelte` parts.
   - **Button vs. ActionButton.** `Button` is a zero-JS native `<button>` (or `<a>` when `href` is passed) with `pending` support. Import `ActionButton` from `#lib/components/ui/button/index.js` when you need `@ui-sdk/svelte/button` Promise auto-pending or standalone `createAgent()` discovery (tree-shakes to 0 B when unused).
   - **One name per part.** Single components are named imports: `Button`, `ActionButton`, `Badge`, `Kbd`, `Label`, `Spinner`, `Skeleton`, `Separator`, `Textarea`. Everything else is a namespace: `import * as Select from '…/select/index.js'`, then `Select.Root`, `Select.Trigger`. There is no `SelectTrigger` and no `Button.Root`.
5. **AI-agent readiness** — every `@ui-sdk/svelte` primitive is discoverable via `createAgent()` from `@ui-sdk/svelte/agent` and WebMCP:
   - Use `ActionButton` for standalone buttons or form submit buttons that an agent should discover and press via `agent.act()`.
   - Give every control a clear label (`Field.Label`, visible text, or `aria-label`).
   - Add `data-agent-confirm="Reason..."` on destructive actions (`AlertDialog.Close`, delete buttons).
   - Add `data-agent-secret` on passwords/API keys.
   - Never use `FieldControl` — always pair `Field.Root` with `Input.Root`, `Select.Root`, or `Textarea`.

## Do NOT Hallucinate (Common `shadcn-svelte` Mistakes)

- Do NOT write `<Badge variant="outline">` → write `<Badge data-variant="outline">`.
- Do NOT write `<Button variant="destructive" size="sm">` → write `<Button data-variant="destructive" data-size="sm">`.
- Do NOT write `<Card.Root size="sm">` → write `<Card.Root data-size="sm">`.
- `Dialog`, `AlertDialog` and `Drawer` have `Header` and `Footer` (plain layout `<div>`s), as in shadcn-svelte. For the corner X, put `<Dialog.Close data-variant="ghost" data-size="icon-sm" aria-label="Close" />` directly in `Dialog.Content`; left empty it draws the X.
- Do NOT write `<Button asChild>`, `child` snippets, or `{#snippet render}` on `<Button>` → pass `href="..."` directly (`<Button href="/docs">Docs</Button>`). On `@ui-sdk/svelte` parts (`ActionButton`, `DropdownMenu.Item`, etc.), use `{#snippet render({ props })}<a {...props} href="...">...</a>{/snippet}`.
- Do NOT write `text-destructive` or `text-green-600` for colored text → write `text-destructive-text`, `text-success-text`, `text-warning-text` (they pass AA in both themes). Do NOT fade text with `/70`-style opacity; `text-muted-foreground` is the quietest readable step.
- Do NOT write pixel sizes like `text-[13px]` or `leading-[1.4]` → use Tailwind's scale (`text-xs`, `text-sm`, `text-base`, `text-xl`…, `leading-snug`, `leading-relaxed`). Components use the same scale.
- Do NOT wrap classes in `cn(...)` → pass plain strings or Svelte 5 class arrays `class={['...', active && '...']}`.

## Component Cheat Sheet

- **Button / ActionButton / ButtonGroup**: `Button` (zero-JS native with `href`, `pending`), `ActionButton` (`@ui-sdk/svelte/button`); `data-variant`: `default | outline | secondary | ghost | destructive | link`; `data-size`: `default | sm | lg | icon | icon-sm | icon-lg`; `ButtonGroup.Root` (`orientation`), `Text`, `Separator`
- **Badge**: `data-variant`: `default | secondary | destructive | success | warning | outline | ghost`
- **Alert**: `Alert.Root`, `Alert.Title`, `Alert.Description`; `data-variant`: `default | destructive | success | warning`
- **Card / Empty**: `Card.Root`, `Header`, `Title`, `Description`, `Action` (top-right of the header), `Content`, `Footer` (`data-size`: `default | sm`); `Empty.Root`, `Header`, `Media` (`data-variant`: `default | icon`), `Title`, `Description`, `Content`
- **Dialog / AlertDialog / Drawer**: `Root`, `Trigger`, `Backdrop`, `Content`, `Header`, `Title`, `Description`, `Footer`, `Close` (`Drawer` also has `Handle`, `side="right | left | bottom | top"`)
- **Button-like parts** — `Dialog.Trigger`/`Close`, `AlertDialog.Trigger`/`Close`, `Drawer.Trigger`/`Close`, `Popover.Trigger`/`Close`, `Toast.Action`/`Close` — take exactly `Button`'s `data-variant` and `data-size`. With no `data-variant` they are the filled default, like `<Button>`; write `data-variant="outline"` for a secondary action such as Cancel. `DropdownMenu.Trigger` and `Tooltip.Trigger` take the same values but keep their own outline look until you set one: `<Tooltip.Trigger data-variant="ghost" data-size="icon" aria-label="Bold">`. Never wrap a `Button` in a trigger's `render` snippet.
- **Navigation**: `Breadcrumb` (`Root`, `List`, `Item`, `Link`, `Page`, `Separator`, `Ellipsis`), `NavigationMenu` (`Root`, `List`, `Item`, `Trigger`, `Content`, `Link`, `Viewport`), `Menubar` (`Root` wrapping `DropdownMenu.Root`), `Pagination` (`Root`, `List`, `Item`, `Link`, `Previous`, `Next`, `First`, `Last`, `Ellipsis`), `Tabs` (`Root`, `List` `data-variant="underline"`, `Tab`, `Indicator`, `Panel`), `SegmentedControl` (`Root`, `Indicator`, `Item`), `Toolbar` (`Root`, `Button`, `Group`, `Link`, `Separator`)
- **Menus & Search**: `DropdownMenu` (`Root`, `Trigger`, `Content`, `Group`, `GroupLabel`, `Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`), `Autocomplete`, `Combobox` (`Root`, `Label`, `Input`, `Content`, `List`, `Item`, `ItemIndicator`, `Empty`, `Chips`, `Chip`), `Command` (`Root`, `Input`, `List`, `Empty`, `Group`, `GroupLabel`, `Item`, `Shortcut`, `Separator`), `Listbox`, `Select` (`Root` `items`, `Trigger` `data-size`, `Value`, `Content`, `Item`, `ItemIndicator`, `Group`, `GroupLabel`, `Separator`), `TriggerMenu` (`@`/`/` caret menus)
- **Inputs, Dates & Media**: `Field` (`Root`, `Label`, `Description`, `Error`), `Label`, `Input` (`Root` `data-size`, `Group`, `Clear`), `Textarea`, `NumberInput`, `OTPInput`, `PasswordInput`, `TokenInput`, `FileInput`, `DateInput`, `TimeInput`, `Calendar`, `DatePicker`, `ColorPicker`, `ImageCropper`, `Rating`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Toggle`
- **Feedback, Overlays & Layout**: `Avatar` (`data-size`), `Progress`, `Meter` (`Indicator` `data-variant="default | success | warning | destructive"`), `Skeleton`, `Spinner` (`data-size`), `Toast`, `Tooltip`, `Popover`, `HoverCard`, `Accordion`, `Collapsible`, `Carousel`, `Resizable` (`Root`, `Panel`, `Handle`), `ScrollArea`, `Timeline`, `Tree`, `Waterfall`, `Kbd`, `Separator`, `Table`

## Utilities

- `#lib/form.js`: `fieldProps`, `textControlProps`, `selectControlProps`, `radioGroupControlProps`, `checkedControlProps`, `checkboxGroupControlProps`, `numberControlProps`, `dateControlProps` for `@formisch/svelte` + `valibot`. Spread `fieldProps(field)` on `Field.Root` and the matching helper on the control; show `<Field.Error match>{field.errors[0]}</Field.Error>`. Guide: /docs/forms.
- `#lib/shortcuts.js`: `useShortcut`, `useShortcutHint`, `formatShortcut`, `registerShortcut`.
- `#lib/async-options.js`: `useAsyncOptions`, `createAsyncOptions`.
- `#lib/utils.js`: `WithElementRef`, `Styled`, `copyToClipboard`, `formatBytes`, `debounce`.
- Headless `@ui-sdk/svelte` utilities (import from `@ui-sdk/svelte/<name>`, or `#lib/<name>.js` in this repo): `history` (undo/redo), `observe` (`withSource`), `overlays` (`OverlayHost`), `text-match` (fuzzy highlight), `color` (OKLCH math), `date` (ISO dates), `number`, `image` (`cropImage`), `gesture`, `primitive` (`createParts`).

## Coming From shadcn-svelte

- Sheet → `Drawer` with `side`. Sonner → `Toast` (`Toast.toast()`, `.success`, `.promise`). Context Menu → `DropdownMenu.ContextTrigger`.
- Toggle Group → `Toggle.Group`. Range Calendar → `Calendar mode="range"`. Input OTP → `OTPInput`. Data Table → `Table` + the CRUD block.
- `variant="x"` / `size="x"` props → `data-variant="x"` / `data-size="x"` attributes. No `cn()`: pass Tailwind classes.

## Machine-Readable Endpoints

- `/llms.txt` — compact index + contract
- `/llms-full.txt` — full usage reference for all components
- `/registry.json` — machine-readable registry index
- `/r/<slug>.json` — raw source files + dependency graph for any component
