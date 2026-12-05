<script lang="ts">
	import Button from './Button.svelte';
	import Badge from './Badge.svelte';

	interface Row {
		id: string;
		name: string;
		status: 'default' | 'secondary' | 'destructive' | 'outline';
		label: string;
	}

	let { rows }: { rows: Row[] } = $props();
</script>

<table>
	<tbody>
		{#each rows as row (row.id)}
			<tr>
				<td>{row.name}</td>
				<td><Badge variant={row.status}>{row.label}</Badge></td>
				<td>
					<Button variant="outline" size="sm" class="uppercase">Inspect</Button>
					<Button variant="destructive" size="sm">Delete</Button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
