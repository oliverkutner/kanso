<script lang="ts">
	import * as Input from '#lib/components/ui/input/index.js';
	import XIcon from '@lucide/svelte/icons/x';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
	<Input.Root type="email" aria-label="Email address" placeholder="alex@acme.com" />
	<Input.Group>
		<span>https://</span>
		<Input.Root aria-label="Custom domain" defaultValue="app.acme.com" />
		<Input.Clear aria-label="Clear domain">
			<XIcon class="h-3.5 w-3.5" aria-hidden="true" />
		</Input.Clear>
	</Input.Group>
</div>
