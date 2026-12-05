<script module lang="ts">
	export const meta = {
		title: 'Checkbox',
		description: 'checkedControlProps binds a boolean. v.value(true) makes it required.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { checkedControlProps, fieldProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';

	const ConsentSchema = v.object({
		terms: v.pipe(v.boolean(), v.value(true, 'You must accept the terms to continue.')),
		newsletter: v.boolean()
	});

	const form = createForm({
		schema: ConsentSchema,
		initialInput: { terms: false, newsletter: true }
	});
	let result = $state('');
</script>

<Form
	of={form}
	class="flex w-full max-w-sm flex-col gap-5"
	onsubmit={(output) => (result = JSON.stringify(output))}
>
	<FormField of={form} path={['terms']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<div class="flex items-start gap-2">
					<Checkbox.Root class="mt-0.5" {...checkedControlProps(field)}>
						<Checkbox.Indicator />
					</Checkbox.Root>
					<div class="flex flex-col gap-1">
						<Field.Label>I agree to the terms of use</Field.Label>
						{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
					</div>
				</div>
			</Field.Root>
		{/snippet}
	</FormField>

	<FormField of={form} path={['newsletter']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<div class="flex items-center gap-2">
					<Checkbox.Root {...checkedControlProps(field)}>
						<Checkbox.Indicator />
					</Checkbox.Root>
					<Field.Label>Send me product updates</Field.Label>
				</div>
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Continue</ActionButton>
	{#if result}<output class="font-mono text-xs text-muted-foreground">{result}</output>{/if}
</Form>
