<script module lang="ts">
	export const meta = {
		title: 'Sizes',
		description: 'Small, default and large, set with data-size.'
	};
</script>

<script lang="ts">
	import * as Toggle from '#lib/components/ui/toggle/index.js';
</script>

<Toggle.Root data-variant="outline" data-size="sm" defaultPressed>Small</Toggle.Root>
<Toggle.Root data-variant="outline" defaultPressed>Default</Toggle.Root>
<Toggle.Root data-variant="outline" data-size="lg" defaultPressed>Large</Toggle.Root>
