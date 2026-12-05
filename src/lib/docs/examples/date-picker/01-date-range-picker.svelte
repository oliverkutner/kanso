<script module lang="ts">
	export const meta = {
		title: 'Date Range Picker',
		description: 'Check-in and check-out inputs paired with a dual-month top-layer calendar.'
	};
</script>

<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import * as DatePicker from '#lib/components/ui/date-picker/index.js';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	let rangeAnchor = $state<HTMLElement | undefined>(undefined);
</script>

<DatePicker.Root
	mode="range"
	months={2}
	monthFormat="short"
	defaultValue={['2026-10-12', '2026-10-16']}
>
	<div class="flex flex-wrap items-center gap-2" bind:this={rangeAnchor}>
		<DatePicker.Input aria-label="Check in" placeholder="Check in" class="w-36" />
		<span class="text-sm text-muted-foreground">–</span>
		<DatePicker.Input end aria-label="Check out" placeholder="Check out" class="w-36" />
		<DatePicker.Trigger aria-label="Open range calendar">
			<CalendarIcon aria-hidden="true" />
		</DatePicker.Trigger>
	</div>
	<DatePicker.Content anchor={rangeAnchor} align="center">
		<Calendar.Previous aria-label="Previous month">
			<ChevronLeftIcon aria-hidden="true" />
		</Calendar.Previous>
		<Calendar.Heading />
		<Calendar.Next aria-label="Next month">
			<ChevronRightIcon aria-hidden="true" />
		</Calendar.Next>
		<div class="flex flex-wrap gap-6">
			<Calendar.Grid offset={0}>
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
			<Calendar.Grid offset={1}>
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
		</div>
	</DatePicker.Content>
</DatePicker.Root>
