<script lang="ts">
	import * as PasswordInput from '#lib/components/ui/password-input/index.js';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import EyeOffIcon from '@lucide/svelte/icons/eye-off';
</script>

<div class="w-full max-w-xs">
	<PasswordInput.Root name="preview-password" data-agent-secret>
		<PasswordInput.Control aria-label="Password" placeholder="Enter secret key" />
		<PasswordInput.Toggle aria-label="Toggle password visibility">
			{#snippet children(state)}
				{#if state.visible}
					<EyeOffIcon aria-hidden="true" />
				{:else}
					<EyeIcon aria-hidden="true" />
				{/if}
			{/snippet}
		</PasswordInput.Toggle>
	</PasswordInput.Root>
</div>
