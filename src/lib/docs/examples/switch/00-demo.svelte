<script lang="ts">
	import * as Switch from '#lib/components/ui/switch/index.js';
</script>

<div class="flex flex-col gap-3">
	<label class="inline-flex items-center gap-2.5 text-sm">
		<Switch.Root defaultChecked>
			<Switch.Thumb />
		</Switch.Root>
		Airplane mode
	</label>
	<label class="inline-flex items-center gap-2.5 text-sm">
		<Switch.Root>
			<Switch.Thumb />
		</Switch.Root>
		Automatic updates
	</label>
</div>
