<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';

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
				<td><Badge data-variant={row.status}>{row.label}</Badge></td>
				<td>
					<Button data-variant="outline" data-size="sm" class="uppercase">Inspect</Button>
					<Button data-variant="destructive" data-size="sm">Delete</Button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
