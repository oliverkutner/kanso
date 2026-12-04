<script lang="ts">
	import layoutCss from '../../layout.css?raw';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import RadiusPicker from '#lib/docs/RadiusPicker.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const tocItems = [
		{ id: 'convention', label: 'Convention' },
		{ id: 'variables', label: 'All variables' },
		{ id: 'radius', label: 'Corner radius' },
		{ id: 'charts', label: 'Chart tokens' },
		{ id: 'custom-colors', label: 'Adding new colors' }
	];

	const tokens = [
		{ name: '--background', bg: 'bg-background', fg: 'text-foreground', label: 'Background' },
		{ name: '--foreground', bg: 'bg-foreground', fg: 'text-background', label: 'Foreground' },
		{ name: '--primary', bg: 'bg-primary', fg: 'text-primary-foreground', label: 'Primary' },
		{
			name: '--secondary',
			bg: 'bg-secondary',
			fg: 'text-secondary-foreground',
			label: 'Secondary'
		},
		{ name: '--muted', bg: 'bg-muted', fg: 'text-muted-foreground', label: 'Muted' },
		{ name: '--accent', bg: 'bg-accent', fg: 'text-accent-foreground', label: 'Accent' },
		{
			name: '--destructive',
			bg: 'bg-destructive',
			fg: 'text-destructive-foreground',
			label: 'Destructive'
		}
	];

	const chartTokens = [
		{ name: '--chart-1', cls: 'bg-chart-1' },
		{ name: '--chart-2', cls: 'bg-chart-2' },
		{ name: '--chart-3', cls: 'bg-chart-3' },
		{ name: '--chart-4', cls: 'bg-chart-4' },
		{ name: '--chart-5', cls: 'bg-chart-5' }
	];

	/* Read from layout.css itself so the docs can't drift from the real tokens. */
	function block(selector: string) {
		const start = layoutCss.indexOf(selector);
		return start === -1 ? '' : layoutCss.slice(start, layoutCss.indexOf('\n}', start) + 2);
	}

	const cssVariablesSnippet = [block(':root {'), block(".dark,\n[data-theme='dark'] {")]
		.filter(Boolean)
		.join('\n\n')
		.replaceAll('\t', '  ');

	const radiusSnippet = `<!-- src/app.html -->
<html data-radius="sm"> <!-- none = 0px (default), sm = 4px, md = 8px -->`;

	const customColorSnippet = `:root {
  --warning: oklch(0.75 0.16 70);
  --warning-foreground: oklch(0.145 0 0);
}

@theme inline {
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
}`;
	const pageMarkdown = `# Theming — Kanso UI

Every color, the radius and the fonts are CSS variables in src/routes/layout.css. Names follow shadcn-svelte, so its themes port over.

\`\`\`css
${cssVariablesSnippet}
\`\`\``;
</script>

<svelte:head>
	<title>Theming — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Theming</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Installation', route: '/docs/installation' }}
					next={{ label: 'AI & Agents', route: '/docs/agents' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Every color, the radius and the fonts are CSS variables in
				<code>src/routes/layout.css</code>. Names follow shadcn-svelte, so its themes port over.
			</p>
		</header>

		<section id="convention" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Convention</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				We follow a <code class="font-mono text-foreground">background</code> and
				<code class="font-mono text-foreground">foreground</code> pairing convention. The
				<code class="font-mono text-foreground">background</code> token is used for the surface fill
				and its paired <code class="font-mono text-foreground">-foreground</code> token is the text color
				that reads on it, in light and dark mode.
			</p>
			<div class="grid gap-3 pt-1 sm:grid-cols-2">
				{#each tokens as token (token.name)}
					<div
						class={[
							'flex items-center justify-between border border-border px-4 py-3',
							token.bg,
							token.fg
						]}
					>
						<span class="text-sm font-medium">{token.label}</span>
						<code class="font-mono text-xs opacity-85">{token.name}</code>
					</div>
				{/each}
			</div>
		</section>

		<section id="variables" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">All variables</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				All theme tokens live in <code class="font-mono text-foreground">
					src/routes/layout.css
				</code>
				and respond to both <code class="font-mono text-foreground">.dark</code> and
				<code class="font-mono text-foreground">[data-theme='dark']</code> via
				<code class="font-mono text-foreground">@custom-variant dark</code>.
			</p>
			<CodeBlock title="src/routes/layout.css" code={cssVariablesSnippet} />
		</section>

		<section id="radius" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Corner radius</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Components are square by default. Set <code>data-radius</code> on the
				<code>&lt;html&gt;</code> element to round all of them. It only works there: the
				<code>--radius-sm</code>, <code>-md</code> and <code>-lg</code> steps are computed once, on the
				root.
			</p>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Try it: this sets the attribute on this site, and every component restyles at once.
			</p>
			<RadiusPicker class="max-w-xs" />
			<CodeBlock title="src/app.html" code={radiusSnippet} />
		</section>

		<section id="charts" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Chart tokens</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Five gray steps, <code class="font-mono text-foreground">--chart-1</code> to
				<code class="font-mono text-foreground">--chart-5</code>, for chart series. They're Tailwind
				utilities too (<code class="font-mono text-foreground">bg-chart-1</code>), and the blocks
				use them with LayerChart.
			</p>
			<div class="grid grid-cols-5 gap-2">
				{#each chartTokens as chart (chart.name)}
					<div class="flex flex-col gap-1.5">
						<div class={['h-10 border border-border', chart.cls]}></div>
						<code class="font-mono text-[11px] text-muted-foreground">{chart.name}</code>
					</div>
				{/each}
			</div>
		</section>

		<section id="custom-colors" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Adding new colors</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Kanso has no success or warning colors on purpose. If you need one, declare it on
				<code class="font-mono text-foreground">:root</code> and register it in
				<code class="font-mono text-foreground">@theme inline</code> to get Tailwind utilities (<code
					class="font-mono text-foreground"
				>
					bg-warning
				</code>,
				<code class="font-mono text-foreground">text-warning-foreground</code>).
			</p>
			<CodeBlock title="src/routes/layout.css" code={customColorSnippet} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
