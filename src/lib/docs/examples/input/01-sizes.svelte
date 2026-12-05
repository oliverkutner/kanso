<script module lang="ts">
	export const meta = {
		title: 'Sizes',
		description: 'Match sm, default, and lg button heights via data-size.'
	};
</script>

<script lang="ts">
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<Input.Root data-size="sm" placeholder="Small input (32px)" aria-label="Small input" />
	<Input.Root placeholder="Default input (36px)" aria-label="Default input" />
	<Input.Root data-size="lg" placeholder="Large input (40px)" aria-label="Large input" />
</div>
