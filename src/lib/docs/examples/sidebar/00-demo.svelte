<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import ChartLineIcon from '@lucide/svelte/icons/chart-line';
	import CircleUserIcon from '@lucide/svelte/icons/circle-user';
	import CommandIcon from '@lucide/svelte/icons/command';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import LifeBuoyIcon from '@lucide/svelte/icons/life-buoy';
	import RocketIcon from '@lucide/svelte/icons/rocket';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	const platform = [
		{ title: 'Overview', icon: LayoutDashboardIcon },
		{ title: 'Deployments', icon: RocketIcon },
		{ title: 'Analytics', icon: ChartLineIcon },
		{ title: 'Inbox', icon: InboxIcon }
	];
	const support = [
		{ title: 'Settings', icon: SettingsIcon },
		{ title: 'Help', icon: LifeBuoyIcon }
	];

	let current = $state('Overview');
</script>

<Sidebar.Provider class="h-[28rem] min-h-0 overflow-hidden border border-border">
	<Sidebar.Root collapsible="icon" label="Workspace">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton data-size="lg">
						<CommandIcon aria-hidden="true" />
						<span class="flex flex-col">
							<span class="text-sm font-semibold">Acme Inc.</span>
							<span class="text-xs text-muted-foreground">Enterprise</span>
						</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			{#each [{ label: 'Platform', items: platform }, { label: 'Support', items: support }] as group (group.label)}
				<Sidebar.Group>
					<Sidebar.GroupLabel>{group.label}</Sidebar.GroupLabel>
					<Sidebar.Menu>
						{#each group.items as item (item.title)}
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
			{/each}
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
	<Sidebar.Inset as="div">
		<header class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
			<Sidebar.Trigger />
			<span class="text-sm font-medium">{current}</span>
		</header>
		<div class="grid flex-1 auto-rows-min gap-3 p-4 sm:grid-cols-3">
			<div class="h-20 bg-muted"></div>
			<div class="h-20 bg-muted"></div>
			<div class="h-20 bg-muted"></div>
			<div class="h-40 bg-muted sm:col-span-3"></div>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
