<script module lang="ts">
	export const meta = {
		title: 'Multiple',
		description:
			'With multiple, the value is an array. Arrow keys move focus; Space toggles the focused option.'
	};
</script>

<script lang="ts">
	import * as Listbox from '#lib/components/ui/listbox/index.js';
</script>

<div class="w-full max-w-xs">
	<Listbox.Root aria-label="Notifications" multiple defaultValue={['mentions', 'deploys']}>
		{#each [['mentions', 'Mentions'], ['deploys', 'Deployments'], ['comments', 'Comments'], ['billing', 'Billing']] as [value, label] (value)}
			<Listbox.Item {value}>
				{label}
				<Listbox.ItemIndicator />
			</Listbox.Item>
		{/each}
	</Listbox.Root>
</div>
