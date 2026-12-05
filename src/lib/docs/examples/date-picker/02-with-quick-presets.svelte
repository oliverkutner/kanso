<script module lang="ts">
	export const meta = {
		title: 'With Quick Presets',
		description: 'One-click relative date windows inside the calendar popover.'
	};
</script>

<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import * as DatePicker from '#lib/components/ui/date-picker/index.js';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<DatePicker.Root mode="range" today="2026-10-16" defaultValue={['2026-10-10', '2026-10-16']}>
	<div class="flex flex-wrap items-center gap-2">
		<DatePicker.Input aria-label="From date" placeholder="Start" class="w-32" />
		<span class="text-sm text-muted-foreground">–</span>
		<DatePicker.Input end aria-label="To date" placeholder="End" class="w-32" />
		<DatePicker.Trigger aria-label="Choose date range">
			<CalendarIcon aria-hidden="true" />
		</DatePicker.Trigger>
	</div>
	<DatePicker.Content>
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
		<div class="flex flex-wrap gap-1.5 border-t border-border pt-2.5">
			<DatePicker.Preset value={['2026-10-10', '2026-10-16']}>Last 7 days</DatePicker.Preset>
			<DatePicker.Preset value={['2026-09-17', '2026-10-16']}>Last 30 days</DatePicker.Preset>
			<DatePicker.Preset value={['2026-10-01', '2026-10-31']}>This month</DatePicker.Preset>
		</div>
	</DatePicker.Content>
</DatePicker.Root>
