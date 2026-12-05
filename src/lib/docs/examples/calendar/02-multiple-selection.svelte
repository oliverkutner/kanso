<script module lang="ts">
	export const meta = {
		title: 'Multiple Selection',
		description:
			'mode="multiple" toggles individual dates independently for blackout or recurring schedules.'
	};
</script>

<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	let multiDates = $state<string[]>(['2026-10-07', '2026-10-16', '2026-10-26']);
</script>

<div class="flex flex-col items-center gap-3">
	<Calendar.Root
		mode="multiple"
		value={multiDates}
		onValueChange={(v) => (multiDates = v as string[])}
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
	<p class="font-mono text-xs text-muted-foreground">
		Selected: {multiDates.length} day{multiDates.length === 1 ? '' : 's'}
	</p>
</div>
