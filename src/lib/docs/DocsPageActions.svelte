<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

	export type DocsNavTarget =
		| {
				label: string;
				route:
					| '/docs'
					| '/docs/components'
					| '/blocks'
					| '/docs/installation'
					| '/docs/theming'
					| '/docs/agents';
		  }
		| { label: string; slug: string };

	interface Props {
		markdown: string;
		copyMessage?: string;
		usageCode?: string;
		prev?: DocsNavTarget;
		next?: DocsNavTarget;
	}

	let {
		markdown,
		copyMessage = 'Page copied as Markdown',
		usageCode,
		prev,
		next
	}: Props = $props();

	async function copyPage() {
		await navigator.clipboard.writeText(markdown);
		Toast.toast.success(copyMessage);
	}

	async function copyUsage() {
		if (!usageCode) return;
		await navigator.clipboard.writeText(usageCode);
		Toast.toast.success('Usage example copied');
	}
</script>

<div class="flex shrink-0 items-center gap-1.5">
	<div class="inline-flex items-center overflow-hidden rounded-md bg-secondary">
		<Button
			data-variant="secondary"
			data-size="sm"
			onclick={copyPage}
			class="h-8 gap-1.5 rounded-none border-0 px-2.5 text-xs font-medium"
		>
			<CopyIcon class="h-3.5 w-3.5" aria-hidden="true" />
			<span>Copy page</span>
		</Button>
		<span class="h-4 w-px bg-border" aria-hidden="true"></span>
		<DropdownMenu.Root>
			<DropdownMenu.Trigger
				aria-label="More page actions"
				class="h-8 w-7 rounded-none border-0 bg-secondary px-0 text-muted-foreground hover:bg-accent hover:text-foreground"
			>
				<ChevronDownIcon class="h-3.5 w-3.5" aria-hidden="true" />
			</DropdownMenu.Trigger>
			<DropdownMenu.Content align="end" class="min-w-44">
				<DropdownMenu.Item onSelect={copyPage}>Copy as Markdown</DropdownMenu.Item>
				{#if usageCode}
					<DropdownMenu.Item onSelect={copyUsage}>Copy usage example</DropdownMenu.Item>
				{/if}
				<DropdownMenu.Item>
					{#snippet render({ props })}
						<a {...props} href={resolve('/skill.md')}>Open SKILL.md</a>
					{/snippet}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					{#snippet render({ props })}
						<a {...props} href={resolve('/llms.txt')}>Open llms.txt</a>
					{/snippet}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					{#snippet render({ props })}
						<a {...props} href={resolve('/registry.json')}>Open registry.json</a>
					{/snippet}
				</DropdownMenu.Item>
				<DropdownMenu.Separator />
				<DropdownMenu.Item>
					{#snippet render({ props })}
						<a
							{...props}
							href="https://github.com/oliverkutner/kanso/issues/new"
							target="_blank"
							rel="external noreferrer"
						>
							Report an issue
						</a>
					{/snippet}
				</DropdownMenu.Item>
			</DropdownMenu.Content>
		</DropdownMenu.Root>
	</div>

	{#if prev}
		<Button data-variant="secondary" data-size="icon-sm" class="border-0">
			{#snippet render({ props })}
				{#if 'slug' in prev}
					<a
						{...props}
						href={resolve('/docs/components/[slug]', { slug: prev.slug })}
						aria-label="Previous: {prev.label}"
					>
						<ArrowLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</a>
				{:else}
					<a {...props} href={resolve(prev.route)} aria-label="Previous: {prev.label}">
						<ArrowLeftIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</a>
				{/if}
			{/snippet}
		</Button>
	{/if}

	{#if next}
		<Button data-variant="secondary" data-size="icon-sm" class="border-0">
			{#snippet render({ props })}
				{#if 'slug' in next}
					<a
						{...props}
						href={resolve('/docs/components/[slug]', { slug: next.slug })}
						aria-label="Next: {next.label}"
					>
						<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</a>
				{:else}
					<a {...props} href={resolve(next.route)} aria-label="Next: {next.label}">
						<ArrowRightIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</a>
				{/if}
			{/snippet}
		</Button>
	{/if}
</div>
