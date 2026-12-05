<script lang="ts">
	import * as Table from '#lib/components/ui/table/index.js';
</script>

<div class="w-full max-w-lg">
	<Table.Root>
		<Table.Caption>A list of your recent invoices.</Table.Caption>
		<Table.Header>
			<Table.Row>
				<Table.Head>Invoice</Table.Head>
				<Table.Head>Status</Table.Head>
				<Table.Head>Method</Table.Head>
				<Table.Head class="text-right">Amount</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			<Table.Row>
				<Table.Cell class="font-mono text-xs font-medium">INV-001</Table.Cell>
				<Table.Cell>Paid</Table.Cell>
				<Table.Cell>Credit Card</Table.Cell>
				<Table.Cell class="text-right font-mono">$250.00</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-mono text-xs font-medium">INV-002</Table.Cell>
				<Table.Cell>Pending</Table.Cell>
				<Table.Cell>Bank Transfer</Table.Cell>
				<Table.Cell class="text-right font-mono">$150.00</Table.Cell>
			</Table.Row>
			<Table.Row>
				<Table.Cell class="font-mono text-xs font-medium">INV-003</Table.Cell>
				<Table.Cell>Paid</Table.Cell>
				<Table.Cell>Credit Card</Table.Cell>
				<Table.Cell class="text-right font-mono">$350.00</Table.Cell>
			</Table.Row>
		</Table.Body>
	</Table.Root>
</div>
