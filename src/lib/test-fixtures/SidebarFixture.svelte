<script lang="ts">
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import FolderIcon from '@lucide/svelte/icons/folder';

	interface Props {
		open?: boolean;
		cookieName?: string | false;
	}

	let { open = $bindable(true), cookieName = false }: Props = $props();
</script>

<Sidebar.Provider bind:open {cookieName} class="h-96 min-h-0">
	<Sidebar.Root collapsible="icon" label="Fixture sidebar">
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.Menu>
					<Sidebar.MenuItem>
						<Sidebar.MenuButton tooltip="Projects">
							<FolderIcon aria-hidden="true" />
							<span>Projects</span>
						</Sidebar.MenuButton>
						<Sidebar.MenuAction showOnHover aria-label="More for Projects">…</Sidebar.MenuAction>
						<Sidebar.MenuBadge>4</Sidebar.MenuBadge>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Rail />
	</Sidebar.Root>
	<Sidebar.Inset as="div"><Sidebar.Trigger /></Sidebar.Inset>
</Sidebar.Provider>
