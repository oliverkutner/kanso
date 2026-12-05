<script module lang="ts">
	export const meta = {
		title: 'Compact',
		description:
			'Steps draw their own chevrons. Drop the text for icon-only steps and keep an aria-label. Passing an svg replaces the chevron.'
	};
</script>

<script lang="ts">
	import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root aria-label="Results pages" pageCount={20} defaultPage={10} siblingCount={0}>
	<Pagination.List>
		{#snippet children({ items })}
			<Pagination.Item><Pagination.First aria-label="First page" /></Pagination.Item>
			<Pagination.Item><Pagination.Previous aria-label="Previous page" /></Pagination.Item>
			{#each items as item (item)}
				<Pagination.Item>
					{#if typeof item === 'number'}
						<Pagination.Link page={item} />
					{:else}
						<Pagination.Ellipsis />
					{/if}
				</Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Next aria-label="Next page" /></Pagination.Item>
			<Pagination.Item><Pagination.Last aria-label="Last page" /></Pagination.Item>
		{/snippet}
	</Pagination.List>
</Pagination.Root>
