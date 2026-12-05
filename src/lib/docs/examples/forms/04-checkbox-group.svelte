<script module lang="ts">
	export const meta = {
		title: 'Checkbox group',
		description: 'checkboxGroupControlProps binds an array of strings to a CheckboxGroup.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { checkboxGroupControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';

	const channels = [
		{ value: 'email', label: 'Email' },
		{ value: 'sms', label: 'SMS' },
		{ value: 'push', label: 'Push notifications' }
	];

	const AlertSchema = v.object({
		channels: v.pipe(v.array(v.string()), v.minLength(1, 'Pick at least one channel.'))
	});

	const form = createForm({ schema: AlertSchema, initialInput: { channels: ['email'] } });
	let result = $state('');

	function save(output: v.InferOutput<typeof AlertSchema>) {
		result = output.channels.join(', ');
	}
</script>

<Form of={form} class="flex w-full max-w-sm flex-col gap-5" onsubmit={save}>
	<FormField of={form} path={['channels']}>
		{#snippet children(field)}
			<Field.Set>
				<Field.Legend>Alert me by</Field.Legend>
				<Checkbox.Group class="flex flex-col gap-2" {...checkboxGroupControlProps(field)}>
					{#each channels as channel (channel.value)}
						<label class="inline-flex items-center gap-2 text-sm">
							<Checkbox.Root value={channel.value}><Checkbox.Indicator /></Checkbox.Root>
							{channel.label}
						</label>
					{/each}
				</Checkbox.Group>
				{#if field.errors}
					<p role="alert" data-slot="field-error">{field.errors[0]}</p>
				{/if}
			</Field.Set>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Save alerts</ActionButton>
	{#if result}<output class="text-sm text-muted-foreground">Alerts on: {result}</output>{/if}
</Form>
