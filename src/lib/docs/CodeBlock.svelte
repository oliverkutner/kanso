<script lang="ts">
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';

	interface Props {
		code: string;
		title?: string;
		collapsible?: boolean;
		expanded?: boolean;
		bordered?: boolean;
	}

	let {
		code,
		title,
		collapsible = false,
		expanded = $bindable(false),
		bordered = true
	}: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	const lines = $derived(code.split('\n'));
	const visibleLines = $derived(collapsible && !expanded ? lines.slice(0, 4) : lines);

	async function copy() {
		await navigator.clipboard.writeText(code);
		copied = true;
		Toast.toast.success('Copied to clipboard');
		clearTimeout(timer);
		timer = setTimeout(() => {
			copied = false;
		}, 1500);
	}

	const inHeader = $derived(Boolean(title && bordered));
</script>

{#snippet copyButton(position: string)}
	<Button
		data-variant="ghost"
		data-size="icon-sm"
		aria-label="Copy code"
		onclick={copy}
		class={['h-7 w-7 text-muted-foreground hover:bg-background hover:text-foreground', position]}
	>
		{#if copied}
			<CheckIcon class="h-3.5 w-3.5" aria-hidden="true" />
		{:else}
			<CopyIcon class="h-3.5 w-3.5" aria-hidden="true" />
		{/if}
	</Button>
{/snippet}

<div
	class={[
		'relative bg-muted/35 font-mono text-[13px] leading-6',
		bordered && 'overflow-hidden rounded-md border border-border'
	]}
>
	{#if title && bordered}
		<div class="flex items-center justify-between border-b border-border/80 bg-muted/50 px-4 py-2">
			<span class="font-mono text-xs text-muted-foreground">{title}</span>
			{@render copyButton('-my-1 -mr-2')}
		</div>
	{/if}

	<div class="relative">
		{#if !inHeader && (!collapsible || expanded)}
			{@render copyButton('absolute top-2.5 right-2.5 z-10 bg-muted')}
		{/if}

		<div
			class={[
				['overflow-x-auto px-5 py-4', !inHeader && 'pr-14'],
				collapsible && !expanded && 'h-[112px] overflow-hidden'
			]}
		>
			<pre class="m-0"><code class="grid grid-cols-[auto_1fr] gap-x-5"
					>{#each visibleLines as line, idx (idx)}<span
							class="text-right text-muted-foreground/50 select-none">{idx + 1}</span
						><span class="text-foreground">{line || ' '}</span>{/each}</code
				></pre>
		</div>

		{#if collapsible && !expanded}
			<div
				class="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-background/10 via-background/70 to-background/95"
			>
				<Button
					data-variant="outline"
					data-size="sm"
					onclick={() => (expanded = true)}
					class="h-8 bg-background px-3 text-xs font-medium shadow-xs"
				>
					View code
				</Button>
			</div>
		{:else if collapsible && expanded}
			<div class="flex justify-center border-t border-border/60 py-2">
				<Button
					data-variant="ghost"
					data-size="sm"
					onclick={() => (expanded = false)}
					class="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground"
				>
					Hide code
				</Button>
			</div>
		{/if}
	</div>
</div>
