<script module lang="ts">
	export const meta = {
		title: 'Submenus and Shortcuts',
		description:
			'Each menu is a DropdownMenu, so Sub, Shortcut and Separator all work inside a Menubar.'
	};
</script>

<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Menubar from '#lib/components/ui/menubar/index.js';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

<Menubar.Root aria-label="Editor menu">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>File</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>
				New file <DropdownMenu.Shortcut>⌘N</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item>Open… <DropdownMenu.Shortcut>⌘O</DropdownMenu.Shortcut></DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					Share
					<ChevronRightIcon aria-hidden="true" />
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item>Copy link</DropdownMenu.Item>
					<DropdownMenu.Item>Email</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>
				Print… <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>Edit</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>Undo <DropdownMenu.Shortcut>⌘Z</DropdownMenu.Shortcut></DropdownMenu.Item>
			<DropdownMenu.Item>Redo <DropdownMenu.Shortcut>⇧⌘Z</DropdownMenu.Shortcut></DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					Find
					<ChevronRightIcon aria-hidden="true" />
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item>
						Find… <DropdownMenu.Shortcut>⌘F</DropdownMenu.Shortcut>
					</DropdownMenu.Item>
					<DropdownMenu.Item>Replace…</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Menubar.Root>
