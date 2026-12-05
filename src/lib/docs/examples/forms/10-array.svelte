<script module lang="ts">
	export const meta = {
		title: 'Arrays and nested fields',
		description: 'FieldArray keys each row; paths reach into it with an index.'
	};
</script>

<script lang="ts">
	import XIcon from '@lucide/svelte/icons/x';
	import {
		createForm,
		Field as FormField,
		FieldArray,
		Form,
		insert,
		remove
	} from '@formisch/svelte';
	import * as v from 'valibot';
	import { fieldProps, textControlProps } from '#lib/form.js';
	import { ActionButton } from '#lib/components/ui/button/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';

	const LinksSchema = v.object({
		links: v.pipe(
			v.array(
				v.object({
					label: v.pipe(v.string(), v.nonEmpty('Add a label.')),
					url: v.pipe(v.string(), v.url('Enter a full URL, with https://.'))
				})
			),
			v.minLength(1, 'Add at least one link.'),
			v.maxLength(4, 'You can add up to 4 links.')
		)
	});

	const form = createForm({
		schema: LinksSchema,
		initialInput: { links: [{ label: 'Website', url: 'https://' }] }
	});
	let saved = $state(0);

	function save(output: v.InferOutput<typeof LinksSchema>) {
		saved = output.links.length;
	}
</script>

<Form of={form} class="flex w-full max-w-md flex-col gap-5" onsubmit={save}>
	<FieldArray of={form} path={['links']}>
		{#snippet children(fieldArray)}
			<fieldset class="flex flex-col gap-4">
				<legend class="mb-2 text-sm font-medium">Profile links</legend>
				{#each fieldArray.items as item, index (item)}
					<div class="flex items-start gap-2">
						<FormField of={form} path={['links', index, 'label']}>
							{#snippet children(field)}
								<Field.Root {...fieldProps(field)} class="w-28 shrink-0">
									<Field.Label class="sr-only">Label {index + 1}</Field.Label>
									<Input.Root placeholder="Label" {...textControlProps(field)} />
									{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
								</Field.Root>
							{/snippet}
						</FormField>
						<FormField of={form} path={['links', index, 'url']}>
							{#snippet children(field)}
								<Field.Root {...fieldProps(field)} class="min-w-0 flex-1">
									<Field.Label class="sr-only">URL {index + 1}</Field.Label>
									<Input.Root type="url" {...textControlProps(field)} />
									{#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
								</Field.Root>
							{/snippet}
						</FormField>
						<ActionButton
							type="button"
							data-variant="ghost"
							data-size="icon"
							aria-label="Remove link {index + 1}"
							onclick={() => remove(form, { path: ['links'], at: index })}
						>
							<XIcon />
						</ActionButton>
					</div>
				{/each}
				{#if fieldArray.errors}
					<p role="alert" data-slot="field-error">{fieldArray.errors[0]}</p>
				{/if}
			</fieldset>
		{/snippet}
	</FieldArray>

	<div class="flex flex-wrap gap-2">
		<ActionButton
			type="button"
			data-variant="outline"
			onclick={() =>
				insert(form, { path: ['links'], initialInput: { label: '', url: 'https://' } })}
		>
			Add link
		</ActionButton>
		<ActionButton type="submit">Save links</ActionButton>
	</div>
	{#if saved}<output class="text-sm text-muted-foreground">Saved {saved} links.</output>{/if}
</Form>
