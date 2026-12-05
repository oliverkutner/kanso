<script module lang="ts">
	export const meta = {
		title: 'Floating, Right Side',
		description:
			'data-variant="floating" detaches the column; side="right" docks it on the other edge (and opens the phone drawer from the right).'
	};
</script>

<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import GitBranchIcon from '@lucide/svelte/icons/git-branch';
	import UsersIcon from '@lucide/svelte/icons/users';
</script>

<Sidebar.Provider
	cookieName={false}
	keyboardShortcut={false}
	class="h-80 min-h-0 overflow-hidden border border-border"
>
	<Sidebar.Inset as="div" class="p-3">
		<div class="flex items-center justify-end gap-2">
			<span class="text-sm text-muted-foreground">Details</span>
			<Sidebar.Trigger />
		</div>
	</Sidebar.Inset>
	<Sidebar.Root side="right" collapsible="icon" data-variant="floating" label="Details">
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Repository</Sidebar.GroupLabel>
				<Sidebar.Menu>
					<Sidebar.MenuItem>
						<Sidebar.MenuButton isActive>
							<FolderIcon aria-hidden="true" />
							<span>Files</span>
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
					<Sidebar.MenuItem>
						<Sidebar.MenuButton>
							<GitBranchIcon aria-hidden="true" />
							<span>Branches</span>
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
					<Sidebar.MenuItem>
						<Sidebar.MenuButton data-variant="outline">
							<UsersIcon aria-hidden="true" />
							<span>Contributors</span>
						</Sidebar.MenuButton>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
