<script lang="ts">
	import { Label } from '#lib/components/ui/label/index.js';
	import { NativeSelect } from '#lib/components/ui/native-select/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
	<Label for="deploy-region">Deploy region</Label>
	<NativeSelect id="deploy-region" name="region" value="fra1">
		<optgroup label="Americas">
			<option value="iad1">US East (iad1)</option>
			<option value="sfo1">US West (sfo1)</option>
		</optgroup>
		<optgroup label="Europe">
			<option value="fra1">EU Central (fra1)</option>
			<option value="lhr1">London (lhr1)</option>
		</optgroup>
	</NativeSelect>
</div>
