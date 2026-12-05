<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Empty from '#lib/components/ui/empty/index.js';
	import FolderOpenIcon from '@lucide/svelte/icons/folder-open';
</script>

<Empty.Root class="max-w-md">
	<Empty.Header>
		<Empty.Media data-variant="icon">
			<FolderOpenIcon aria-hidden="true" />
		</Empty.Media>
		<Empty.Title>No projects yet</Empty.Title>
		<Empty.Description>
			Get started by creating your first project or importing an existing repository.
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button data-size="sm">Create project</Button>
		<Button data-variant="outline" data-size="sm">Import repo</Button>
	</Empty.Content>
</Empty.Root>
