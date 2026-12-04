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

	const markdown = $derived(componentToMarkdown(data.doc));
	const tocItems = $derived([
		{ id: 'preview', label: 'Preview' },
		{ id: 'installation', label: 'Installation' },
		{ id: 'usage', label: 'Usage' },
		...(data.doc.slug === 'button' ? [{ id: 'examples', label: 'Examples' }] : []),
		{ id: 'modifiers', label: 'Variants & agent notes' }
	]);
</script>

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
			<div
				class="flex min-h-[280px] w-full items-center justify-center overflow-x-auto rounded-lg border border-border bg-background p-6 sm:min-h-[360px] sm:p-10"
			>
				<ComponentPreview slug={data.doc.slug} />
			</div>
		</section>

		<section id="installation" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Installation</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Run the CLI (see <a
					href={resolve('/docs/installation')}
					class="underline underline-offset-4"
				>
					Installation
				</a>) or copy the files below into your project. <code>index.ts</code> imports the CSS, so unused
				components ship none.
			</p>
			<CodeBlock title="terminal" code={`kanso add ${data.doc.slug}`} />
			<CodeBlock
				title="files"
				code={data.doc.files.map((f) => `src/lib/components/ui/${f}`).join('\n')}
			/>
		</section>

		<section id="usage" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Usage</h2>
			<CodeBlock title="{data.doc.slug}.svelte" code={data.doc.usage} />
		</section>

		{#if data.doc.slug === 'button'}
			<section id="examples" class="gap-heading flex flex-col">
				<h2 class="text-xl font-semibold tracking-tight">Examples</h2>
				<div class="flex flex-col gap-6">
					<div class="flex flex-col gap-3">
						<h3 class="text-sm font-medium text-muted-foreground">Variants</h3>
						<div
							class="p-frame flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-card"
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
							class="p-frame flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-card"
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
				</div>
			</section>
		{/if}

		<section id="modifiers" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Variants & agent notes</h2>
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
			{#if !data.doc.variants?.length && !data.doc.sizes?.length}
				<p class="text-sm text-muted-foreground">
					No variants or sizes. Style it with Tailwind classes.
				</p>
			{/if}
			<p
				class="rounded-md border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground"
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
