<script lang="ts">
	import { resolve } from '$app/paths';
	import { componentToMarkdown } from '#lib/docs/registry.js';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import ComponentPreview from '#lib/docs/ComponentPreview.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import CodeIcon from '@lucide/svelte/icons/code';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let codeExpanded = $state(false);

	const markdown = $derived(componentToMarkdown(data.doc));
	const tocItems = $derived([
		{ id: 'preview', label: 'Preview' },
		{ id: 'installation', label: 'Installation' },
		{ id: 'usage', label: 'Usage' },
		...(data.doc.slug === 'button' ? [{ id: 'examples', label: 'Examples' }] : []),
		{ id: 'modifiers', label: 'Modifiers & AI Notes' }
	]);

	$effect(() => {
		void data.doc.slug;
		codeExpanded = false;
	});
</script>

<svelte:head>
	<title>{data.doc.name} — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-4">
			<div class="flex flex-col gap-3">
				<div class="flex items-center justify-between gap-4">
					<h1 class="text-3xl font-semibold tracking-tight">{data.doc.name}</h1>
					<DocsPageActions
						{markdown}
						copyMessage="Copied {data.doc.name} markdown for AI"
						usageCode={data.doc.usage}
						prev={data.prev ? { label: data.prev.name, slug: data.prev.slug } : undefined}
						next={data.next ? { label: data.next.name, slug: data.next.slug } : undefined}
					/>
				</div>
				<p class="text-[15px] leading-relaxed text-muted-foreground">{data.doc.description}</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				{#if data.doc.uiSdkEntry}
					<Badge data-variant="secondary" class="font-mono text-muted-foreground">
						{data.doc.uiSdkEntry}
					</Badge>
				{:else}
					<Badge data-variant="secondary" class="text-muted-foreground">
						Presentational Svelte 5
					</Badge>
				{/if}
				<a
					href="#installation"
					class="inline-flex h-5.5 items-center gap-1.5 rounded-md bg-secondary px-2.5 font-mono text-xs font-medium text-muted-foreground hover:text-foreground"
				>
					<span>Component Source</span>
					<CodeIcon class="h-3 w-3" aria-hidden="true" />
				</a>
			</div>
		</header>

		<section id="preview" class="flex flex-col">
			<div class="overflow-hidden rounded-lg border border-border bg-background">
				<div class="flex min-h-[360px] w-full items-center justify-center p-10">
					<ComponentPreview slug={data.doc.slug} />
				</div>
				<div class="border-t border-border">
					<CodeBlock
						code={data.doc.usage}
						collapsible
						bind:expanded={codeExpanded}
						bordered={false}
					/>
				</div>
			</div>
		</section>

		<section id="installation" class="flex flex-col gap-4">
			<h2 class="text-xl font-semibold tracking-tight">Installation</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Copy these files into <code class="font-mono text-foreground">src/lib/components/ui/</code>.
				Colocated CSS is imported directly by
				<code class="font-mono text-foreground">index.ts</code>
				for automatic per-component tree-shaking.
			</p>
			<CodeBlock
				title="files"
				code={data.doc.files.map((f) => `src/lib/components/ui/${f}`).join('\n')}
			/>
		</section>

		<section id="usage" class="flex flex-col gap-4">
			<h2 class="text-xl font-semibold tracking-tight">Usage</h2>
			<CodeBlock title="{data.doc.slug}.svelte" code={data.doc.usage} />
		</section>

		{#if data.doc.slug === 'button'}
			<section id="examples" class="flex flex-col gap-6">
				<h2 class="text-xl font-semibold tracking-tight">Examples</h2>

				<div class="flex flex-col gap-3">
					<h3 class="text-sm font-medium text-muted-foreground">Variants</h3>
					<div
						class="flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-card p-10"
					>
						<Button>Default</Button>
						<Button data-variant="outline">Outline</Button>
						<Button data-variant="secondary">Secondary</Button>
						<Button data-variant="ghost">Ghost</Button>
						<Button data-variant="destructive">Destructive</Button>
						<Button data-variant="link">Link</Button>
					</div>
				</div>

				<div class="flex flex-col gap-3">
					<h3 class="text-sm font-medium text-muted-foreground">Sizes</h3>
					<div
						class="flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-card p-10"
					>
						<Button data-variant="outline" data-size="sm">Small</Button>
						<Button data-variant="outline">Default</Button>
						<Button data-variant="outline" data-size="lg">Large</Button>
						<Button data-variant="outline" data-size="icon-sm" aria-label="Small icon">
							<ArrowUpIcon aria-hidden="true" />
						</Button>
						<Button data-variant="outline" data-size="icon" aria-label="Default icon">
							<ArrowUpIcon aria-hidden="true" />
						</Button>
						<Button data-variant="outline" data-size="icon-lg" aria-label="Large icon">
							<ArrowUpIcon aria-hidden="true" />
						</Button>
					</div>
				</div>
			</section>
		{/if}

		<section id="modifiers" class="flex flex-col gap-4">
			<h2 class="text-xl font-semibold tracking-tight">Modifiers & AI Notes</h2>
			{#if data.doc.variants?.length}
				<div class="flex flex-wrap items-center gap-2">
					<span class="mr-1 font-mono text-xs text-muted-foreground">data-variant</span>
					{#each data.doc.variants as v (v)}
						<Badge data-variant="outline" class="font-mono">{v}</Badge>
					{/each}
				</div>
			{/if}
			{#if data.doc.sizes?.length}
				<div class="flex flex-wrap items-center gap-2">
					<span class="mr-1 font-mono text-xs text-muted-foreground">data-size</span>
					{#each data.doc.sizes as s (s)}
						<Badge data-variant="outline" class="font-mono">{s}</Badge>
					{/each}
				</div>
			{/if}
			<p
				class="rounded-md border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground"
			>
				<strong class="font-medium text-foreground">Agent readiness:</strong>
				{data.doc.aiNotes}
			</p>
		</section>

		<footer class="flex items-center justify-between pt-4">
			{#if data.prev}
				<a
					href={resolve('/docs/components/[slug]', { slug: data.prev.slug })}
					class="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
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
					class="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					<span>{data.next.name}</span>
					<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
				</a>
			{/if}
		</footer>
	</article>

	<DocsToc items={tocItems} />
</div>
