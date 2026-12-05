<script module lang="ts">
	export const meta = {
		title: 'Full Width',
		description: 'A utility class is the API: w-full for forms and phone layouts.'
	};
</script>

<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
	<Button class="w-full">Create account</Button>
	<Button data-variant="outline" class="w-full">Sign in with SSO</Button>
</div>
