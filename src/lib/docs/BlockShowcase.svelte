<script lang="ts">
	import type { Snippet } from 'svelte';
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import CheckIcon from '@lucide/svelte/icons/check';
	import MonitorIcon from '@lucide/svelte/icons/monitor';
	import SmartphoneIcon from '@lucide/svelte/icons/smartphone';
	import TabletIcon from '@lucide/svelte/icons/tablet';
	import TerminalIcon from '@lucide/svelte/icons/terminal';

	type Viewport = 'desktop' | 'tablet' | 'mobile';

	interface Props {
		id: string;
		command: string;
		code: string;
		padded?: boolean;
		children: Snippet;
	}

	let { id, command, code, padded = false, children }: Props = $props();

	let mode = $state<'preview' | 'code'>('preview');
	let viewport = $state<Viewport>('desktop');
	let copiedCmd = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const viewportClass = $derived(
		viewport === 'mobile'
			? 'mx-auto w-full max-w-[390px] border-x border-border'
			: viewport === 'tablet'
				? 'mx-auto w-full max-w-[768px] border-x border-border'
				: 'w-full'
	);

	async function copyCommand() {
		await navigator.clipboard.writeText(command);
		copiedCmd = true;
		Toast.toast.success('Copied CLI command');
		clearTimeout(timer);
		timer = setTimeout(() => {
			copiedCmd = false;
		}, 1500);
	}
</script>

<section {id} class="flex flex-col gap-3.5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-3">
			<div class="inline-flex items-center rounded-md border border-border bg-muted/40 p-0.5">
				<button
					type="button"
					aria-pressed={mode === 'preview'}
					onclick={() => (mode = 'preview')}
					class={[
						'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors',
						mode === 'preview'
							? 'bg-background text-foreground shadow-2xs'
							: 'text-muted-foreground hover:text-foreground'
					]}
				>
					Preview
				</button>
				<button
					type="button"
					aria-pressed={mode === 'code'}
					onclick={() => (mode = 'code')}
					class={[
						'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors',
						mode === 'code'
							? 'bg-background text-foreground shadow-2xs'
							: 'text-muted-foreground hover:text-foreground'
					]}
				>
					Code
				</button>
			</div>
		</div>

		<div class="flex max-w-full min-w-0 flex-wrap items-center gap-2">
			{#if mode === 'preview'}
				<div
					class="hidden items-center rounded-md border border-border bg-background p-0.5 md:inline-flex"
				>
					<button
						type="button"
						aria-label="Desktop viewport"
						aria-pressed={viewport === 'desktop'}
						onclick={() => (viewport = 'desktop')}
						class={[
							'inline-flex h-7 w-7 items-center justify-center rounded-sm transition-colors',
							viewport === 'desktop'
								? 'bg-secondary text-foreground'
								: 'text-muted-foreground hover:text-foreground'
						]}
					>
						<MonitorIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</button>
					<button
						type="button"
						aria-label="Tablet viewport"
						aria-pressed={viewport === 'tablet'}
						onclick={() => (viewport = 'tablet')}
						class={[
							'inline-flex h-7 w-7 items-center justify-center rounded-sm transition-colors',
							viewport === 'tablet'
								? 'bg-secondary text-foreground'
								: 'text-muted-foreground hover:text-foreground'
						]}
					>
						<TabletIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</button>
					<button
						type="button"
						aria-label="Mobile viewport"
						aria-pressed={viewport === 'mobile'}
						onclick={() => (viewport = 'mobile')}
						class={[
							'inline-flex h-7 w-7 items-center justify-center rounded-sm transition-colors',
							viewport === 'mobile'
								? 'bg-secondary text-foreground'
								: 'text-muted-foreground hover:text-foreground'
						]}
					>
						<SmartphoneIcon class="h-3.5 w-3.5" aria-hidden="true" />
					</button>
				</div>
			{/if}

			<button
				type="button"
				onclick={copyCommand}
				aria-label="Copy command: {command}"
				class="inline-flex h-8 max-w-full min-w-0 items-center gap-2 rounded-md border border-border bg-background px-3 font-mono text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
			>
				{#if copiedCmd}
					<CheckIcon class="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
				{:else}
					<TerminalIcon class="h-3.5 w-3.5" aria-hidden="true" />
				{/if}
				<span class="truncate">{command}</span>
			</button>
		</div>
	</div>

	<div class="overflow-hidden rounded-lg border border-border bg-muted/20">
		{#if mode === 'preview'}
			<div
				class={[
					viewportClass,
					'bg-background transition-[max-width] duration-200',
					padded && 'p-4 sm:p-8'
				]}
			>
				{@render children()}
			</div>
		{:else}
			<CodeBlock {code} bordered={false} />
		{/if}
	</div>
</section>
