<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import { Badge, type BadgeVariant } from '#lib/components/ui/badge/index.js';
	import ChartLineIcon from '@lucide/svelte/icons/chart-line';
	import CircleUserIcon from '@lucide/svelte/icons/circle-user';
	import CommandIcon from '@lucide/svelte/icons/command';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import RocketIcon from '@lucide/svelte/icons/rocket';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	/* The home page's app-shell preview: only Kanso parts, laid out the way an app would use them. */
	const nav = [
		{ title: 'Overview', icon: LayoutDashboardIcon },
		{ title: 'Deployments', icon: RocketIcon },
		{ title: 'Analytics', icon: ChartLineIcon },
		{ title: 'Settings', icon: SettingsIcon }
	];
	const stats = [
		{ label: 'Requests', value: '1.28M', change: '+12% this week' },
		{ label: 'p95 latency', value: '184 ms', change: '−9 ms this week' },
		{ label: 'Error rate', value: '0.04%', change: 'Under the 0.1% budget' }
	];
	const deployments: { branch: string; status: string; variant: BadgeVariant; time: string }[] = [
		{ branch: 'main', status: 'Ready', variant: 'success', time: '42s' },
		{ branch: 'feat/sidebar', status: 'Building', variant: 'warning', time: '—' },
		{ branch: 'fix/toggle-pressed', status: 'Ready', variant: 'success', time: '38s' },
		{ branch: 'chore/deps', status: 'Failed', variant: 'destructive', time: '1m 04s' }
	];

	let current = $state('Overview');
</script>

<Sidebar.Provider
	keyboardShortcut={false}
	class="h-[34rem] min-h-0 overflow-hidden rounded-lg border border-border bg-background text-left"
>
	<Sidebar.Root collapsible="icon" label="Acme workspace">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton data-size="lg">
						<CommandIcon aria-hidden="true" />
						<span class="flex flex-col">
							<span class="text-sm font-semibold">Acme Inc.</span>
							<span class="text-xs text-muted-foreground">Pro plan</span>
						</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each nav as item (item.title)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton
								isActive={current === item.title}
								onclick={() => (current = item.title)}
							>
								<item.icon aria-hidden="true" />
								<span>{item.title}</span>
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton>
						<CircleUserIcon aria-hidden="true" />
						<span>ada@acme.dev</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
	</Sidebar.Root>

	<Sidebar.Inset as="div" class="min-h-0">
		<header class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
			<Sidebar.Trigger />
			<span class="text-sm font-medium">{current}</span>
			<Badge data-variant="outline" class="ml-auto">Production</Badge>
		</header>
		<div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
			<div class="grid gap-3 sm:grid-cols-3">
				{#each stats as stat (stat.label)}
					<Card.Root data-size="sm" class="gap-1">
						<span class="text-xs text-muted-foreground">{stat.label}</span>
						<span class="text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</span>
						<span class="text-xs text-muted-foreground">{stat.change}</span>
					</Card.Root>
				{/each}
			</div>
			<Card.Root data-size="sm" class="gap-3">
				<Card.Header>
					<Card.Title>Recent deployments</Card.Title>
				</Card.Header>
				<div class="overflow-x-auto">
					<Table.Root>
						<Table.Header>
							<Table.Row>
								<Table.Head>Branch</Table.Head>
								<Table.Head>Status</Table.Head>
								<Table.Head class="text-right">Duration</Table.Head>
							</Table.Row>
						</Table.Header>
						<Table.Body>
							{#each deployments as row (row.branch)}
								<Table.Row>
									<Table.Cell class="font-mono text-xs">{row.branch}</Table.Cell>
									<Table.Cell><Badge data-variant={row.variant}>{row.status}</Badge></Table.Cell>
									<Table.Cell class="text-right tabular-nums">{row.time}</Table.Cell>
								</Table.Row>
							{/each}
						</Table.Body>
					</Table.Root>
				</div>
			</Card.Root>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
