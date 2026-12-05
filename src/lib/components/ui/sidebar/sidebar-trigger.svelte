<script lang="ts">
	import PanelLeftIcon from '@lucide/svelte/icons/panel-left';
	import { Button, type ButtonProps } from '../button/index.js';
	import { useSidebar } from './context.svelte.js';

	/* A Button with the shared recipe: ghost icon by default, any Button variant or size works. */
	let {
		ref = $bindable(null),
		'data-variant': variant = 'ghost',
		'data-size': size = 'icon',
		'aria-label': ariaLabel = 'Toggle sidebar',
		onclick,
		children,
		...rest
	}: Omit<ButtonProps, 'href'> = $props();

	const sidebar = useSidebar();
</script>

<Button
	bind:ref
	data-variant={variant}
	data-size={size}
	data-sidebar="trigger"
	aria-label={ariaLabel}
	aria-controls={sidebar.isMobile ? undefined : sidebar.id}
	aria-expanded={sidebar.isMobile ? sidebar.openMobile : sidebar.open}
	onclick={(event) => {
		onclick?.(event);
		if (!event.defaultPrevented) sidebar.toggle();
	}}
	{...rest}
>
	{#if children}
		{@render children()}
	{:else}
		<PanelLeftIcon aria-hidden="true" />
	{/if}
</Button>
