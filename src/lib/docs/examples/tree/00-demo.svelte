<script lang="ts">
	import * as Tree from '#lib/components/ui/tree/index.js';
	import FileIcon from '@lucide/svelte/icons/file';
	import FolderIcon from '@lucide/svelte/icons/folder';
</script>

<Tree.Root aria-label="Project files" defaultExpanded={['src']} class="max-w-xs">
	<Tree.Item value="src">
		<Tree.ItemLabel>
			<Tree.ItemIndicator />
			<FolderIcon aria-hidden="true" />
			<span>src</span>
		</Tree.ItemLabel>
		<Tree.Group>
			<Tree.Item value="src/routes">
				<Tree.ItemLabel>
					<FileIcon aria-hidden="true" />
					<span>routes/+page.svelte</span>
				</Tree.ItemLabel>
			</Tree.Item>
			<Tree.Item value="src/lib">
				<Tree.ItemLabel>
					<FileIcon aria-hidden="true" />
					<span>lib/utils.ts</span>
				</Tree.ItemLabel>
			</Tree.Item>
		</Tree.Group>
	</Tree.Item>
	<Tree.Item value="package.json">
		<Tree.ItemLabel>
			<FileIcon aria-hidden="true" />
			<span>package.json</span>
		</Tree.ItemLabel>
	</Tree.Item>
</Tree.Root>
