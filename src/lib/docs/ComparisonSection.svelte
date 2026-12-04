<script lang="ts">
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';

	const rows = [
		{
			dimension: 'CSS Merge Runtime',
			kanso: '0 B (native @layer components)',
			shadcn: 'tailwind-merge + clsx + tailwind-variants',
			daisy: '0 B (Tailwind plugin)'
		},
		{
			dimension: 'Interactive Behavior',
			kanso: '55+ @ui-sdk/svelte primitives, zero wrappers',
			shadcn: 'Bits UI + 150+ wrapper .svelte files',
			daisy: 'CSS only (no ARIA keyboard/focus state)'
		},
		{
			dimension: 'Top-Layer Popups',
			kanso: 'Native browser top layer, zero portals',
			shadcn: 'Portal wrappers + z-index management',
			daisy: 'Manual z-index / checkbox hacks'
		},
		{
			dimension: 'Runtime AI Agents',
			kanso: 'Built-in createAgent(), WebMCP, data-agent-confirm',
			shadcn: 'Not built in',
			daisy: 'Not built in'
		},
		{
			dimension: 'Coding AI Token Cost',
			kanso: 'Low (data-variant/size + /llms.txt)',
			shadcn: 'High (repeated multi-line utility strings)',
			daisy: 'Low (semantic classes)'
		},
		{
			dimension: 'CSS Tree-Shaking',
			kanso: 'Per-component colocated CSS (0 B unused)',
			shadcn: 'Utility-scanned, wrapper code stays',
			daisy: 'Plugin-level component bundles'
		},
		{
			dimension: 'Tailwind Overrides',
			kanso: 'Direct class="..." wins via CSS cascade',
			shadcn: 'Requires cn() runtime merge',
			daisy: 'Plugin cascade, occasional specificity clashes'
		},
		{
			dimension: 'Svelte 5 / Kit 3',
			kanso: 'Runes, Snippets, #lib, Formisch + Valibot, Preferences',
			shadcn: 'Svelte 5 + Superforms / Formsnap',
			daisy: 'Framework-agnostic HTML/CSS'
		}
	];

	const closeScript = '</' + 'script>';

	const kansoSnippet = `<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
${closeScript}

<!-- Accessible, pending-aware, agent-operable, 0 B merge runtime -->
<Button data-variant="primary" data-size="sm" class="uppercase">
  Deploy
</Button>`;

	const shadcnSnippet = `<!-- Needs button.svelte + tailwind-variants + tailwind-merge + clsx -->
<Button
  variant="default"
  size="sm"
  class="uppercase"
>
  Deploy
</Button>
<!-- Plus ~45 lines of utility-string variant definitions in button.svelte -->`;

	const daisySnippet = `<!-- Short markup, but plain HTML button: no async pending lock,
     no focusableWhenDisabled, no agent bridge, no ARIA state primitives -->
<button class="btn btn-primary btn-sm uppercase">
  Deploy
</button>`;
</script>

<section id="comparison" class="flex flex-col gap-6">
	<div class="flex flex-col gap-1.5">
		<h2 class="text-xl font-semibold tracking-tight">Kanso vs. shadcn-svelte vs. daisyUI</h2>
		<p class="max-w-2xl text-sm leading-relaxed text-muted-foreground">
			The styling ergonomics of daisyUI, the local ownership of shadcn-svelte, and the top-layer
			accessibility and runtime AI agent bridge of @ui-sdk/svelte — without wrapper or merge bloat.
		</p>
	</div>

	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>Capability</Table.Head>
				<Table.Head>Kanso</Table.Head>
				<Table.Head>shadcn-svelte</Table.Head>
				<Table.Head>daisyUI</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each rows as row (row.dimension)}
				<Table.Row>
					<Table.Cell class="font-medium whitespace-nowrap">{row.dimension}</Table.Cell>
					<Table.Cell class="font-medium text-foreground">{row.kanso}</Table.Cell>
					<Table.Cell class="text-muted-foreground">{row.shadcn}</Table.Cell>
					<Table.Cell class="text-muted-foreground">{row.daisy}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>

	<Tabs.Root defaultValue="kanso" class="w-full">
		<Tabs.List aria-label="Code comparison" data-variant="underline">
			<Tabs.Tab value="kanso">Kanso</Tabs.Tab>
			<Tabs.Tab value="shadcn">shadcn-svelte</Tabs.Tab>
			<Tabs.Tab value="daisy">daisyUI</Tabs.Tab>
			<Tabs.Indicator />
		</Tabs.List>
		<Tabs.Panel value="kanso">
			<CodeBlock code={kansoSnippet} />
		</Tabs.Panel>
		<Tabs.Panel value="shadcn">
			<CodeBlock code={shadcnSnippet} />
		</Tabs.Panel>
		<Tabs.Panel value="daisy">
			<CodeBlock code={daisySnippet} />
		</Tabs.Panel>
	</Tabs.Root>
</section>
