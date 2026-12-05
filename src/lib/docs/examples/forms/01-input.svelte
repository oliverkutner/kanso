<script module lang="ts">
	export const meta = {
		title: 'Input and Textarea',
		description: 'textControlProps fits any control whose value is a string.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, textControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';

	const BugSchema = v.object({
		title: v.pipe(v.string(), v.trim(), v.minLength(5, 'Use at least 5 characters.')),
		details: v.pipe(v.string(), v.maxLength(200, 'Keep it under 200 characters.'))
	});

	const form = createForm({ schema: BugSchema, initialInput: { title: '', details: '' } });
	let sent = $state('');
</script>

<Form
	of={form}
	class="flex w-full max-w-sm flex-col gap-5"
	onsubmit={(output) => (sent = output.title)}
>
	<FormField of={form} path={['title']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Bug title</Field.Label>
				<Input.Root placeholder="Login button does nothing" {...textControlProps(field)} />
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<FormField of={form} path={['details']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Steps to reproduce</Field.Label>
				<Textarea rows={3} {...textControlProps(field)} />
				<Field.Description>{field.input?.length ?? 0} / 200</Field.Description>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Report bug</ActionButton>
	{#if sent}<output class="text-sm text-muted-foreground">Reported “{sent}”.</output>{/if}
</Form>
