<script lang="ts">
	import layoutCss from '../../layout.css?raw';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import RadiusPicker from '#lib/docs/RadiusPicker.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';

	const tocItems = [
		{ id: 'convention', label: 'Convention' },
		{ id: 'variables', label: 'All variables' },
		{ id: 'radius', label: 'Corner radius' },
		{ id: 'charts', label: 'Chart tokens' },
		{ id: 'status', label: 'Status colors' }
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
		},
		{ name: '--success', bg: 'bg-success', fg: 'text-success-foreground', label: 'Success' },
		{ name: '--warning', bg: 'bg-warning', fg: 'text-warning-foreground', label: 'Warning' }
	];

	const statusRoles = [
		{ name: '--destructive', text: 'The solid fill, for buttons. Deeper and calmer in dark mode.' },
		{ name: '--destructive-foreground', text: 'Text and icons on that fill.' },
		{
			name: '--destructive-text',
			text: 'The tone on any surface: text, icons, invalid field outlines, tinted badges and alerts.'
		}
	];

	const modes = [
		{ theme: 'light', label: 'Light' },
		{ theme: 'dark', label: 'Dark' }
	] as const;

	const chartTokens = [
		{ name: '--chart-1', cls: 'bg-chart-1' },
		{ name: '--chart-2', cls: 'bg-chart-2' },
		{ name: '--chart-3', cls: 'bg-chart-3' },
		{ name: '--chart-4', cls: 'bg-chart-4' },
		{ name: '--chart-5', cls: 'bg-chart-5' }
	];

	/* Read from layout.css itself so the docs can't drift from the real tokens. The whole theme: geometry, the color system, and the selectors that force a mode. */
	const cssVariablesSnippet = layoutCss
		.slice(layoutCss.indexOf(':root {'), layoutCss.indexOf("[data-radius='none']"))
		.trim()
		.replaceAll('\t', '  ');

	const radiusSnippet = `<!-- src/app.html -->
<html data-radius="sm"> <!-- none = 0px (default), sm = 4px, md = 8px -->`;

	const customColorSnippet = `:root {
  --info: oklch(0.488 0.243 264.376); /* blue-700 */
  --info-foreground: oklch(0.985 0 0);
  --info-text: light-dark(oklch(0.488 0.243 264.376), oklch(0.707 0.165 254.624)); /* blue-700 / blue-400 */
}

@theme inline {
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --color-info-text: var(--info-text);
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
			<p class="text-sm leading-relaxed text-muted-foreground">
				Both modes, side by side. Each panel sets <code class="font-mono text-foreground">
					data-theme
				</code>, so it shows that mode whatever this site is set to.
			</p>
			<div class="grid gap-4 pt-1 sm:grid-cols-2">
				{#each modes as mode (mode.theme)}
					<figure
						data-theme={mode.theme}
						class="m-0 flex flex-col gap-3 border border-border bg-background p-3 text-foreground"
					>
						<figcaption class="text-xs font-medium text-muted-foreground">{mode.label}</figcaption>
						<div class="flex flex-col gap-1.5">
							{#each tokens as token (token.name)}
								<div
									class={[
										'flex items-center justify-between gap-3 border border-border px-3 py-2',
										token.bg,
										token.fg
									]}
								>
									<span class="text-sm font-medium">{token.label}</span>
									<span class="font-mono text-[11px]">{token.name}</span>
								</div>
							{/each}
						</div>
						<div class="flex flex-wrap gap-1.5">
							<Badge data-variant="destructive">Failed</Badge>
							<Badge data-variant="success">Deployed</Badge>
							<Badge data-variant="warning">Degraded</Badge>
						</div>
						<div class="grid grid-cols-5 gap-1" aria-hidden="true">
							{#each chartTokens as chart (chart.name)}
								<div class={['h-4', chart.cls]}></div>
							{/each}
						</div>
					</figure>
				{/each}
			</div>
		</section>

		<section id="variables" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">All variables</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				All theme tokens live in <code class="font-mono text-foreground">
					src/routes/layout.css
				</code>
				Each color is written once, as
				<code class="font-mono text-foreground">light-dark(&lt;light&gt;, &lt;dark&gt;)</code>. The
				system setting picks one; <code class="font-mono text-foreground">data-theme</code> on
				<code class="font-mono text-foreground">&lt;html&gt;</code> or a
				<code class="font-mono text-foreground">.dark</code> class forces it. Every pair meets WCAG AA
				in both themes: 4.5:1 for text, 3:1 for field outlines, focus rings and chart marks.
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
				use them with LayerChart. Each step is at least 3:1 against the card, so a series stays
				visible even next to the lightest one.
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

		<section id="status" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Status colors</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Everything else is gray. Three tones carry meaning: destructive, success and warning, taken
				from Tailwind's palette. Each comes as three tokens:
			</p>
			<dl class="flex flex-col divide-y divide-border border-y border-border text-sm">
				{#each statusRoles as role (role.name)}
					<div class="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
						<dt class="shrink-0 font-mono sm:w-44">{role.name}</dt>
						<dd class="text-muted-foreground">{role.text}</dd>
					</div>
				{/each}
			</dl>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Use <code class="font-mono text-foreground">text-destructive-text</code>, not
				<code class="font-mono text-foreground">text-destructive</code>, for red text: the fill is
				too dark to read on a dark background. Don't fade text with opacity either;
				<code class="font-mono text-foreground">text-muted-foreground</code> is already the quietest
				readable step. To add a tone, declare the same three tokens and register them in
				<code class="font-mono text-foreground">@theme inline</code>:
			</p>
			<CodeBlock title="src/routes/layout.css" code={customColorSnippet} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
