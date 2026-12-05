<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Menubar from '#lib/components/ui/menubar/index.js';
</script>

<Menubar.Root aria-label="Application menu">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>File</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>New file</DropdownMenu.Item>
			<DropdownMenu.Item>Save</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>Edit</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>Undo</DropdownMenu.Item>
			<DropdownMenu.Item>Redo</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>View</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>Toggle sidebar</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Menubar.Root>
