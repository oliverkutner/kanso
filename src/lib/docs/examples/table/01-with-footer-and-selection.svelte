<script module lang="ts">
	export const meta = {
		title: 'Footer and selected row',
		description: 'Table.Footer for totals; data-state="selected" highlights a row.'
	};
</script>

<script lang="ts">
	import * as Table from '#lib/components/ui/table/index.js';
</script>

<div class="w-full max-w-lg">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>Project</Table.Head>
				<Table.Head>Region</Table.Head>
				<Table.Head class="text-right">Requests</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell>web</Table.Cell>
				<Table.Cell>iad1</Table.Cell>
				<Table.Cell class="text-right tabular-nums">1,204,551</Table.Cell>
			</Table.Row>
			<Table.Row data-state="selected">
				<Table.Cell>api</Table.Cell>
				<Table.Cell>fra1</Table.Cell>
				<Table.Cell class="text-right tabular-nums">889,012</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell>docs</Table.Cell>
				<Table.Cell>sfo1</Table.Cell>
				<Table.Cell class="text-right tabular-nums">74,430</Table.Cell>
			</Table.Row>
		</Table.Body>
		<Table.Footer>
			<Table.Row>
				<Table.Cell colspan={2}>Total</Table.Cell>
				<Table.Cell class="text-right tabular-nums">2,167,993</Table.Cell>
			</Table.Row>
		</Table.Footer>
	</Table.Root>
</div>
