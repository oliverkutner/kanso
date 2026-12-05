<script module lang="ts">
	export const meta = {
		title: 'Left Navigation Sheet',
		description: 'Anchor drawers to top, right, bottom, or left via the side prop.'
	};
</script>

<script lang="ts">
	import * as Drawer from '#lib/components/ui/drawer/index.js';
</script>

<Drawer.Root side="left">
	<Drawer.Trigger data-variant="outline">Left navigation</Drawer.Trigger>
	<Drawer.Backdrop />
	<Drawer.Content>
		<div class="flex flex-col gap-1">
			<Drawer.Title>Acme Workspace</Drawer.Title>
			<Drawer.Description>Switch projects or jump to settings.</Drawer.Description>
		</div>
		<nav class="flex flex-col gap-1 text-sm">
			<span class="bg-accent px-3 py-2 font-medium">Overview</span>
			<span class="px-3 py-2 text-muted-foreground">Customers</span>
			<span class="px-3 py-2 text-muted-foreground">Invoices</span>
			<span class="px-3 py-2 text-muted-foreground">Team settings</span>
		</nav>
		<div class="mt-auto flex justify-end">
			<Drawer.Close data-variant="outline">Close</Drawer.Close>
		</div>
	</Drawer.Content>
</Drawer.Root>
