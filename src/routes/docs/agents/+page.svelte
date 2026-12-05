<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { createAgent } from '@ui-sdk/svelte/agent';
	import { fieldProps, selectControlProps, textControlProps } from '#lib/form.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { ActionButton, Button } from '#lib/components/ui/button/index.js';

	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import * as Select from '#lib/components/ui/select/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';

	const tocItems = [
		{ id: 'form', label: 'The form' },
		{ id: 'runner', label: 'The agent' },
		{ id: 'files', label: 'Files for coding agents' }
	];

	const agentFiles = [
		{
			href: '/skill.md',
			name: 'SKILL.md',
			text: 'The rules for writing Kanso UI, about 1,300 tokens. Load it before your agent writes a component.'
		},
		{
			href: '/llms.txt',
			name: 'llms.txt',
			text: 'An index of these docs for language models, with a link to the full reference in one file.'
		},
		{
			href: '/registry.json',
			name: 'registry.json',
			text: 'Every component and the files it needs, read by the kanso CLI to copy them into a project.'
		}
	] as const;

	const ProjectSchema = v.object({
		name: v.pipe(
			v.string(),
			v.trim(),
			v.minLength(2, 'Project name must be at least 2 characters.')
		),
		email: v.pipe(v.string(), v.email('Enter a valid owner email address.')),
		visibility: v.picklist(['private', 'internal', 'public'], 'Select a visibility level.')
	});

	type ProjectOutput = v.InferOutput<typeof ProjectSchema>;

	const visibilityOptions = [
		{ value: 'private', label: 'Private' },
		{ value: 'internal', label: 'Internal' },
		{ value: 'public', label: 'Public' }
	];

	const form = createForm({
		schema: ProjectSchema,
		initialInput: {
			name: '',
			email: '',
			visibility: 'private'
		}
	});

	let submitted = $state<ProjectOutput | null>(null);
	let agentSnapshot = $state('');
	let agentLog = $state('');
	let agent: ReturnType<typeof createAgent> | undefined;

	onMount(() => {
		agent = createAgent({
			allow: (step) => (step.confirm ? window.confirm(step.confirm) : true)
		});
		refreshSnapshot();
	});

	function refreshSnapshot() {
		if (!agent) return;
		const entries = agent
			.snapshot()
			.filter((entry) => !entry.offPage && entry.component !== 'more');
		agentSnapshot = JSON.stringify(entries, null, 2);
	}

	async function runAgentFill() {
		if (!agent) return;
		const res = await agent.act({
			steps: [
				{ ref: 'Project name', action: 'setValue', args: ['Kanso Core'] },
				{ ref: 'Owner email', action: 'setValue', args: ['team@kanso.dev'] },
				{ ref: 'Visibility', action: 'setValue', args: ['Internal'] },
				{ ref: 'Create project', action: 'press' }
			]
		});
		agentLog = res.ok
			? 'Done. The agent filled all three fields, passed validation and submitted the form.'
			: `Agent stopped: ${res.error?.message ?? 'Unknown error'}`;
		refreshSnapshot();
	}

	const pageMarkdown = `# AI & Agents — Kanso UI

An AI agent running in the page can read Kanso components and operate them by their labels through createAgent() or WebMCP. Typing and agent input go through the same validation.

## Files for coding agents

${agentFiles.map((f) => `- [${f.name}](${f.href}): ${f.text}`).join('\n')}`;
</script>

<svelte:head>
	<title>AI & Agents — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
				<h1 class="text-3xl font-semibold tracking-tight">AI & Agents</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Utilities', route: '/docs/utilities' }}
					next={{ label: 'Benchmarks', route: '/docs/benchmarks' }}
				/>
			</div>
			<p class="text-base leading-relaxed text-muted-foreground">
				An AI agent running in the page can read Kanso components and operate them by their labels,
				the same names a screen reader uses. It works through ui-sdk's <code>createAgent()</code> or WebMCP,
				and nothing in Kanso has to be wired up for it. Try it below.
			</p>
		</header>

		<div class="flex flex-col gap-6">
			<section id="form" class="min-w-0">
				<Card.Root>
					<Card.Header>
						<Card.Title>A validated form</Card.Title>
						<Card.Description>
							Built with Formisch and Valibot through <code>#lib/form.js</code>. What you type and
							what the agent enters are validated the same way.
						</Card.Description>
					</Card.Header>
					<Card.Content>
						<Form
							of={form}
							class="flex flex-col gap-4"
							onsubmit={(output: ProjectOutput) => {
								submitted = output;
								Toast.toast.success('Project created', {
									description: `${output.name} (${output.visibility})`
								});
							}}
						>
							<FormField of={form} path={['name']}>
								{#snippet children(field)}
									<Field.Root {...fieldProps(field)}>
										<Field.Label>Project name</Field.Label>
										<Input.Root placeholder="kanso-app" {...textControlProps(field)} />
										{#if field.errors}
											<Field.Error match>{field.errors[0]}</Field.Error>
										{/if}
									</Field.Root>
								{/snippet}
							</FormField>

							<FormField of={form} path={['email']}>
								{#snippet children(field)}
									<Field.Root {...fieldProps(field)}>
										<Field.Label>Owner email</Field.Label>
										<Input.Root
											type="email"
											placeholder="owner@kanso.dev"
											{...textControlProps(field)}
										/>
										{#if field.errors}
											<Field.Error match>{field.errors[0]}</Field.Error>
										{/if}
									</Field.Root>
								{/snippet}
							</FormField>

							<FormField of={form} path={['visibility']}>
								{#snippet children(field)}
									<Field.Root {...fieldProps(field)}>
										<Field.Label>Visibility</Field.Label>
										<Select.Root items={visibilityOptions} {...selectControlProps(field)}>
											<Select.Trigger>
												<Select.Value />
											</Select.Trigger>
											<Select.Content>
												{#each visibilityOptions as option (option.value)}
													<Select.Item value={option.value}>
														{option.label}
														<Select.ItemIndicator />
													</Select.Item>
												{/each}
											</Select.Content>
										</Select.Root>
										{#if field.errors}
											<Field.Error match>{field.errors[0]}</Field.Error>
										{/if}
									</Field.Root>
								{/snippet}
							</FormField>

							<div class="flex justify-end pt-2">
								<ActionButton type="submit">Create project</ActionButton>
							</div>

							{#if submitted}
								<output class="border border-border bg-muted p-3 font-mono text-xs">
									Created {submitted.name} ({submitted.visibility}) for {submitted.email}
								</output>
							{/if}
						</Form>
					</Card.Content>
				</Card.Root>
			</section>
			<section id="runner" class="min-w-0">
				<Card.Root>
					<Card.Header>
						<Card.Title>Agent runner</Card.Title>
						<Card.Description>
							Runs four <code>agent.act()</code> steps against the form above: name, email, visibility,
							then submit. Below is what the agent sees.
						</Card.Description>
					</Card.Header>
					<Card.Content>
						<div class="flex flex-wrap gap-2">
							<Button data-size="sm" onclick={runAgentFill}>Run agent</Button>
							<Button data-variant="outline" data-size="sm" onclick={refreshSnapshot}>
								Refresh snapshot
							</Button>
						</div>
						{#if agentLog}
							<output class="border border-border bg-muted p-3 font-mono text-xs">
								{agentLog}
							</output>
						{/if}
						<pre
							aria-label="Agent snapshot"
							class="max-h-72 overflow-auto border border-border bg-muted p-3 font-mono text-xs leading-relaxed">{agentSnapshot}</pre>
					</Card.Content>
				</Card.Root>
			</section>
		</div>

		<section id="files" class="gap-heading flex flex-col">
			<h2 class="text-xl font-semibold tracking-tight">Files for coding agents</h2>
			<p class="text-base leading-relaxed text-muted-foreground">
				Separate from the agent above, which runs in the page: these files are for the coding agent
				that writes your app.
			</p>
			<dl class="flex flex-col divide-y divide-border border-y border-border">
				{#each agentFiles as file (file.href)}
					<div class="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
						<dt class="shrink-0 sm:w-32">
							<a href={resolve(file.href)} class="font-mono text-sm underline underline-offset-4">
								{file.name}
							</a>
						</dt>
						<dd class="text-sm text-muted-foreground">{file.text}</dd>
					</div>
				{/each}
			</dl>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
