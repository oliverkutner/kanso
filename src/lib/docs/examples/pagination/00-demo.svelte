<script lang="ts">
	import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root aria-label="Preview pages" pageCount={10} defaultPage={2}>
	<Pagination.List>
		{#snippet children({ items })}
			<Pagination.Item>
				<Pagination.Previous>Previous</Pagination.Previous>
			</Pagination.Item>
			{#each items as item (item)}
				<Pagination.Item>
					{#if typeof item === 'number'}
						<Pagination.Link page={item} />
					{:else}
						<Pagination.Ellipsis />
					{/if}
				</Pagination.Item>
			{/each}
			<Pagination.Item>
				<Pagination.Next>Next</Pagination.Next>
			</Pagination.Item>
		{/snippet}
	</Pagination.List>
</Pagination.Root>
