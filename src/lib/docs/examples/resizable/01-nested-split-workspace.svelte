<script module lang="ts">
	export const meta = {
		title: 'Nested Split Workspace',
		description: 'Nest a vertical Resizable.Root inside a horizontal panel for IDE layouts.'
	};
</script>

<script lang="ts">
	import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.Root class="h-56 max-w-lg">
	<Resizable.Panel defaultSize={30} class="flex items-center justify-center p-4 text-sm">
		Explorer
	</Resizable.Panel>
	<Resizable.Handle aria-label="Resize explorer" />
	<Resizable.Panel>
		<Resizable.Root orientation="vertical" class="h-full">
			<Resizable.Panel defaultSize={65} class="flex items-center justify-center p-4 text-sm">
				Editor
			</Resizable.Panel>
			<Resizable.Handle aria-label="Resize terminal" />
			<Resizable.Panel
				class="flex items-center justify-center p-4 font-mono text-xs text-muted-foreground"
			>
				Terminal
			</Resizable.Panel>
		</Resizable.Root>
	</Resizable.Panel>
</Resizable.Root>
