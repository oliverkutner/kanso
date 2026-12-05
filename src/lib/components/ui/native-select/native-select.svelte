<script lang="ts" module>
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { SizeOf } from '../contract.js';

	export type NativeSelectSize = SizeOf<'native-select'>;

	export interface NativeSelectProps extends Omit<
		WithElementRef<HTMLSelectAttributes, HTMLSelectElement>,
		'data-size' | 'value'
	> {
		'data-size'?: NativeSelectSize;
		/** An array when `multiple` is set. */
		value?: string | string[] | null;
	}
</script>

<script lang="ts">
	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		children,
		...rest
	}: NativeSelectProps = $props();
</script>

<!-- The wrapper draws the chevron, since a <select> cannot hold pseudo-elements. -->
<span data-slot="native-select-wrapper" class={className}>
	<select bind:this={ref} bind:value data-slot="native-select" {...rest}>
		{@render children?.()}
	</select>
</span>
