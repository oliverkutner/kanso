<script lang="ts">
	import { resolve } from '$app/paths';
	import { componentToMarkdown } from '#lib/docs/registry.js';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import ExampleFrame from '#lib/docs/ExampleFrame.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CodeIcon from '@lucide/svelte/icons/code';
	import ExternalLinkIcon from '@lucide/svelte/icons/external-link';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const markdown = $derived(componentToMarkdown(data.doc, data.examples, data.uiSdk, data.styling));
	const hasExamples = $derived(data.examples.length > 0);
	const composition = $derived(data.uiSdk?.composition ?? []);
	const a11y = $derived(data.uiSdk?.accessibility ?? null);
	const tocItems = $derived([
		{ id: 'preview', label: 'Preview' },
		{ id: 'installation', label: 'Installation' },
		{ id: 'usage', label: 'Usage' },
		...(hasExamples
			? [
					{ id: 'examples', label: 'Examples' },
					...data.examples.map((example) => ({
						id: `example-${example.id}`,
						label: example.title,
						indent: true
					}))
				]
			: []),
		{ id: 'api', label: 'API reference' },
		{ id: 'styling', label: 'Styling', indent: true },
		...(a11y ? [{ id: 'accessibility', label: 'Accessibility', indent: true }] : [])
	]);
</script>

<!-- ui-sdk prose marks code with backticks; render those spans as <code>. -->
{#snippet prose(text: string)}
	{#each text.split('`') as chunk, i (i)}
		{#if i % 2}<code>{chunk}</code>{:else}{chunk}{/if}
	{/each}
{/snippet}

<svelte:head>
	<title>{data.doc.name} — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-4">
			<div class="flex flex-col gap-3">
				<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
					<h1 class="text-3xl font-semibold tracking-tight">{data.doc.name}</h1>
					<DocsPageActions
						{markdown}
						copyMessage="Copied {data.doc.name} markdown for AI"
						usageCode={data.doc.usage}
						markdownSlug={data.doc.slug}
						prev={data.prev ? { label: data.prev.name, slug: data.prev.slug } : undefined}
						next={data.next ? { label: data.next.name, slug: data.next.slug } : undefined}
					/>
				</div>
				<p class="text-base leading-relaxed text-muted-foreground">{data.doc.description}</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				{#if data.doc.uiSdkEntry}
					<Badge data-variant="secondary" class="font-mono text-muted-foreground">
						{data.doc.uiSdkEntry}
					</Badge>
				{:else}
					<Badge data-variant="secondary" class="text-muted-foreground">
						Plain Svelte component
					</Badge>
				{/if}
				<a
					href={resolve('/r/[slug].json', { slug: data.doc.slug })}
					class="inline-flex h-5.5 items-center gap-1.5 rounded-md bg-secondary px-2.5 font-mono text-xs font-medium text-muted-foreground hover:text-foreground"
				>
					<span>Source</span>
					<CodeIcon class="h-3 w-3" aria-hidden="true" />
				</a>
			</div>
		</header>

		<section id="preview" aria-label="Preview" class="flex flex-col">
			{#if data.demo}
				<ExampleFrame example={data.demo} hero />
			{/if}
		</section>

		<section id="installation" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Installation</h2>
			<Tabs.Root defaultValue="cli" class="flex flex-col gap-3">
				<Tabs.List data-variant="underline" aria-label="Install with the CLI or by hand">
					<Tabs.Tab value="cli">CLI</Tabs.Tab>
					<Tabs.Tab value="manual">Manual</Tabs.Tab>
				</Tabs.List>
				<Tabs.Panel value="cli">
					<CodeBlock title="terminal" code={`kanso add ${data.doc.slug}`} />
				</Tabs.Panel>
				<Tabs.Panel value="manual" class="flex flex-col gap-3">
					<p class="text-sm leading-relaxed text-muted-foreground">
						Copy these files from the <a
							href={resolve('/r/[slug].json', { slug: data.doc.slug })}
							class="underline underline-offset-4"
						>
							source
						</a>. <code>index.ts</code> imports the CSS, so unused components ship none.
					</p>
					<CodeBlock
						title="files"
						code={data.doc.files.map((f) => `src/lib/components/ui/${f}`).join('\n')}
					/>
				</Tabs.Panel>
			</Tabs.Root>
		</section>

		<section id="usage" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Usage</h2>
			<CodeBlock title="{data.doc.slug}.svelte" code={data.doc.usage} />
			{#each composition as tree, i (i)}
				<CodeBlock title="anatomy" code={tree} />
			{/each}
		</section>

		{#if hasExamples}
			<section id="examples" class="gap-heading flex flex-col">
				<h2 class="text-xl font-semibold tracking-tight">Examples</h2>
				<div class="flex flex-col gap-10">
					{#each data.examples as example (example.id)}
						<div id="example-{example.id}" class="flex scroll-mt-20 flex-col gap-3">
							<div class="flex flex-col gap-1">
								<h3 class="text-base font-semibold tracking-tight">{example.title}</h3>
								{#if example.description}
									<p class="text-sm leading-relaxed text-muted-foreground">
										{example.description}
									</p>
								{/if}
							</div>
							<ExampleFrame {example} />
						</div>
					{/each}
				</div>
			</section>
		{/if}

		<section id="api" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">API reference</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				{#if data.uiSdk}
					Kanso re-exports <code>{data.uiSdk.entry}</code> and adds only CSS: props, events and
					keyboard behavior are ui-sdk v{data.uiSdk.version}'s, linked per part.
				{:else}
					Plain Svelte components: native elements, every attribute passed through.
				{/if}
			</p>
			{#if data.uiSdk?.parts.length || data.kansoParts.length}
				<div class="overflow-x-auto rounded-md border border-border">
					<table class="w-full text-sm">
						<thead class="bg-muted text-left text-muted-foreground">
							<tr>
								<th class="h-9 px-3 font-medium">Part</th>
								<th class="h-9 px-3 font-medium">{data.uiSdk ? 'ui-sdk part' : 'Renders'}</th>
							</tr>
						</thead>
						<tbody>
							{#each data.kansoParts as part (part.name)}
								<tr class="border-t border-border">
									<td class="px-3 py-2 font-mono text-xs whitespace-nowrap">{part.name}</td>
									<td class="px-3 py-2 font-mono text-xs text-muted-foreground">
										{part.renders ?? 'Kanso, plain Svelte'}
									</td>
								</tr>
							{/each}
							{#each data.uiSdk?.parts ?? [] as part (part.uiSdk)}
								<tr class="border-t border-border">
									<td class="px-3 py-2 font-mono text-xs whitespace-nowrap">
										{part.kanso ?? '—'}
									</td>
									<td class="px-3 py-2 font-mono text-xs whitespace-nowrap">
										<!-- eslint-disable svelte/no-navigation-without-resolve -- external docs -->
										<a
											href={part.href}
											target="_blank"
											rel="noreferrer"
											class="inline-flex items-center gap-1 underline-offset-4 hover:underline"
										>
											{part.uiSdk}
											<ExternalLinkIcon class="h-3 w-3 text-muted-foreground" aria-hidden="true" />
										</a>
										<!-- eslint-enable svelte/no-navigation-without-resolve -->
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
			{#if data.uiSdk?.guides.length}
				<div class="mt-4 flex flex-col gap-3">
					<h3 class="text-base font-semibold tracking-tight">More patterns on ui-sdk.dev</h3>
					<p class="text-sm leading-relaxed text-muted-foreground">
						Behavior guides that need no extra styling. The Kanso CSS already covers their parts.
					</p>
					<ul class="flex flex-wrap gap-2">
						{#each data.uiSdk.guides as guide (guide.href)}
							<li>
								<!-- eslint-disable svelte/no-navigation-without-resolve -- external docs -->
								<a
									href={guide.href}
									target="_blank"
									rel="noreferrer"
									class="inline-flex h-7 items-center gap-1 rounded-md border border-border px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
								>
									{guide.title}
								</a>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							</li>
						{/each}
					</ul>
				</div>
			{/if}

			<div id="styling" class="mt-4 flex scroll-mt-20 flex-col gap-3">
				<h3 class="text-base font-semibold tracking-tight">Styling</h3>
				<p class="text-sm leading-relaxed text-muted-foreground">
					Target a part by its <code>data-slot</code>; Tailwind classes always win over the
					component layer.
				</p>
				{#if data.styling.length}
					<div class="overflow-x-auto rounded-md border border-border">
						<table class="w-full text-sm">
							<thead class="bg-muted text-left text-muted-foreground">
								<tr>
									<th class="h-9 px-3 font-medium">data-slot</th>
									<th class="h-9 px-3 font-medium">States styled</th>
								</tr>
							</thead>
							<tbody>
								{#each data.styling as hook (hook.slot)}
									<tr class="border-t border-border">
										<td class="px-3 py-2 font-mono text-xs whitespace-nowrap">{hook.slot}</td>
										<td class="px-3 py-2 font-mono text-xs text-muted-foreground">
											{hook.states.length ? hook.states.join(', ') : '—'}
										</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				{/if}
				{#if data.doc.variants?.length}
					<div class="flex flex-wrap items-center gap-2">
						<span class="mr-1 font-mono text-xs text-muted-foreground">
							data-variant{#if data.doc.variantsOn?.length}{` on ${data.doc.variantsOn.join(', ')}`}{/if}
						</span>
						{#each data.doc.variants as v (v)}
							<Badge data-variant="outline" class="font-mono">{v}</Badge>
						{/each}
					</div>
				{/if}
				{#if data.doc.sizes?.length}
					<div class="flex flex-wrap items-center gap-2">
						<span class="mr-1 font-mono text-xs text-muted-foreground">
							data-size{#if data.doc.sizesOn?.length}{` on ${data.doc.sizesOn.join(', ')}`}{/if}
						</span>
						{#each data.doc.sizes as s (s)}
							<Badge data-variant="outline" class="font-mono">{s}</Badge>
						{/each}
					</div>
				{/if}
			</div>

			{#if a11y}
				<div id="accessibility" class="mt-4 flex scroll-mt-20 flex-col gap-3">
					<h3 class="text-base font-semibold tracking-tight">Accessibility</h3>
					{#if a11y.summary}
						<p class="text-sm leading-relaxed text-muted-foreground">
							{@render prose(a11y.summary)}
						</p>
					{/if}
					{#if a11y.keyboardNote}
						<p class="text-sm leading-relaxed text-muted-foreground">
							{@render prose(a11y.keyboardNote)}
						</p>
					{/if}
					{#if a11y.keyboard.length}
						<div class="overflow-x-auto rounded-md border border-border">
							<table class="w-full text-sm">
								<thead class="bg-muted text-left text-muted-foreground">
									<tr>
										<th class="h-9 px-3 font-medium">Key</th>
										<th class="h-9 px-3 font-medium">Does</th>
									</tr>
								</thead>
								<tbody>
									{#each a11y.keyboard as row (row.keys)}
										<tr class="border-t border-border">
											<td class="px-3 py-2 align-top whitespace-nowrap">
												<span class="flex flex-wrap gap-1">
													{#each row.keys.split(/,\s*/) as key (key)}
														<Kbd>{key}</Kbd>
													{/each}
												</span>
											</td>
											<td class="px-3 py-2 text-xs leading-relaxed text-muted-foreground">
												{@render prose(row.does)}
											</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					{/if}
				</div>
			{/if}

			<p
				class="mt-4 rounded-md border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground"
			>
				<strong class="font-medium text-foreground">For agents:</strong>
				{data.doc.aiNotes}
			</p>
		</section>

		<footer class="flex items-center justify-between pt-4">
			{#if data.prev}
				<a
					href={resolve('/docs/components/[slug]', { slug: data.prev.slug })}
					class="inline-flex items-center gap-1.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<ArrowLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
					<span>{data.prev.name}</span>
				</a>
			{:else}
				<span></span>
			{/if}
			{#if data.next}
				<a
					href={resolve('/docs/components/[slug]', { slug: data.next.slug })}
					class="inline-flex items-center gap-1.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<span>{data.next.name}</span>
					<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			{/if}
		</footer>
	</article>

	<DocsToc items={tocItems} />
</div>
