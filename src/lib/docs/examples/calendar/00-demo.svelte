<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Calendar.Root defaultValue="2026-10-16">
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
