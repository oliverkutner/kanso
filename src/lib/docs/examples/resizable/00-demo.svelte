<script lang="ts">
	import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.Root class="h-36 max-w-md">
	<Resizable.Panel defaultSize={35} class="flex items-center justify-center p-4 text-sm">
		Sidebar
	</Resizable.Panel>
	<Resizable.Handle aria-label="Resize panels" />
	<Resizable.Panel class="flex items-center justify-center p-4 text-sm text-muted-foreground">
		Workspace
	</Resizable.Panel>
</Resizable.Root>
