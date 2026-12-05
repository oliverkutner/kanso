<script module lang="ts">
	export const meta = {
		title: 'Errors from the server',
		description: 'setErrors puts a server message on a field. Try the username “admin”.'
	};
</script>

<script lang="ts">
	import { createForm, Field as FormField, Form, setErrors } from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, textControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';

	const UsernameSchema = v.object({
		username: v.pipe(
			v.string(),
			v.trim(),
			v.regex(/^[a-z0-9-]{3,20}$/, 'Use 3–20 lowercase letters, digits or dashes.')
		)
	});

	const form = createForm({ schema: UsernameSchema, initialInput: { username: '' } });
	let claimed = $state('');

	/* Stands in for a SvelteKit action; it returns the errors the action would send back. */
	async function claimUsername(username: string): Promise<Record<string, string[]> | null> {
		await new Promise((resolve) => setTimeout(resolve, 400));
		return ['admin', 'root', 'kanso'].includes(username)
			? { username: ['That username is taken.'] }
			: null;
	}
</script>

<Form
	of={form}
	class="flex w-full max-w-sm flex-col gap-5"
	onsubmit={async (output) => {
		claimed = '';
		const errors = await claimUsername(output.username);
		if (errors?.username) {
			setErrors(form, { path: ['username'], errors: [errors.username[0]] });
		} else {
			claimed = output.username;
		}
	}}
>
	<FormField of={form} path={['username']}>
		{#snippet children(field)}
			<Field.Root {...fieldProps(field)}>
				<Field.Label>Username</Field.Label>
				<Input.Root autocomplete="username" {...textControlProps(field)} />
				{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
			</Field.Root>
		{/snippet}
	</FormField>

	<ActionButton type="submit" disabled={form.isSubmitting}>Claim username</ActionButton>
	{#if claimed}<output class="text-sm text-muted-foreground">@{claimed} is yours.</output>{/if}
</Form>
