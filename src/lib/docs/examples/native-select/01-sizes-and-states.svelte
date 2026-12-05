<script module lang="ts">
	export const meta = {
		title: 'Sizes and states',
		description:
			'data-size matches Input and Select.Trigger; aria-invalid and disabled use the shared field styles.'
	};
</script>

<script lang="ts">
	import { NativeSelect } from '#lib/components/ui/native-select/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
	<NativeSelect data-size="sm" aria-label="Small">
		<option>Small</option>
	</NativeSelect>
	<NativeSelect aria-label="Default">
		<option>Default</option>
	</NativeSelect>
	<NativeSelect data-size="lg" aria-label="Large">
		<option>Large</option>
	</NativeSelect>
	<NativeSelect aria-label="Invalid" aria-invalid="true">
		<option>Invalid</option>
	</NativeSelect>
	<NativeSelect aria-label="Disabled" disabled>
		<option>Disabled</option>
	</NativeSelect>
</div>
