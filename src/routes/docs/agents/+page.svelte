<script lang="ts">
	import { onMount } from 'svelte';
	import { createForm, Field as FormField, Form } from '@formisch/svelte';
	import * as v from 'valibot';
	import { createAgent } from '@ui-sdk/svelte/agent';
	import { fieldProps, selectControlProps, textControlProps } from '#lib/form.js';
	import DocsPageActions from '#lib/docs/DocsPageActions.svelte';
	import DocsToc from '#lib/docs/DocsToc.svelte';
	import { Button } from '#lib/components/ui/button/index.js';

	const tocItems = [{ id: 'demo', label: 'Live Agent Runner' }];
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as Select from '#lib/components/ui/select/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';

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
			? 'Agent filled every field via @ui-sdk/svelte/agent, passed Valibot validation, and submitted.'
			: `Agent stopped: ${res.error?.message ?? 'Unknown error'}`;
		refreshSnapshot();
	}

	const pageMarkdown = `# AI & Agents — Kanso UI

Every interactive Kanso component is built on @ui-sdk/svelte and discoverable via createAgent() and WebMCP, paired with @formisch/svelte + Valibot schema validation and /llms.txt.`;
</script>

<svelte:head>
	<title>AI & Agents — Kanso UI</title>
</svelte:head>

<div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
	<article class="mx-auto flex w-full max-w-[42rem] min-w-0 flex-col gap-10">
		<header class="flex flex-col gap-3">
			<div class="flex items-center justify-between gap-4">
				<h1 class="text-3xl font-semibold tracking-tight">AI & Agents</h1>
				<DocsPageActions
					markdown={pageMarkdown}
					prev={{ label: 'Theming', route: '/docs/theming' }}
					next={{ label: 'Components', route: '/docs/components' }}
				/>
			</div>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Every interactive Kanso component preserves @ui-sdk/svelte's runtime agent bridge (<code
					class="font-mono text-foreground"
				>
					createAgent()
				</code>
				+ WebMCP) and pairs with <code class="font-mono text-foreground">@formisch/svelte</code> +
				<code class="font-mono text-foreground">valibot</code> via
				<code class="font-mono text-foreground">#lib/form.js</code>.
			</p>
		</header>

		<section id="demo" class="grid gap-6 md:grid-cols-2">
			<Card.Root>
				<Card.Header>
					<Card.Title>Formisch + Valibot Form</Card.Title>
					<Card.Description>
						Both human typing and agent.act() flow through onValueChange and trigger Valibot
						validation.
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
									<Input placeholder="kanso-app" {...textControlProps(field)} />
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
									<Input type="email" placeholder="owner@kanso.dev" {...textControlProps(field)} />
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
							<Button type="submit">Create project</Button>
						</div>

						{#if submitted}
							<output class="border border-border bg-muted p-3 font-mono text-xs">
								Created {submitted.name} ({submitted.visibility}) for {submitted.email}
							</output>
						{/if}
					</Form>
				</Card.Content>
			</Card.Root>

			<Card.Root>
				<Card.Header>
					<Card.Title>Live Agent Runner</Card.Title>
					<Card.Description>
						Run a real multi-step agent.act() sequence against the form on the left.
					</Card.Description>
				</Card.Header>
				<Card.Content>
					<div class="flex flex-wrap gap-2">
						<Button data-size="sm" onclick={runAgentFill}>Run Agent Form Fill</Button>
						<Button data-variant="outline" data-size="sm" onclick={refreshSnapshot}>
							Refresh Snapshot
						</Button>
					</div>
					{#if agentLog}
						<output class="border border-border bg-muted p-3 font-mono text-xs">{agentLog}</output>
					{/if}
					<pre
						class="max-h-72 overflow-auto border border-border bg-muted p-3 font-mono text-xs leading-relaxed">{agentSnapshot}</pre>
				</Card.Content>
			</Card.Root>
		</section>
	</article>

	<DocsToc items={tocItems} />
</div>
