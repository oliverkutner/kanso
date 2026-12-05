<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex items-center gap-3">
	<Avatar.Root data-size="sm" role="img" aria-label="Ada Lovelace">
		<Avatar.Fallback>AL</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root role="img" aria-label="Ken Thompson">
		<Avatar.Fallback>KT</Avatar.Fallback>
	</Avatar.Root>
	<Avatar.Root data-size="lg" role="img" aria-label="Grace Hopper">
		<Avatar.Fallback>GH</Avatar.Fallback>
	</Avatar.Root>
</div>
