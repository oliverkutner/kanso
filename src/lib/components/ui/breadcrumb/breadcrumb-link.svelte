<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		href,
		children,
		...rest
	}: WithElementRef<HTMLAnchorAttributes, HTMLAnchorElement> = $props();
</script>

<!-- Callers pass already-resolved hrefs (e.g. resolve('/docs')). -->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a bind:this={ref} data-slot="breadcrumb-link" {href} {...rest}>
	{@render children?.()}
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
