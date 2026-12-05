<script module lang="ts">
	export const meta = {
		title: 'Expandable Order Breakdown',
		description: 'Starts open with defaultOpen and collapses cleanly without layout shift.'
	};
</script>

<script lang="ts">
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="w-full max-w-sm border border-border bg-background p-4">
	<Collapsible.Root defaultOpen>
		<div class="flex items-center justify-between gap-2">
			<span class="text-sm font-medium">Order #8492 · 3 items</span>
			<Collapsible.Trigger class="min-h-7 w-auto px-2 text-xs text-muted-foreground">
				Details
			</Collapsible.Trigger>
		</div>
		<Collapsible.Panel class="mt-3 flex flex-col gap-2 border-t border-border pt-3 text-sm">
			<div class="flex justify-between">
				<span class="text-muted-foreground">Subtotal</span>
				<span class="font-mono">$148.00</span>
			</div>
			<div class="flex justify-between">
				<span class="text-muted-foreground">Shipping</span>
				<span class="font-mono">$12.00</span>
			</div>
			<Separator />
			<div class="flex justify-between font-medium">
				<span>Total</span>
				<span class="font-mono">$160.00</span>
			</div>
		</Collapsible.Panel>
	</Collapsible.Root>
</div>
