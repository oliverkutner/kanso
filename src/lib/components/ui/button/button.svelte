<script lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { ButtonProps } from './index.js';

	let {
		ref = $bindable(null),
		href,
		type = 'button',
		disabled = false,
		pending = false,
		children,
		...rest
	}: ButtonProps = $props();

	const isDisabled = $derived(Boolean(disabled || pending));
</script>

{#if href}
	<!-- Callers pass already-resolved hrefs (e.g. resolve('/docs')). -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a
		bind:this={ref}
		data-slot="button"
		data-disabled={disabled ? '' : undefined}
		data-pending={pending ? '' : undefined}
		aria-disabled={isDisabled ? 'true' : undefined}
		aria-busy={pending ? 'true' : undefined}
		href={isDisabled ? undefined : href}
		role={isDisabled ? 'link' : undefined}
		tabindex={isDisabled ? -1 : undefined}
		{...rest as unknown as HTMLAnchorAttributes}
	>
		{@render children?.()}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		{type}
		disabled={isDisabled}
		data-disabled={disabled ? '' : undefined}
		data-pending={pending ? '' : undefined}
		aria-busy={pending ? 'true' : undefined}
		{...rest as HTMLButtonAttributes}
	>
		{@render children?.()}
	</button>
{/if}
