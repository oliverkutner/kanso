<script module lang="ts">
	export const meta = {
		title: 'Switch',
		description: 'Switch takes the same checkedControlProps as Checkbox.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { checkedControlProps, fieldProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';

	const SecuritySchema = v.object({
		mfa: v.pipe(v.boolean(), v.value(true, 'Admins must turn on two-factor authentication.'))
	});

	const form = createForm({ schema: SecuritySchema, initialInput: { mfa: false } });
	let saved = $state(false);
</script>

<Form of={form} class="flex w-full max-w-sm flex-col gap-5" onsubmit={() => (saved = true)}>
	<FormField of={form} path={['mfa']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<div class="flex items-start justify-between gap-4">
					<div class="flex flex-col gap-1">
						<Field.Label>Two-factor authentication</Field.Label>
						<Field.Description>Ask for a code when you sign in.</Field.Description>
					</div>
					<Switch.Root {...checkedControlProps(field)}><Switch.Thumb /></Switch.Root>
				</div>
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit">Save security settings</ActionButton>
	{#if saved}<output class="text-sm text-muted-foreground">Security settings saved.</output>{/if}
</Form>
