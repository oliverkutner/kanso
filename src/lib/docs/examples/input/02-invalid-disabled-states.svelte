<script module lang="ts">
	export const meta = {
		title: 'Invalid & Disabled States',
		description:
			'Automatic destructive border on aria-invalid="true" and subdued disabled treatment.'
	};
</script>

<script lang="ts">
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<Input.Root aria-invalid="true" defaultValue="invalid-email" aria-label="Invalid email" />
	<Input.Root disabled defaultValue="Read-only workspace ID" aria-label="Disabled input" />
</div>
