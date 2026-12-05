<script lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { SizeOf, VariantOf } from '../contract.js';
	import * as Tooltip from '../tooltip/index.js';
	import { getSidebar } from './context.svelte.js';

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
		/** Shown beside the button while the sidebar is a collapsed icon rail. */
		tooltip?: string;
	}

	let {
		ref = $bindable(null),
		isActive = false,
		href,
		type = 'button',
		tooltip,
		children,
		...rest
	}: Props = $props();

	const sidebar = getSidebar();
</script>

{#snippet element(props: Record<string, unknown>)}
	{#if href}
		<!-- Callers pass already-resolved hrefs (e.g. resolve('/docs')). -->
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<a
			{...props as HTMLAnchorAttributes}
			bind:this={ref}
			data-slot="sidebar-menu-button"
			data-active={isActive ? '' : undefined}
			aria-current={isActive ? 'page' : undefined}
			{href}
		>
			{@render children?.()}
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{:else}
		<button
			{...props as HTMLButtonAttributes}
			bind:this={ref}
			data-slot="sidebar-menu-button"
			data-active={isActive ? '' : undefined}
			{type}
		>
			{@render children?.()}
		</button>
	{/if}
{/snippet}

{#if tooltip && sidebar}
	<Tooltip.Root disabled={!sidebar.isIconRail}>
		<Tooltip.Trigger {...rest as Record<string, unknown>}>
			{#snippet render({ props })}
				{@render element(props)}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side={sidebar.side === 'left' ? 'right' : 'left'}>{tooltip}</Tooltip.Content>
	</Tooltip.Root>
{:else}
	{@render element(rest)}
{/if}
