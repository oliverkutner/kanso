<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	interface Props extends WithElementRef<HTMLButtonAttributes, HTMLButtonElement> {
		/** Name the action, e.g. "Add project": it usually shows only an icon. */
		'aria-label': string;
	}

	let { ref = $bindable(null), type = 'button', children, ...rest }: Props = $props();
</script>

<button {...rest} bind:this={ref} data-slot="sidebar-group-action" {type}>
	{@render children?.()}
</button>
