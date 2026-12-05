<script lang="ts">
	interface Row {
		id: string;
		name: string;
		status: 'default' | 'secondary' | 'destructive' | 'outline';
		label: string;
	}

	let { rows }: { rows: Row[] } = $props();

	const badgeMap = {
		default: 'badge-neutral',
		secondary: 'badge-ghost',
		destructive: 'badge-error',
		outline: 'badge-outline'
	};
</script>

<table>
	<tbody>
		{#each rows as row (row.id)}
			<tr>
				<td>{row.name}</td>
				<td><span class={`badge ${badgeMap[row.status]}`}>{row.label}</span></td>
				<td>
					<button type="button" class="btn btn-outline btn-sm uppercase">Inspect</button>
					<button type="button" class="btn btn-error btn-sm">Delete</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
