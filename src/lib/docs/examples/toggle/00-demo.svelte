<script lang="ts">
	import * as Toggle from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center gap-3">
	<Toggle.Root data-variant="outline" defaultPressed>Bold</Toggle.Root>
	<Toggle.Group defaultValue={['left']} aria-label="Text alignment">
		<Toggle.Root value="left" data-variant="outline">Left</Toggle.Root>
		<Toggle.Root value="center" data-variant="outline">Center</Toggle.Root>
		<Toggle.Root value="right" data-variant="outline">Right</Toggle.Root>
	</Toggle.Group>
</div>
