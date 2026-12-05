<script lang="ts">
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-sm items-center gap-4">
	<Skeleton class="h-10 w-10 shrink-0" />
	<div class="flex flex-1 flex-col gap-2">
		<Skeleton class="h-4 w-3/4" />
		<Skeleton class="h-3 w-1/2" />
	</div>
</div>
