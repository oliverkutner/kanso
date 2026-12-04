<script lang="ts">
	import { usePreference } from '@ui-sdk/svelte/preferences';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import { RADIUS_MODES, radiusPreference } from '#lib/preferences.js';

	interface Props {
		/* sm matches the 28px sidebar controls, md the 36px touch controls. */
		size?: 'sm' | 'md';
		bordered?: boolean;
		side?: 'top' | 'right' | 'bottom' | 'left';
	}

	let { size = 'sm', bordered = false, side = 'top' }: Props = $props();

	const radius = usePreference(radiusPreference);
	const index = $derived(
		Math.max(
			0,
			RADIUS_MODES.findIndex((mode) => mode.value === radius.current.value)
		)
	);

	function cycle(event: MouseEvent) {
		const next = RADIUS_MODES[(index + 1) % RADIUS_MODES.length];
		radiusPreference.set(next.value, { reason: 'press', event });
	}
</script>

<!-- The swatch is one corner drawn at the live --radius, 1:1, so it shows the setting instead of naming it. -->
<Tooltip.Root type="label">
	<Tooltip.Trigger
		onclick={cycle}
		class={[
			'gap-0 bg-transparent px-0 text-muted-foreground transition-colors hover:text-foreground',
			size === 'sm' ? 'h-7 w-7' : 'h-9 w-9',
			bordered ? 'rounded-sm border-sidebar-border hover:bg-secondary' : 'border-transparent'
		]}
	>
		<span
			aria-hidden="true"
			class={[
				'translate-x-[2px] translate-y-[2px] border-t-[1.5px] border-l-[1.5px] border-current',
				size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'
			]}
			style:border-top-left-radius="var(--radius)"
		></span>
	</Tooltip.Trigger>
	<Tooltip.Content {side}>Corner radius: {RADIUS_MODES[index].label}</Tooltip.Content>
</Tooltip.Root>
