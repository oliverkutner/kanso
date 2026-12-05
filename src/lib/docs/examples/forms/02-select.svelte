<script module lang="ts">
	export const meta = {
		title: 'Select',
		description: 'selectControlProps maps the empty choice to the schema’s own message.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, selectControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const regions = [
		{ value: 'eu-west', label: 'Europe (Dublin)' },
		{ value: 'us-east', label: 'US East (Virginia)' },
		{ value: 'ap-south', label: 'Asia Pacific (Mumbai)' }
	];

	const RegionSchema = v.object({
		region: v.picklist(['eu-west', 'us-east', 'ap-south'], 'Choose a region.')
	});

	const form = createForm({ schema: RegionSchema });
	let chosen = $state('');
</script>

<Form
	of={form}
	class="flex w-full max-w-xs flex-col gap-5"
	onsubmit={(output) => (chosen = output.region)}
>
	<FormField of={form} path={['region']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Region</Field.Label>
				<Select.Root items={regions} {...selectControlProps(field)}>
					<Select.Trigger>
						<Select.Value placeholder="Select a region" />
					</Select.Trigger>
					<Select.Content>
						{#each regions as item (item.value)}
							<Select.Item value={item.value}>
								{item.label}
								<Select.ItemIndicator />
							</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Deploy</ActionButton>
	{#if chosen}<output class="text-sm text-muted-foreground">Deploying to {chosen}.</output>{/if}
</Form>
