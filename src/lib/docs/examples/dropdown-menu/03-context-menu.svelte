<script module lang="ts">
	export const meta = {
		title: 'Context menu',
		description:
			'ContextTrigger opens the same menu at a right-click or long press. Give the area tabindex="0" so Shift+F10 opens it from the keyboard. This replaces shadcn’s separate Context Menu.'
	};
</script>

<script lang="ts">
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
</script>

<DropdownMenu.Root>
	<DropdownMenu.ContextTrigger
		tabindex={0}
		class="flex h-36 w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
	>
		Right-click here
	</DropdownMenu.ContextTrigger>
	<DropdownMenu.Content>
		<DropdownMenu.Item value="back">
			Back
			<DropdownMenu.Shortcut>⌘[</DropdownMenu.Shortcut>
		</DropdownMenu.Item>
		<DropdownMenu.Item value="forward" disabled>
			Forward
			<DropdownMenu.Shortcut>⌘]</DropdownMenu.Shortcut>
		</DropdownMenu.Item>
		<DropdownMenu.Item value="reload">
			Reload
			<DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut>
		</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="inspect">Inspect</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
