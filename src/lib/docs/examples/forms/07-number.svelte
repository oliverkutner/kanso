<script module lang="ts">
	export const meta = {
		title: 'Number input',
		description:
			'numberControlProps sends undefined when the input is empty, so v.number reports it.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, numberControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as NumberInput from '#lib/components/ui/number-input/index.js';

	const SeatsSchema = v.object({
		seats: v.pipe(
			v.number('Enter a number of seats.'),
			v.integer('Use a whole number.'),
			v.minValue(1, 'You need at least 1 seat.'),
			v.maxValue(50, 'Contact sales for more than 50 seats.')
		)
	});

	const form = createForm({ schema: SeatsSchema });
	let seats = $state<number | null>(null);
</script>

<Form
	of={form}
	class="flex w-full max-w-xs flex-col gap-5"
	onsubmit={(output) => (seats = output.seats)}
>
	<FormField of={form} path={['seats']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Seats</Field.Label>
				<NumberInput.Root {...numberControlProps(field)}>
					<NumberInput.Group>
						<NumberInput.Decrement aria-label="Remove a seat">−</NumberInput.Decrement>
						<NumberInput.Control />
						<NumberInput.Increment aria-label="Add a seat">+</NumberInput.Increment>
					</NumberInput.Group>
				</NumberInput.Root>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Update plan</ActionButton>
	{#if seats !== null}<output class="text-sm text-muted-foreground">{seats} seats.</output>{/if}
</Form>
