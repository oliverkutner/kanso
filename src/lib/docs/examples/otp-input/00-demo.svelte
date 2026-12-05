<script lang="ts">
	import * as OTPInput from '#lib/components/ui/otp-input/index.js';
</script>

<OTPInput.Root maxLength={6} aria-label="One-time verification code">
	<OTPInput.Group>
		<OTPInput.Slot index={0} />
		<OTPInput.Slot index={1} />
		<OTPInput.Slot index={2} />
	</OTPInput.Group>
	<OTPInput.Separator>—</OTPInput.Separator>
	<OTPInput.Group>
		<OTPInput.Slot index={3} />
		<OTPInput.Slot index={4} />
		<OTPInput.Slot index={5} />
	</OTPInput.Group>
</OTPInput.Root>
