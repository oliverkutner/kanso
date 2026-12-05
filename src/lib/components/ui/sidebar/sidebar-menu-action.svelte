<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	interface Props extends WithElementRef<HTMLButtonAttributes, HTMLButtonElement> {
		/** Name the action, e.g. "Add project": it usually shows only an icon. */
		'aria-label': string;
		/** Hide until the item is hovered or focused, or the action's menu is open. */
		showOnHover?: boolean;
	}

	let {
		ref = $bindable(null),
		type = 'button',
		showOnHover = false,
		children,
		...rest
	}: Props = $props();
</script>

<button
	{...rest}
	bind:this={ref}
	data-slot="sidebar-menu-action"
	{type}
	data-show-on-hover={showOnHover ? '' : undefined}
>
	{@render children?.()}
</button>
