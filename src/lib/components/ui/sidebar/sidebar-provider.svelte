<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import { SidebarState, setSidebar } from './context.svelte.js';

	interface Props extends WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
		/** Whether the desktop sidebar is expanded. Bindable. */
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		/** Key that toggles the sidebar with Cmd/Ctrl. `false` turns the shortcut off. */
		keyboardShortcut?: string | false;
	}

	let {
		ref = $bindable(null),
		open = $bindable(true),
		onOpenChange,
		keyboardShortcut = 'b',
		children,
		...rest
	}: Props = $props();

	const id = $props.id();
	const sidebar = setSidebar(
		new SidebarState(
			id,
			() => open,
			(value) => {
				open = value;
				onOpenChange?.(value);
			}
		)
	);

	function onkeydown(event: KeyboardEvent) {
		if (!keyboardShortcut || event.defaultPrevented) return;
		if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
		if (event.key.toLowerCase() !== keyboardShortcut.toLowerCase()) return;
		/* Leave Cmd/Ctrl+B to text fields, where it means bold. */
		const target = event.target as HTMLElement | null;
		if (
			target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')
		)
			return;
		event.preventDefault();
		sidebar.toggle();
	}
</script>

<svelte:window {onkeydown} />

<div bind:this={ref} data-slot="sidebar-provider" data-state={sidebar.state} {...rest}>
	{@render children?.()}
</div>
