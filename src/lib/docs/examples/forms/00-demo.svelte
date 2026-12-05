<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import {
		checkedControlProps,
		fieldProps,
		radioGroupControlProps,
		textControlProps
	} from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

	const SignupSchema = v.object({
		name: v.pipe(v.string(), v.trim(), v.minLength(2, 'Enter at least 2 characters.')),
		email: v.pipe(v.string(), v.email('Enter an email address like ada@example.com.')),
		plan: v.picklist(['hobby', 'team'], 'Choose a plan.'),
		terms: v.pipe(v.boolean(), v.value(true, 'Accept the terms to continue.'))
	});

	const form = createForm({
		schema: SignupSchema,
		initialInput: { name: '', email: '', terms: false }
	});

	let result = $state<v.InferOutput<typeof SignupSchema> | null>(null);
</script>

<Form
	of={form}
	class="flex w-full max-w-sm flex-col gap-5"
	onsubmit={(output) => (result = output)}
>
	<FormField of={form} path={['name']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Name</Field.Label>
				<Input.Root autocomplete="name" {...textControlProps(field)} />
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<FormField of={form} path={['email']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Email</Field.Label>
				<Input.Root type="email" autocomplete="email" {...textControlProps(field)} />
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<FormField of={form} path={['plan']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Plan</Field.Label>
				<RadioGroup.Root class="flex-row flex-wrap gap-x-6" {...radioGroupControlProps(field)}>
					<label class="inline-flex items-center gap-2 text-sm">
						<RadioGroup.Item value="hobby"><RadioGroup.Indicator /></RadioGroup.Item>
						Hobby
					</label>
					<label class="inline-flex items-center gap-2 text-sm">
						<RadioGroup.Item value="team"><RadioGroup.Indicator /></RadioGroup.Item>
						Team
					</label>
				</RadioGroup.Root>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<FormField of={form} path={['terms']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<div class="flex items-center gap-2">
					<Checkbox.Root {...checkedControlProps(field)}>
						<Checkbox.Indicator />
					</Checkbox.Root>
					<Field.Label>Accept the terms of service</Field.Label>
				</div>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Create account</ActionButton>

	{#if result}
		<output class="border border-border bg-muted p-3 font-mono text-xs break-all">
			{JSON.stringify(result)}
		</output>
	{/if}
</Form>
