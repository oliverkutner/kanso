<script module lang="ts">
	export const meta = {
		title: 'With a checkbox',
		description: 'Wrapping the control in Label makes the whole row clickable.'
	};
</script>

<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
</script>

<Label class="flex items-center gap-2.5">
	<Checkbox.Root>
		<Checkbox.Indicator />
	</Checkbox.Root>
	Accept terms and conditions
</Label>
