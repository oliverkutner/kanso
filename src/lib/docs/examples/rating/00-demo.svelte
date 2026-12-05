<script lang="ts">
	import * as Rating from '#lib/components/ui/rating/index.js';
	import StarIcon from '@lucide/svelte/icons/star';
</script>

<Rating.Root aria-label="Product rating" defaultValue={4}>
	<Rating.Item>
		<StarIcon aria-hidden="true" />
	</Rating.Item>
</Rating.Root>
