<script lang="ts">
	import * as TokenInput from '#lib/components/ui/token-input/index.js';

	const tokenDraft: TokenInput.TokenInputValue = [
		'Explain ',
		{ type: 'file', value: 'src/routes/+page.svelte', label: '+page.svelte' },
		' in 3 bullets'
	];
</script>

<div class="w-full max-w-md">
	<TokenInput.Root defaultValue={tokenDraft}>
		<TokenInput.Editor aria-label="Prompt editor" placeholder="Type a prompt..." />
	</TokenInput.Root>
</div>
