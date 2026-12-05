<script lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { SizeOf, VariantOf } from '../contract.js';

	interface Props extends Omit<
		WithElementRef<HTMLButtonAttributes, HTMLButtonElement | HTMLAnchorElement>,
		'data-variant' | 'data-size'
	> {
		'data-variant'?: VariantOf<'sidebar-menu-button'>;
		'data-size'?: SizeOf<'sidebar-menu-button'>;
		/** Marks the current page: styled, and aria-current="page" on links. */
		isActive?: boolean;
		/** Renders an <a> instead of a <button>. */
		href?: string;
		target?: HTMLAnchorAttributes['target'];
		rel?: HTMLAnchorAttributes['rel'];
	}

	let {
		ref = $bindable(null),
		isActive = false,
		href,
		type = 'button',
		children,
		...rest
	}: Props = $props();
</script>

{#if href}
	<!-- Callers pass already-resolved hrefs (e.g. resolve('/docs')). -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a
		bind:this={ref}
		data-slot="sidebar-menu-button"
		data-active={isActive ? '' : undefined}
		aria-current={isActive ? 'page' : undefined}
		{href}
		{...rest as unknown as HTMLAnchorAttributes}
	>
		{@render children?.()}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		bind:this={ref}
		data-slot="sidebar-menu-button"
		data-active={isActive ? '' : undefined}
		{type}
		{...rest as HTMLButtonAttributes}
	>
		{@render children?.()}
	</button>
{/if}
