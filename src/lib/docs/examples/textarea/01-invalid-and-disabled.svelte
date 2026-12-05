<script module lang="ts">
	export const meta = {
		title: 'Invalid and disabled',
		description: 'Textarea shares Input\u2019s focus, invalid and disabled styles.'
	};
</script>

<script lang="ts">
	import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<Textarea aria-label="Invalid" aria-invalid="true" value="Too short" />
	<Textarea aria-label="Disabled" disabled placeholder="Comments are closed" />
</div>
