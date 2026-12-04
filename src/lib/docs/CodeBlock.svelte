<script lang="ts">
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';

	interface Props {
		code: string;
		collapsible?: boolean;
		expanded?: boolean;
		bordered?: boolean;
	}

	let { code, collapsible = false, expanded = $bindable(false), bordered = true }: Props = $props();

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
</script>

<div
	class={['relative bg-muted/45 font-mono text-xs leading-6', bordered && 'border border-border']}
>
	{#if !collapsible || expanded}
		<Button
			data-variant="ghost"
			data-size="icon-sm"
			aria-label="Copy code"
			onclick={copy}
			class="absolute top-2.5 right-2.5 z-10 h-7 w-7 text-muted-foreground hover:bg-background hover:text-foreground"
		>
			{#if copied}
				<CheckIcon class="h-3.5 w-3.5" aria-hidden="true" />
			{:else}
				<CopyIcon class="h-3.5 w-3.5" aria-hidden="true" />
			{/if}
		</Button>
	{/if}

	<div
		class={[
			'overflow-x-auto px-4 py-3.5 pr-12',
			collapsible &&
				!expanded &&
				'overflow-hidden [mask-image:linear-gradient(to_bottom,black_25%,transparent_100%)]'
		]}
	>
		<pre class="m-0"><code class="grid grid-cols-[auto_1fr] gap-x-5"
				>{#each visibleLines as line, idx (idx)}<span
						class="text-right text-muted-foreground/60 select-none">{idx + 1}</span
					><span class="text-foreground">{line || ' '}</span>{/each}</code
			></pre>
	</div>

	{#if collapsible && !expanded}
		<div class="absolute inset-0 flex items-center justify-center">
			<Button
				data-variant="outline"
				data-size="sm"
				onclick={() => (expanded = true)}
				class="bg-background text-xs shadow-xs"
			>
				View Code
			</Button>
		</div>
	{:else if collapsible && expanded}
		<div class="flex justify-center border-t border-border/60 py-2">
			<Button data-variant="ghost" data-size="xs" onclick={() => (expanded = false)}>
				Hide Code
			</Button>
		</div>
	{/if}
</div>
