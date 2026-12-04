<script lang="ts">
	import { resolve } from '$app/paths';
	import { componentToMarkdown } from '#lib/docs/registry.js';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import ComponentPreview from '#lib/docs/ComponentPreview.svelte';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import CodeIcon from '@lucide/svelte/icons/code';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let codeExpanded = $state(false);

	$effect(() => {
		void data.doc.slug;
		codeExpanded = false;
	});

	async function copyMarkdown() {
		await navigator.clipboard.writeText(componentToMarkdown(data.doc));
		Toast.toast.success(`Copied ${data.doc.name} markdown for AI`);
	}

	async function copyUsage() {
		await navigator.clipboard.writeText(data.doc.usage);
		Toast.toast.success('Copied usage snippet');
	}
</script>

<svelte:head>
	<title>{data.doc.name} — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,48rem)_180px] xl:justify-between">
	<article class="flex min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-4">
			<div class="flex flex-wrap items-start justify-between gap-4">
				<div class="flex max-w-lg flex-col gap-2">
					<h1 class="text-3xl font-semibold tracking-tight">{data.doc.name}</h1>
					<p class="text-[15px] leading-relaxed text-muted-foreground">{data.doc.description}</p>
				</div>

				<div class="flex items-center gap-1.5">
					<div class="inline-flex items-center">
						<Button
							data-variant="soft"
							data-size="sm"
							onclick={copyMarkdown}
							class="gap-1.5 border border-border/60 px-3 text-xs font-medium"
						>
							<CopyIcon class="h-3.5 w-3.5" aria-hidden="true" />
							<span>Copy Page</span>
						</Button>
						<DropdownMenu.Root>
							<DropdownMenu.Trigger
								aria-label="More copy options"
								class="h-8 w-7 border-l-0 border-border/60 bg-muted px-0 text-muted-foreground hover:bg-accent hover:text-foreground"
							>
								<ChevronDownIcon class="h-3.5 w-3.5" aria-hidden="true" />
							</DropdownMenu.Trigger>
							<DropdownMenu.Content align="end">
								<DropdownMenu.Item onSelect={copyMarkdown}>Copy Markdown for AI</DropdownMenu.Item>
								<DropdownMenu.Item onSelect={copyUsage}>Copy Usage Code</DropdownMenu.Item>
								<DropdownMenu.Item>
									{#snippet render({ props })}
										<a {...props} href={resolve('/llms.txt')}>Open llms.txt</a>
									{/snippet}
								</DropdownMenu.Item>
							</DropdownMenu.Content>
						</DropdownMenu.Root>
					</div>

					{#if data.prev}
						{@const prevHref = resolve('/docs/components/[slug]', { slug: data.prev.slug })}
						<Button data-variant="soft" data-size="icon-sm" class="border border-border/60">
							{#snippet render({ props })}
								<a {...props} href={prevHref} aria-label="Previous: {data.prev?.name}">
									<ArrowLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
								</a>
							{/snippet}
						</Button>
					{/if}
					{#if data.next}
						{@const nextHref = resolve('/docs/components/[slug]', { slug: data.next.slug })}
						<Button data-variant="soft" data-size="icon-sm" class="border border-border/60">
							{#snippet render({ props })}
								<a {...props} href={nextHref} aria-label="Next: {data.next?.name}">
									<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
								</a>
							{/snippet}
						</Button>
					{/if}
				</div>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				{#if data.doc.uiSdkEntry}
					<Badge variant="soft" size="sm" class="font-mono text-muted-foreground">
						{data.doc.uiSdkEntry}
					</Badge>
				{:else}
					<Badge variant="soft" size="sm" class="text-muted-foreground">
						Presentational Svelte 5
					</Badge>
				{/if}
				<a
					href="#installation"
					class="inline-flex h-5 items-center gap-1 bg-muted px-2 font-mono text-[11px] font-medium text-muted-foreground hover:text-foreground"
				>
					<span>Component Source</span>
					<CodeIcon class="h-3 w-3" aria-hidden="true" />
				</a>
			</div>
		</header>

		<section id="preview" class="flex flex-col">
			<div class="border border-border bg-card">
				<div class="flex min-h-72 w-full items-center justify-center p-10">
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

		<section id="installation" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Installation</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Copy these files into <code class="font-mono text-foreground">src/lib/components/ui/</code>.
				Colocated CSS is imported directly by
				<code class="font-mono text-foreground">index.ts</code>
				for automatic per-component tree-shaking.
			</p>
			<CodeBlock code={data.doc.files.map((f) => `src/lib/components/ui/${f}`).join('\n')} />
		</section>

		<section id="usage" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Usage</h2>
			<CodeBlock code={data.doc.usage} />
		</section>

		<section id="modifiers" class="flex flex-col gap-3">
			<h2 class="text-xl font-semibold tracking-tight">Modifiers & AI Notes</h2>
			{#if data.doc.variants?.length}
				<div class="flex flex-wrap items-center gap-1.5">
					<span class="mr-1 font-mono text-xs text-muted-foreground">data-variant</span>
					{#each data.doc.variants as v (v)}
						<Badge variant="outline" size="sm" class="font-mono">{v}</Badge>
					{/each}
				</div>
			{/if}
			{#if data.doc.sizes?.length}
				<div class="flex flex-wrap items-center gap-1.5">
					<span class="mr-1 font-mono text-xs text-muted-foreground">data-size</span>
					{#each data.doc.sizes as s (s)}
						<Badge variant="outline" size="sm" class="font-mono">{s}</Badge>
					{/each}
				</div>
			{/if}
			<p class="border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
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

	<aside aria-label="On this page" class="hidden xl:sticky xl:top-24 xl:block xl:self-start">
		<p class="pb-2.5 text-xs font-medium text-muted-foreground">On This Page</p>
		<nav class="flex flex-col gap-2 text-[13px] text-muted-foreground">
			<a href="#preview" class="transition-colors hover:text-foreground">Preview</a>
			<a href="#installation" class="transition-colors hover:text-foreground">Installation</a>
			<a href="#usage" class="transition-colors hover:text-foreground">Usage</a>
			<a href="#modifiers" class="transition-colors hover:text-foreground">Modifiers & AI Notes</a>
		</nav>
	</aside>
</div>
