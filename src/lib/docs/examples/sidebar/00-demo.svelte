<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import ChartLineIcon from '@lucide/svelte/icons/chart-line';
	import CircleUserIcon from '@lucide/svelte/icons/circle-user';
	import CommandIcon from '@lucide/svelte/icons/command';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import RocketIcon from '@lucide/svelte/icons/rocket';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	const platform = [
		{ title: 'Overview', icon: LayoutDashboardIcon },
		{ title: 'Inbox', icon: InboxIcon, badge: 12 },
		{ title: 'Deployments', icon: RocketIcon },
		{ title: 'Analytics', icon: ChartLineIcon },
		{ title: 'Settings', icon: SettingsIcon }
	];

	let projects = $state(['kanso-docs', 'edge-router', 'design-tokens']);
	let current = $state('Overview');
</script>

<Sidebar.Provider cookieName={false} class="h-[30rem] min-h-0 overflow-hidden border border-border">
	<Sidebar.Root collapsible="icon" label="Workspace">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton data-size="lg" tooltip="Acme Inc.">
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
			<Sidebar.Group>
				<Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each platform as item (item.title)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton
								tooltip={item.title}
								isActive={current === item.title}
								onclick={() => (current = item.title)}
							>
								<item.icon aria-hidden="true" />
								<span>{item.title}</span>
							</Sidebar.MenuButton>
							{#if item.badge}
								<Sidebar.MenuBadge>{item.badge}</Sidebar.MenuBadge>
							{/if}
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
			<Sidebar.Separator />
			<Sidebar.Group>
				<Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
				<Sidebar.GroupAction
					aria-label="Add project"
					onclick={() => (projects = [...projects, `project-${projects.length + 1}`])}
				>
					<PlusIcon aria-hidden="true" />
				</Sidebar.GroupAction>
				<Sidebar.Menu>
					{#each projects as project (project)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton
								tooltip={project}
								isActive={current === project}
								onclick={() => (current = project)}
							>
								<FolderIcon aria-hidden="true" />
								<span>{project}</span>
							</Sidebar.MenuButton>
							<DropdownMenu.Root>
								<DropdownMenu.Trigger>
									{#snippet render({ props })}
										<Sidebar.MenuAction {...props} showOnHover aria-label="More for {project}">
											<EllipsisIcon aria-hidden="true" />
										</Sidebar.MenuAction>
									{/snippet}
								</DropdownMenu.Trigger>
								<DropdownMenu.Content side="right" align="start">
									<DropdownMenu.Item value="open" onclick={() => (current = project)}>
										Open
									</DropdownMenu.Item>
									<DropdownMenu.Item
										value="remove"
										data-variant="destructive"
										onclick={() => (projects = projects.filter((p) => p !== project))}
									>
										Remove
									</DropdownMenu.Item>
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton tooltip="ada@acme.dev">
						<CircleUserIcon aria-hidden="true" />
						<span>ada@acme.dev</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
		<Sidebar.Rail />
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
