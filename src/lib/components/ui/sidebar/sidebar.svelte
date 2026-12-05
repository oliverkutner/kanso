<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { WithElementRef } from '#lib/utils.js';
	import type { VariantOf } from '../contract.js';
	import * as Drawer from '../drawer/index.js';
	import { useSidebar } from './context.svelte.js';

	export type SidebarSide = 'left' | 'right';
	/** offcanvas slides away, icon shrinks to an icon rail, none never collapses. */
	export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none';

	interface Props extends Omit<
		WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>,
		'data-variant'
	> {
		side?: SidebarSide;
		collapsible?: SidebarCollapsible;
		'data-variant'?: VariantOf<'sidebar'>;
		/** Names the mobile drawer for screen readers. */
		label?: string;
	}

	let {
		ref = $bindable(null),
		side = 'left',
		collapsible = 'offcanvas',
		label = 'Sidebar',
		class: className,
		children,
		...rest
	}: Props = $props();

	const sidebar = useSidebar();
	$effect.pre(() => {
		sidebar.side = side;
		sidebar.collapsible = collapsible;
	});
	const collapsed = $derived(collapsible !== 'none' && !sidebar.open);
</script>

{#if collapsible !== 'none' && sidebar.isMobile}
	<Drawer.Root bind:open={sidebar.openMobile} {side}>
		<Drawer.Backdrop />
		<Drawer.Content data-sidebar="mobile" class={className}>
			<Drawer.Title class="sr-only">{label}</Drawer.Title>
			<div data-slot="sidebar-inner">
				{@render children?.()}
			</div>
		</Drawer.Content>
	</Drawer.Root>
{:else}
	<aside
		bind:this={ref}
		id={sidebar.id}
		aria-label={label}
		data-slot="sidebar"
		data-state={collapsed ? 'collapsed' : 'expanded'}
		data-collapsible={collapsible}
		data-side={side}
		inert={collapsed && collapsible === 'offcanvas'}
		class={className}
		{...rest}
	>
		<div data-slot="sidebar-inner">
			{@render children?.()}
		</div>
	</aside>
{/if}
