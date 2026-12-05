<script module lang="ts">
	export const meta = {
		title: 'Collapsible Groups',
		description:
			'Wrap a group in Collapsible.Root and put Collapsible.Trigger in the GroupLabel. The default offcanvas mode slides the whole column away.'
	};
</script>

<script lang="ts">
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';

	const groups = [
		{ label: 'Projects', items: ['kanso-docs', 'edge-router', 'design-tokens'], open: true },
		{ label: 'Teams', items: ['Platform', 'Growth', 'Design'], open: false }
	];

	let open = $state(true);
</script>

<Sidebar.Provider
	cookieName={false}
	bind:open
	keyboardShortcut={false}
	class="h-80 min-h-0 overflow-hidden border border-border"
>
	<Sidebar.Root label="Projects">
		<Sidebar.Content>
			{#each groups as group (group.label)}
				<Collapsible.Root defaultOpen={group.open} class="gap-0">
					<Sidebar.Group>
						<Sidebar.GroupLabel>
							<Collapsible.Trigger>{group.label}</Collapsible.Trigger>
						</Sidebar.GroupLabel>
						<Collapsible.Panel>
							<Sidebar.Menu>
								{#each group.items as item (item)}
									<Sidebar.MenuItem>
										<Sidebar.MenuButton data-size="sm">
											<span>{item}</span>
										</Sidebar.MenuButton>
									</Sidebar.MenuItem>
								{/each}
							</Sidebar.Menu>
						</Collapsible.Panel>
					</Sidebar.Group>
				</Collapsible.Root>
			{/each}
		</Sidebar.Content>
	</Sidebar.Root>
	<Sidebar.Inset as="div" class="p-3">
		<div class="flex items-center gap-2">
			<Sidebar.Trigger data-variant="outline" data-size="icon-sm" />
			<span class="text-sm text-muted-foreground">Sidebar is {open ? 'open' : 'closed'}</span>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
