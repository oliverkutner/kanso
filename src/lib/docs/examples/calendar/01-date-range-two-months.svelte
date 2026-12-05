<script module lang="ts">
	export const meta = {
		title: 'Date Range (Two Months)',
		description:
			'mode="range" with months={2} for booking check-in / check-out or reporting windows.'
	};
</script>

<script lang="ts">
	import * as Calendar from '#lib/components/ui/calendar/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	let rangeDates = $state<[string, string] | null>(['2026-10-12', '2026-10-18']);
</script>

<div class="flex flex-col items-center gap-3">
	<Calendar.Root
		mode="range"
		months={2}
		monthFormat="short"
		value={rangeDates}
		onValueChange={(v) => (rangeDates = v as [string, string] | null)}
	>
		<Calendar.Previous aria-label="Previous month">
			<ChevronLeftIcon aria-hidden="true" />
		</Calendar.Previous>
		<Calendar.Heading />
		<Calendar.Next aria-label="Next month">
			<ChevronRightIcon aria-hidden="true" />
		</Calendar.Next>
		<div class="flex flex-wrap justify-center gap-6">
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
	</Calendar.Root>
	<p class="font-mono text-xs text-muted-foreground">
		{rangeDates ? `${rangeDates[0]} → ${rangeDates[1]}` : 'Select start and end dates'}
	</p>
</div>
