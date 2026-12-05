<script module lang="ts">
	export const meta = {
		title: 'Search with no results',
		description: 'A compact empty state without media, for filtered lists and tables.'
	};
</script>

<script lang="ts">
	import * as Empty from '#lib/components/ui/empty/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<Empty.Root class="w-full max-w-md">
	<Empty.Header>
		<Empty.Title>No results for “invoice 2019”</Empty.Title>
		<Empty.Description>Try a shorter query or clear the filters.</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button data-variant="outline" data-size="sm">Clear filters</Button>
	</Empty.Content>
</Empty.Root>
