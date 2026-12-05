<script lang="ts">
	import CodeBlock from '#lib/docs/CodeBlock.svelte';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import ExampleFrame from '#lib/docs/ExampleFrame.svelte';
	import type { Example } from '#lib/docs/examples.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const byId = (id: string) => data.examples.find((example) => example.id === id);
	const controls = $derived(
		data.examples.filter((example) => !['server-errors', 'array'].includes(example.id))
	);
	const serverErrors = $derived(byId('server-errors'));
	const arrays = $derived(byId('array'));

	const helpers = [
		{ name: 'fieldProps', controls: 'Field.Root', input: 'any' },
		{ name: 'textControlProps', controls: 'Input, Textarea, PasswordInput', input: 'string' },
		{ name: 'selectControlProps', controls: 'Select, Combobox', input: 'string' },
		{ name: 'radioGroupControlProps', controls: 'RadioGroup, SegmentedControl', input: 'string' },
		{ name: 'checkedControlProps', controls: 'Checkbox, Switch', input: 'boolean' },
		{ name: 'checkboxGroupControlProps', controls: 'Checkbox.Group', input: 'string[]' },
		{ name: 'numberControlProps', controls: 'NumberInput', input: 'number' },
		{ name: 'dateControlProps', controls: 'DateInput, TimeInput', input: 'ISO string' }
	];

	const installCode = `pnpm add @formisch/svelte valibot
kanso add field input   # plus the controls you use
# kanso init already wrote src/lib/form.ts`;

	const schemaCode = `import { createForm } from '@formisch/svelte';
import * as v from 'valibot';

export const SignupSchema = v.object({
  name: v.pipe(v.string(), v.trim(), v.minLength(2, 'Enter at least 2 characters.')),
  email: v.pipe(v.string(), v.email('Enter an email address like ada@example.com.')),
  plan: v.picklist(['hobby', 'team'], 'Choose a plan.'),
  terms: v.pipe(v.boolean(), v.value(true, 'Accept the terms to continue.'))
});

const form = createForm({
  schema: SignupSchema,
  initialInput: { name: '', email: '', terms: false }
});`;

	const anatomyCode = `<Form of={form} onsubmit={(output) => save(output)}>
  <FormField of={form} path={['email']}>
    {#snippet children(field)}
      <Field.Root {...fieldProps(field)}>
        <Field.Label>Email</Field.Label>
        <Input.Root type="email" {...textControlProps(field)} />
        {#if field.errors}<Field.Error match>{field.errors[0]}</Field.Error>{/if}
      </Field.Root>
    {/snippet}
  </FormField>
  <ActionButton type="submit">Create account</ActionButton>
</Form>`;

	const modesCode = `const form = createForm({
  schema: SignupSchema,
  validate: 'blur',     // first check: 'initial' | 'touch' | 'input' | 'change' | 'blur' | 'submit' (default)
  revalidate: 'input'   // after the first error (default)
});`;

	const actionCode = `// src/routes/signup/+page.server.ts
import { fail } from '@sveltejs/kit';
import * as v from 'valibot';
import { UsernameSchema } from '$lib/schemas';

export const actions = {
  default: async ({ request }) => {
    const result = v.safeParse(UsernameSchema, Object.fromEntries(await request.formData()));
    if (!result.success) return fail(400, { errors: v.flatten(result.issues).nested });
    if (await db.users.exists(result.output.username)) {
      return fail(409, { errors: { username: ['That username is taken.'] } });
    }
    await db.users.create(result.output);
  }
};`;

	const clientCode = `import { deserialize } from '$app/forms';
import { setErrors } from '@formisch/svelte';

async function save(output: v.InferOutput<typeof UsernameSchema>) {
  const body = new FormData();
  body.set('username', output.username);
  const result = deserialize(await (await fetch('?', { method: 'POST', body })).text());
  if (result.type === 'failure') {
    const errors = result.data?.errors as Record<string, [string, ...string[]]> | undefined;
    setErrors(form, { path: ['username'], errors: errors?.username ?? null });
  }
}`;

	const remoteCode = `// src/routes/signup/data.remote.ts
import { form } from '$app/server';
import { UsernameSchema } from '$lib/schemas';

export const claim = form(UsernameSchema, async ({ username }, issue) => {
  if (await db.users.exists(username)) issue.username('That username is taken.');
  await db.users.create({ username });
});`;

	const remoteMarkupCode = `<script lang="ts">
  import { claim } from './data.remote';
  const issues = $derived(claim.fields.username.issues());
${'<'}/script>

<form {...claim}>
  <Field.Root invalid={issues ? true : undefined}>
    <Field.Label>Username</Field.Label>
    <Input.Root {...claim.fields.username.as('text')} />
    {#each issues ?? [] as issue (issue.message)}
      <Field.Error match>{issue.message}</Field.Error>
    {/each}
  </Field.Root>
  <ActionButton type="submit">Claim</ActionButton>
</form>`;

	const tocItems = $derived([
		{ id: 'demo', label: 'Demo' },
		{ id: 'installation', label: 'Installation' },
		{ id: 'schema', label: 'Schema' },
		{ id: 'anatomy', label: 'Field anatomy' },
		{ id: 'controls', label: 'Controls' },
		...controls.map((example) => ({
			id: `example-${example.id}`,
			label: example.title,
			indent: true
		})),
		{ id: 'validation', label: 'Validation' },
		{ id: 'errors', label: 'Displaying errors' },
		{ id: 'arrays', label: 'Arrays and nested fields' },
		{ id: 'remote', label: 'Remote form() functions' }
	]);

	const pageMarkdown = $derived(
		[
			'# Forms — Kanso UI',
			'',
			'Kanso forms use @formisch/svelte for state and valibot for the schema. `#lib/form.js` spreads a Formisch field onto Field.Root and onto each control, so typing and `agent.act()` run through the same validation.',
			'',
			'## Installation',
			'```sh',
			installCode,
			'```',
			'',
			'## Schema',
			'```ts',
			schemaCode,
			'```',
			'',
			'## Field anatomy',
			'```svelte',
			anatomyCode,
			'```',
			'',
			'## Helpers',
			...helpers.map((h) => `- \`${h.name}(field)\`: ${h.controls} (input: ${h.input})`),
			'',
			...data.examples.flatMap((example: Example) => [
				`## ${example.title}`,
				example.description,
				'```svelte',
				example.code,
				'```',
				''
			]),
			'## Server validation (SvelteKit action)',
			'```ts',
			actionCode,
			'',
			clientCode,
			'```',
			'',
			'## Remote form() functions',
			'```ts',
			remoteCode,
			'```',
			'```svelte',
			remoteMarkupCode,
			'```'
		].join('\n')
	);
</script>

<svelte:head>
	<title>Forms — Kanso UI</title>
</svelte:head>

{#snippet example(item: Example | undefined)}
	{#if item}
		<div id="example-{item.id}" class="flex scroll-mt-24 flex-col gap-3">
			<div class="flex flex-col gap-1">
				<h3 class="text-base font-semibold tracking-tight">{item.title}</h3>
				<p class="text-sm text-muted-foreground">{item.description}</p>
			</div>
			<ExampleFrame example={item} />
		</div>
	{/if}
{/snippet}

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">Forms</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Utilities', route: '/docs/utilities' }}
					next={{ label: 'AI & Agents', route: '/docs/agents' }}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				Formisch holds the state, a Valibot schema decides what is valid, and
				<code>#lib/form.js</code> spreads each field onto a Kanso control. What a person types and
				what an agent enters through <code>agent.act()</code> pass the same checks.
			</p>
		</header>

		<section id="demo" aria-label="Demo" class="flex flex-col">
			{#if data.demo}
				<ExampleFrame example={data.demo} hero />
			{/if}
		</section>

		<section id="installation" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Installation</h2>
			<CodeBlock code={installCode} />
		</section>

		<section id="schema" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Schema</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				One Valibot object per form. Messages live in the schema, so the client and the server
				report the same words. Put it in its own module when the server checks it too.
			</p>
			<CodeBlock title="signup.ts" code={schemaCode} />
		</section>

		<section id="anatomy" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Field anatomy</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				A Formisch <code>Field</code> hands you <code>field</code>. Spread
				<code>fieldProps</code> on <code>Field.Root</code> and the matching helper on the control. Each
				helper only accepts a field of its input type, so a mismatch is a type error.
			</p>
			<CodeBlock code={anatomyCode} />
			<div class="overflow-x-auto">
				<Table.Root>
					<Table.Header>
						<Table.Row>
							<Table.Head>Helper</Table.Head>
							<Table.Head>Spread on</Table.Head>
							<Table.Head>Schema input</Table.Head>
						</Table.Row>
					</Table.Header>
					<Table.Body>
						{#each helpers as helper (helper.name)}
							<Table.Row>
								<Table.Cell><code>{helper.name}</code></Table.Cell>
								<Table.Cell class="whitespace-normal">{helper.controls}</Table.Cell>
								<Table.Cell><code>{helper.input}</code></Table.Cell>
							</Table.Row>
						{/each}
					</Table.Body>
				</Table.Root>
			</div>
		</section>

		<section id="controls" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Controls</h2>
			<div class="flex flex-col gap-10">
				{#each controls as item (item.id)}
					{@render example(item)}
				{/each}
			</div>
		</section>

		<section id="validation" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Validation</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				On the client, Formisch checks on submit, then again on every input once a field has an
				error. Change when the first check runs with <code>validate</code>.
			</p>
			<CodeBlock code={modesCode} />
			<p class="text-sm leading-relaxed text-muted-foreground">
				Always check again on the server. Parse the same schema in a SvelteKit action, return
				<code>fail()</code> with the errors, and put them on the fields with <code>setErrors</code>.
			</p>
			<CodeBlock title="+page.server.ts" code={actionCode} />
			<CodeBlock title="+page.svelte" code={clientCode} />
			{@render example(serverErrors)}
		</section>

		<section id="errors" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Displaying errors</h2>
			<ul class="flex list-disc flex-col gap-2 ps-5 text-sm leading-relaxed text-muted-foreground">
				<li>
					<code>fieldProps</code> sets <code>invalid</code> on <code>Field.Root</code>, which marks
					the label, control and description with <code>data-invalid</code> and sets
					<code>aria-invalid</code> on the control.
				</li>
				<li>
					Render <code>&lt;Field.Error match&gt;</code> with the first message. <code>match</code>
					shows it at once, instead of waiting for a native constraint.
				</li>
				<li>
					A group in a <code>Field.Set</code> or a <code>FieldArray</code> has no field of its own:
					put its message in a <code>&lt;p role="alert" data-slot="field-error"&gt;</code> to get the
					same style.
				</li>
			</ul>
		</section>

		<section id="arrays" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Arrays and nested fields</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				<code>FieldArray</code> gives each row a stable key in <code>items</code>. Reach a nested
				field with its index, like <code>['links', index, 'url']</code>, and change rows with
				<code>insert</code>, <code>remove</code>, <code>move</code> and <code>swap</code>.
			</p>
			{@render example(arrays)}
		</section>

		<section id="remote" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Remote form() functions</h2>
			<p class="text-sm leading-relaxed text-muted-foreground">
				Without Formisch, a SvelteKit remote <code>form()</code> takes the same Valibot schema and
				works without JavaScript. Spread <code>.as('text')</code> on the control and read
				<code>.issues()</code> for errors. Booleans in its schema must be optional, since an unchecked
				box sends nothing.
			</p>
			<CodeBlock title="data.remote.ts" code={remoteCode} />
			<CodeBlock title="+page.svelte" code={remoteMarkupCode} />
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
