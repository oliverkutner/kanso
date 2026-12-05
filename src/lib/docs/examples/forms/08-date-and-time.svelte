<script module lang="ts">
	export const meta = {
		title: 'Date and time',
		description: 'dateControlProps binds ISO strings to DateInput and TimeInput.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { dateControlProps, fieldProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as DateInput from '#lib/components/ui/date-input/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as TimeInput from '#lib/components/ui/time-input/index.js';

	const MeetingSchema = v.object({
		date: v.pipe(v.string(), v.nonEmpty('Pick a date.'), v.isoDate('Enter a full date.')),
		time: v.pipe(v.string(), v.nonEmpty('Pick a start time.'))
	});

	const form = createForm({ schema: MeetingSchema, initialInput: { date: '', time: '' } });
	let booked = $state('');

	function book(output: v.InferOutput<typeof MeetingSchema>) {
		booked = `${output.date} at ${output.time}`;
	}
</script>

<Form of={form} class="flex w-full max-w-sm flex-col gap-5" onsubmit={book}>
	<div class="flex flex-wrap gap-4">
		<FormField of={form} path={['date']}>
			{#snippet children(field)}
				<Field.Root {...fieldProps(field)} class="w-fit">
					<Field.Label>Date</Field.Label>
					<DateInput.Root {...dateControlProps(field)} />
					{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
				</Field.Root>
			{/snippet}
		</FormField>

		<FormField of={form} path={['time']}>
			{#snippet children(field)}
				<Field.Root {...fieldProps(field)} class="w-fit">
					<Field.Label>Start time</Field.Label>
					<TimeInput.Root {...dateControlProps(field)} />
					{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
				</Field.Root>
			{/snippet}
		</FormField>
	</div>

	<ActionButton type="submit">Book meeting</ActionButton>
	{#if booked}<output class="text-sm text-muted-foreground">Booked for {booked}.</output>{/if}
</Form>
