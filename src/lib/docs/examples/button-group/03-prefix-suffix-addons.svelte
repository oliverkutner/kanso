<script module lang="ts">
	export const meta = {
		title: 'Prefix & Suffix Addons',
		description: 'Pair ButtonGroup.Text on either side of an input for domains or currencies.'
	};
</script>

<script lang="ts">
	import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<ButtonGroup.Root aria-label="Custom domain" class="w-full max-w-sm">
	<ButtonGroup.Text>https://</ButtonGroup.Text>
	<Input.Root placeholder="acme" aria-label="Subdomain" />
	<ButtonGroup.Text>.example.com</ButtonGroup.Text>
</ButtonGroup.Root>
