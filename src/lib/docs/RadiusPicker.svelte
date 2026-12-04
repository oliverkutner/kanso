<script lang="ts">
	import { usePreference } from '@ui-sdk/svelte/preferences';
	import { Button } from '#lib/components/ui/button/index.js';
	import { RADIUS_MODES, radiusPreference } from '#lib/preferences.js';

	/* Every option visible at once, for pages that teach the setting. The sidebar uses RadiusToggle. */
	let { class: className }: { class?: string } = $props();

	const radius = usePreference(radiusPreference);
</script>

<div role="group" aria-label="Corner radius" class={['flex gap-2', className]}>
	{#each RADIUS_MODES as mode (mode.value)}
		<Button
			data-variant={radius.current.value === mode.value ? 'default' : 'outline'}
			data-size="sm"
			aria-pressed={radius.current.value === mode.value}
			onclick={(event) => radiusPreference.set(mode.value, { reason: 'press', event })}
			class="flex-1 font-mono"
		>
			{mode.label}
		</Button>
	{/each}
</div>
