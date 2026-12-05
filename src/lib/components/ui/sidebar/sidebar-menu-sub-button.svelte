<script lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { SizeOf } from '../contract.js';

	interface Props extends Omit<
		WithElementRef<HTMLButtonAttributes, HTMLButtonElement | HTMLAnchorElement>,
		'data-size'
	> {
		'data-size'?: SizeOf<'sidebar-menu-sub-button'>;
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
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a
		{...rest as unknown as HTMLAnchorAttributes}
		bind:this={ref}
		data-slot="sidebar-menu-sub-button"
		data-active={isActive ? '' : undefined}
		aria-current={isActive ? 'page' : undefined}
		{href}
	>
		{@render children?.()}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		{...rest as HTMLButtonAttributes}
		bind:this={ref}
		data-slot="sidebar-menu-sub-button"
		data-active={isActive ? '' : undefined}
		{type}
	>
		{@render children?.()}
	</button>
{/if}
