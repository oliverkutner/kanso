<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from './utils.js';

	interface Props {
		open?: boolean;
		triggerLabel: string;
		title: string;
		description: string;
		children?: Snippet;
	}

	let { open = $bindable(false), triggerLabel, title, description, children }: Props = $props();
</script>

<DialogPrimitive.Root bind:open>
	<DialogPrimitive.Trigger
		class={cn(
			'inline-flex h-8 items-center justify-center rounded-md border bg-background px-3 text-sm font-medium shadow-xs hover:bg-accent'
		)}
	>
		{triggerLabel}
	</DialogPrimitive.Trigger>
	<DialogPrimitive.Portal>
		<DialogPrimitive.Overlay
			class={cn(
				'fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out'
			)}
		/>
		<DialogPrimitive.Content
			class={cn(
				'fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg'
			)}
		>
			<div class="flex flex-col gap-1.5">
				<DialogPrimitive.Title class={cn('text-lg leading-none font-semibold')}>
					{title}
				</DialogPrimitive.Title>
				<DialogPrimitive.Description class={cn('text-sm text-muted-foreground')}>
					{description}
				</DialogPrimitive.Description>
			</div>
			{@render children?.()}
			<div class="flex justify-end">
				<DialogPrimitive.Close
					class={cn(
						'inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground'
					)}
				>
					Done
				</DialogPrimitive.Close>
			</div>
		</DialogPrimitive.Content>
	</DialogPrimitive.Portal>
</DialogPrimitive.Root>
