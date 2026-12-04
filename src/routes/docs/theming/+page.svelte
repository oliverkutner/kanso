<script lang="ts">
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';

	const tocItems = [
		{ id: 'convention', label: 'Convention' },
		{ id: 'variables', label: 'List of variables' },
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

	const cssVariablesSnippet = `:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.967 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.967 0 0);
  --muted-foreground: oklch(0.45 0 0);
  --accent: oklch(0.95 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.505 0.213 27.5);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(0.895 0 0);
  --input: oklch(0.6 0 0);
  --ring: oklch(0.205 0 0);
  --radius: 0px;
}

.dark,
[data-theme='dark'] {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.175 0 0);
  --popover: oklch(0.175 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.145 0 0);
  --muted: oklch(0.225 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --border: oklch(0.285 0 0);
  --input: oklch(0.52 0 0);
  --ring: oklch(0.87 0 0);
}`;

	const customColorSnippet = `:root {
  --warning: oklch(0.75 0.16 70);
  --warning-foreground: oklch(0.145 0 0);
}

@theme inline {
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
}`;
	const pageMarkdown = `# Theming — Kanso UI

Using CSS variables and OKLCH tokens in src/routes/layout.css, aligned with shadcn-svelte and Tailwind CSS v4.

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
			<div class="flex items-center justify-between gap-4">
				<h1 class="text-3xl font-semibold tracking-tight">Theming</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Installation', route: '/docs/installation' }}
					next={{ label: 'AI & Agents', route: '/docs/agents' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Using CSS variables and OKLCH tokens in <code class="font-mono text-foreground">
					src/routes/layout.css
				</code>, aligned with shadcn-svelte's convention and Tailwind CSS v4.
			</p>
		</header>

		<section id="convention" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Convention</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				We follow a <code class="font-mono text-foreground">background</code> and
				<code class="font-mono text-foreground">foreground</code> pairing convention. The
				<code class="font-mono text-foreground">background</code> token is used for the surface fill
				and its paired <code class="font-mono text-foreground">-foreground</code> token guarantees WCAG
				AA text contrast across both light and dark modes.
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

		<section id="variables" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">List of variables</h2>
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

		<section id="charts" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Chart tokens (LayerChart)</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Monochrome series variables <code class="font-mono text-foreground">--chart-1</code> through
				<code class="font-mono text-foreground">--chart-5</code> are mapped into Tailwind utilities for
				LayerChart visualizations.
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

		<section id="custom-colors" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Adding new colors</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Declare a CSS variable on <code class="font-mono text-foreground">:root</code> and register
				it in <code class="font-mono text-foreground">@theme inline</code> to expose it as a
				Tailwind v4 utility (<code class="font-mono text-foreground">bg-warning</code>,
				<code class="font-mono text-foreground">text-warning-foreground</code>).
			</p>
			<CodeBlock title="src/routes/layout.css" code={customColorSnippet} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
