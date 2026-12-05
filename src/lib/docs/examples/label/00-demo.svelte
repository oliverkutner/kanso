<script lang="ts">
	import * as Input from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-1.5">
	<Label for="preview-email">Work email</Label>
	<Input.Root id="preview-email" type="email" placeholder="alex@acme.com" />
</div>
