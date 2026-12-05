<script lang="ts">
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import * as Table from '#lib/components/ui/table/index.js';

	const UI_SDK = 'https://ui-sdk.dev/docs/svelte';

	interface Utility {
		file: string;
		summary: string;
		exports: string;
		/** Where the full API lives; Kanso documents only what it adds. */
		href?: string;
	}

	/* Copied by `kanso init`; Kanso-owned or with Kanso helpers on top. */
	const kansoUtilities: Utility[] = [
		{
			file: 'utils',
			summary: 'Types for styled parts, plus small helpers the blocks use.',
			exports: 'WithElementRef, Styled, copyToClipboard, formatBytes, debounce'
		},
		{
			file: 'form',
			summary: 'Spreads @formisch/svelte field state onto Kanso fields and controls. See Forms.',
			exports:
				'fieldProps, textControlProps, selectControlProps, radioGroupControlProps, checkedControlProps, checkboxGroupControlProps, numberControlProps, dateControlProps'
		},
		{
			file: 'shortcuts',
			summary: 'Register keyboard shortcuts and show platform keys (⌘ or Ctrl).',
			exports: 'useShortcut, useShortcutHint, formatShortcut, registerShortcut',
			href: `${UI_SDK}/utilities/shortcuts`
		},
		{
			file: 'async-options',
			summary: 'Debounced, cancellable loading for Combobox and Autocomplete results.',
			exports: 'useAsyncOptions, createAsyncOptions',
			href: `${UI_SDK}/utilities/async-options`
		}
	];

	/* Headless helpers that ship with ui-sdk. Import them straight from the package. */
	const uiSdkUtilities: Utility[] = [
		{
			file: 'color',
			summary: 'Parse, convert, mix and gamut-map colors; contrast ratios.',
			exports: 'parseColor, formatColor, convertColor, mixColor, contrastRatio, toGamut'
		},
		{
			file: 'date',
			summary: 'Calendar math on ISO date strings, locale-aware formatting.',
			exports: 'addDays, addMonths, daysBetween, startOfWeek, dateFormatter'
		},
		{
			file: 'number',
			summary: 'Locale-aware number parsing, formatting and rounding.',
			exports: 'parseNumber, formatNumber, formatNumberRange, clamp, roundTo'
		},
		{
			file: 'text-match',
			summary: 'Fuzzy scoring and match ranges for highlighting results.',
			exports: 'fuzzyScore, matchRanges, matchSegments'
		},
		{
			file: 'history',
			summary: 'Undo and redo for any state, with staged changes.',
			exports: 'createHistory, stageChanges'
		},
		{
			file: 'observe',
			summary: 'Reacts to changes from a source, such as a controller.',
			exports: 'observe, withSource'
		},
		{
			file: 'overlays',
			summary: 'Open dialogs and drawers from script; one host renders them.',
			exports: 'createOverlays, OverlayHost'
		},
		{
			file: 'image',
			summary: 'Crops and rotates an image source into a blob.',
			exports: 'cropImage'
		},
		{
			file: 'gesture',
			summary: 'Velocity, springs and rubber-banding for drag gestures.',
			exports: 'createVelocityTracker, solveSpring, rubberBand'
		},
		{
			file: 'primitive',
			summary: 'Build your own parts on ui-sdk state machines.',
			exports: 'createParts, Portal, PopupContainer',
			href: `${UI_SDK}/custom-parts`
		}
	];

	const tocItems = [
		{ id: 'kanso', label: 'Copied into your project' },
		{ id: 'ui-sdk', label: 'From ui-sdk' }
	];

	const pageMarkdown = [
		'# Utilities',
		'',
		'## Copied into your project',
		...kansoUtilities.map(
			(u) =>
				`- \`#lib/${u.file}.js\`: ${u.summary} Exports ${u.exports}.${u.href ? ` Docs: ${u.href}` : ''}`
		),
		'',
		'## From ui-sdk',
		...uiSdkUtilities.map(
			(u) =>
				`- \`@ui-sdk/svelte/${u.file}\`: ${u.summary} Exports ${u.exports}.${u.href ? ` Docs: ${u.href}` : ''}`
		),
		'',
		`Full reference: ${UI_SDK}`
	].join('\n');
</script>

<svelte:head>
	<title>Utilities — Kanso UI</title>
</svelte:head>

{#snippet utilityTable(items: Utility[], prefix: string, suffix: string)}
	<div class="overflow-x-auto">
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>Import</Table.Head>
					<Table.Head>What it does</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each items as item (item.file)}
					<Table.Row>
						<Table.Cell class="align-top">
							{#if item.href}
								<a
									href={item.href}
									target="_blank"
									rel="external noreferrer"
									class="underline underline-offset-4"
								>
									<code>{prefix}{item.file}{suffix}</code>
								</a>
							{:else}
								<code>{prefix}{item.file}{suffix}</code>
							{/if}
						</Table.Cell>
						<Table.Cell class="whitespace-normal">
							<p>{item.summary}</p>
							<p class="mt-1 text-xs text-muted-foreground">{item.exports}</p>
						</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</div>
{/snippet}

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Utilities</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Theming', route: '/docs/theming' }}
					next={{ label: 'Forms', route: '/docs/forms' }}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				Helpers that sit next to the components. Kanso keeps a few of its own; the rest come from
				<a
					href={UI_SDK}
					target="_blank"
					rel="external noreferrer"
					class="underline underline-offset-4"
				>
					ui-sdk
				</a>
				unchanged, so their reference lives there and stays current when you update the package.
			</p>
		</header>

		<section id="kanso" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Copied into your project</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				<code>kanso init</code> writes these to <code>src/lib</code>. Linked names open the ui-sdk
				guide for the API they wrap.
			</p>
			{@render utilityTable(kansoUtilities, '#lib/', '.js')}
		</section>

		<section id="ui-sdk" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">From ui-sdk</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Import these straight from the package. Kanso adds no styling or wrappers to them.
			</p>
			{@render utilityTable(uiSdkUtilities, '@ui-sdk/svelte/', '')}
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
