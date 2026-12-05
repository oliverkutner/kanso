<script lang="ts">
	import { resolve } from '$app/paths';
	import BenchmarkShowcase from '#lib/docs/BenchmarkShowcase.svelte';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

	const rows = [
		{
			dimension: 'Style API',
			kanso: 'data-variant / data-size, typed per component',
			shadcn: 'variant / size props (tailwind-variants)',
			daisy: 'Modifier classes (btn-outline)'
		},
		{
			dimension: 'Class merging at runtime',
			kanso: 'None. CSS cascade layers (0 B)',
			shadcn: 'cn(): tailwind-merge + clsx (14.2 kB gzip)',
			daisy: 'None (0 B)'
		},
		{
			dimension: 'Keyboard, focus, ARIA',
			kanso: '@ui-sdk/svelte primitives + zero-JS Button',
			shadcn: 'Bits UI primitives',
			daisy: 'CSS only. You add behavior'
		},
		{
			dimension: 'Popups',
			kanso: 'Browser top layer, no portals',
			shadcn: 'Portals',
			daisy: 'Native <dialog>, CSS dropdowns'
		},
		{
			dimension: 'Runtime AI agents',
			kanso: 'createAgent(), WebMCP, data-agent-confirm',
			shadcn: 'Not built in',
			daisy: 'Not built in'
		},
		{
			dimension: 'Who owns the code',
			kanso: 'You: files copied into your repo',
			shadcn: 'You: files copied into your repo',
			daisy: 'The plugin, via npm'
		},
		{
			dimension: 'Maturity',
			kanso: 'Early. Built on ui-sdk beta',
			shadcn: 'Established',
			daisy: 'Established'
		}
	];

	const closeScript = '</' + 'script>';

	const kansoSnippet = `<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
${closeScript}

<Button data-size="sm" class="uppercase">
  Deploy
</Button>`;

	const shadcnSnippet = `<Button
  variant="default"
  size="sm"
  class="uppercase"
>
  Deploy
</Button>`;

	const daisySnippet = `<button class="btn btn-primary btn-sm uppercase">
  Deploy
</button>`;
</script>

<section id="comparison" class="flex flex-col gap-6">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div class="flex flex-col gap-1.5">
			<h2 class="text-xl font-semibold tracking-tight">How Kanso compares</h2>
			<p class="max-w-2xl text-sm leading-relaxed text-muted-foreground">
				Short markup like daisyUI, files you own like shadcn-svelte, and behavior from
				@ui-sdk/svelte. The trade-off: Kanso is young and its foundation is still in beta.
			</p>
		</div>
		<Button href={resolve('/docs/benchmarks')} data-variant="outline" data-size="sm">
			<span>Full benchmarks &amp; live race</span>
			<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
		</Button>
	</div>

	<BenchmarkShowcase showLink />

	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head><span class="sr-only">Feature</span></Table.Head>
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
		<Tabs.List aria-label="The same button in each library" data-variant="underline">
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
