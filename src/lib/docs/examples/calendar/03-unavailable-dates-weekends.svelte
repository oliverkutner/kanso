<script module lang="ts">
	export const meta = {
		title: 'Unavailable Dates & Weekends',
		description: 'Block weekends and booked ranges while keeping dates keyboard-discoverable.'
	};
</script>

<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Calendar.Root
	defaultValue="2026-10-14"
	unavailable={[{ weekday: [0, 6] }, { from: '2026-10-20', to: '2026-10-22' }]}
>
	<Calendar.Previous aria-label="Previous month">
		<ChevronLeftIcon aria-hidden="true" />
	</Calendar.Previous>
	<Calendar.Heading />
	<Calendar.Next aria-label="Next month">
		<ChevronRightIcon aria-hidden="true" />
	</Calendar.Next>
	<Calendar.Grid>
		<Calendar.Weekdays>
			{#snippet children(index)}
				<Calendar.Weekday {index} />
			{/snippet}
		</Calendar.Weekdays>
		<Calendar.Weeks>
			{#snippet children(cell)}
				<Calendar.Day value={cell.date} />
			{/snippet}
		</Calendar.Weeks>
	</Calendar.Grid>
</Calendar.Root>
