<script module lang="ts">
	export const meta = {
		title: 'Sub-menus',
		description:
			'Render Collapsible.Trigger as a MenuButton and put a MenuSub in the panel. Sub-menus hide on the icon rail, where the tooltip names the parent.'
	};
</script>

<script lang="ts">
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import SquareTerminalIcon from '@lucide/svelte/icons/square-terminal';

	const sections = [
		{
			title: 'Playground',
			icon: SquareTerminalIcon,
			open: true,
			items: ['History', 'Starred', 'Settings']
		},
		{
			title: 'Documentation',
			icon: BookOpenIcon,
			open: false,
			items: ['Introduction', 'Get started', 'Changelog']
		}
	];

	let current = $state('History');
</script>

<Sidebar.Provider cookieName={false} class="h-96 min-h-0 overflow-hidden border border-border">
	<Sidebar.Root collapsible="icon" label="Docs">
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each sections as section (section.title)}
						<Collapsible.Root defaultOpen={section.open}>
							<Sidebar.MenuItem>
								<Collapsible.Trigger>
									{#snippet render({ props })}
										<Sidebar.MenuButton {...props} tooltip={section.title}>
											<section.icon aria-hidden="true" />
											<span>{section.title}</span>
											<ChevronRightIcon
												aria-hidden="true"
												class="ms-auto transition-transform [[aria-expanded=true]>&]:rotate-90"
											/>
										</Sidebar.MenuButton>
									{/snippet}
								</Collapsible.Trigger>
								<Collapsible.Panel>
									<Sidebar.MenuSub>
										{#each section.items as item (item)}
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton
													isActive={current === item}
													onclick={() => (current = item)}
												>
													<span>{item}</span>
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										{/each}
									</Sidebar.MenuSub>
								</Collapsible.Panel>
							</Sidebar.MenuItem>
						</Collapsible.Root>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Rail />
	</Sidebar.Root>
	<Sidebar.Inset as="div" class="p-3">
		<div class="flex items-center gap-2">
			<Sidebar.Trigger data-variant="outline" data-size="icon-sm" />
			<span class="text-sm text-muted-foreground">{current}</span>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
