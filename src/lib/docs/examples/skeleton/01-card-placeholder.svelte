<script module lang="ts">
	export const meta = {
		title: 'Card placeholder',
		description: 'Match the final layout so nothing jumps when content arrives.'
	};
</script>

<script lang="ts">
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border p-5">
	<Skeleton class="aspect-video w-full" />
	<div class="flex flex-col gap-2">
		<Skeleton class="h-4 w-2/3" />
		<Skeleton class="h-3 w-full" />
		<Skeleton class="h-3 w-5/6" />
	</div>
</div>
