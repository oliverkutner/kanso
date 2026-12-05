<script module lang="ts">
	export const meta = {
		title: 'Half-Star & Read-Only Display',
		description: 'Uses --rating-fill gradient masks for half-star precision and review averages.'
	};
</script>

<script lang="ts">
	import * as Rating from '#lib/components/ui/rating/index.js';
	import StarIcon from '@lucide/svelte/icons/star';
</script>

<div class="flex flex-col items-center gap-4">
	<div class="flex items-center gap-3">
		<span class="w-28 text-sm text-muted-foreground">Half-star input</span>
		<Rating.Root aria-label="Half-star rating" step={0.5} defaultValue={3.5}>
			<Rating.Item>
				<StarIcon aria-hidden="true" />
			</Rating.Item>
		</Rating.Root>
	</div>
	<div class="flex items-center gap-3">
		<span class="w-28 text-sm text-muted-foreground">Read-only (4.5)</span>
		<Rating.Root aria-label="Average rating 4.5 of 5" readOnly step={0.5} defaultValue={4.5}>
			<Rating.Item>
				<StarIcon aria-hidden="true" />
			</Rating.Item>
		</Rating.Root>
	</div>
</div>
