<script lang="ts">
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
</script>

<div class="w-full max-w-sm">
	<Collapsible.Root class="flex flex-col gap-2">
		<div class="flex items-center justify-between gap-4 px-1">
			<h4 class="text-sm font-medium">@ada starred 3 repositories</h4>
			<Collapsible.Trigger
				aria-label="Toggle starred repositories"
				class="inline-flex h-8 w-8 items-center justify-center border border-border bg-background p-0 hover:bg-accent"
			>
				<ChevronsUpDownIcon class="h-4 w-4" aria-hidden="true" />
			</Collapsible.Trigger>
		</div>
		<div class="border border-border bg-card px-3.5 py-2.5 font-mono text-xs">
			@acme/design-tokens
		</div>
		<Collapsible.Panel class="flex flex-col gap-2">
			<div class="border border-border bg-card px-3.5 py-2.5 font-mono text-xs">
				@acme/svelte-primitives
			</div>
			<div class="border border-border bg-card px-3.5 py-2.5 font-mono text-xs">
				@acme/edge-router
			</div>
		</Collapsible.Panel>
	</Collapsible.Root>
</div>
