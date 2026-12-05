<script lang="ts">
	import * as DatePicker from '#lib/components/ui/date-picker/index.js';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
</script>

<DatePicker.Root defaultValue="2026-10-16">
	<DatePicker.Input aria-label="Due date" />
	<DatePicker.Trigger aria-label="Open calendar">
		<CalendarIcon aria-hidden="true" />
	</DatePicker.Trigger>
	<DatePicker.Content />
</DatePicker.Root>
