<script module lang="ts">
	export const meta = {
		title: '4-Digit PIN',
		description: 'Set length={4} without a separator for compact passcodes.'
	};
</script>

<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import * as OTPInput from '#lib/components/ui/otp-input/index.js';
</script>

<div class="flex flex-col items-center gap-2">
	<Label>4-digit security PIN</Label>
	<OTPInput.Root length={4} aria-label="4-digit PIN">
		<OTPInput.Group>
			{#each [0, 1, 2, 3] as index (index)}
				<OTPInput.Slot {index} />
			{/each}
		</OTPInput.Group>
	</OTPInput.Root>
</div>
