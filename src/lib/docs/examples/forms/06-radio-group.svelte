<script module lang="ts">
	export const meta = {
		title: 'Radio group',
		description: 'radioGroupControlProps binds one string; the field label names the group.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, radioGroupControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

	const shipping = [
		{ value: 'standard', label: 'Standard, 4–6 days' },
		{ value: 'express', label: 'Express, 1–2 days' },
		{ value: 'pickup', label: 'Pick up in store' }
	] as const;

	const ShippingSchema = v.object({
		shipping: v.picklist(['standard', 'express', 'pickup'], 'Choose a delivery option.')
	});

	const form = createForm({ schema: ShippingSchema });
	let chosen = $state('');
</script>

<Form
	of={form}
	class="flex w-full max-w-sm flex-col gap-5"
	onsubmit={(output) => (chosen = output.shipping)}
>
	<FormField of={form} path={['shipping']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Delivery</Field.Label>
				<RadioGroup.Root class="flex flex-col gap-2" {...radioGroupControlProps(field)}>
					{#each shipping as option (option.value)}
						<label class="inline-flex items-center gap-2 text-sm">
							<RadioGroup.Item value={option.value}><RadioGroup.Indicator /></RadioGroup.Item>
							{option.label}
						</label>
					{/each}
				</RadioGroup.Root>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Place order</ActionButton>
	{#if chosen}<output class="text-sm text-muted-foreground">Shipping: {chosen}.</output>{/if}
</Form>
