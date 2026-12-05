<script lang="ts">
	import * as Drawer from '#lib/components/ui/drawer/index.js';
</script>

<div class="flex flex-wrap gap-2">
	<Drawer.Root side="right">
		<Drawer.Trigger data-variant="outline">Right sheet</Drawer.Trigger>
		<Drawer.Backdrop />
		<Drawer.Content>
			<Drawer.Close data-variant="ghost" data-size="icon-sm" aria-label="Close" />
			<Drawer.Header>
				<Drawer.Title>Workspace filters</Drawer.Title>
				<Drawer.Description>Filter deployments by status or edge region.</Drawer.Description>
			</Drawer.Header>
			<Drawer.Footer class="mt-auto">
				<Drawer.Close data-variant="outline">Cancel</Drawer.Close>
				<Drawer.Close>Apply</Drawer.Close>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
	<Drawer.Root side="bottom">
		<Drawer.Trigger data-variant="secondary">Bottom drawer</Drawer.Trigger>
		<Drawer.Backdrop />
		<Drawer.Content>
			<Drawer.Handle />
			<Drawer.Header>
				<Drawer.Title>Quick actions</Drawer.Title>
				<Drawer.Description>Drag the handle or press Escape to dismiss.</Drawer.Description>
			</Drawer.Header>
			<Drawer.Footer>
				<Drawer.Close>Done</Drawer.Close>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
</div>
