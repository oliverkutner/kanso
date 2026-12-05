<script lang="ts">
	import * as Input from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
	<Popover.Trigger data-variant="outline">Dimensions</Popover.Trigger>
	<Popover.Content class="w-72">
		<div class="flex flex-col gap-1">
			<Popover.Title>Dimensions</Popover.Title>
			<Popover.Description>Set the dimensions for the selected layer.</Popover.Description>
		</div>
		<div class="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-sm">
			<Label for="pop-width">Width</Label>
			<Input.Root id="pop-width" data-size="sm" defaultValue="100%" />
			<Label for="pop-max-w">Max. width</Label>
			<Input.Root id="pop-max-w" data-size="sm" defaultValue="300px" />
			<Label for="pop-height">Height</Label>
			<Input.Root id="pop-height" data-size="sm" defaultValue="25px" />
		</div>
	</Popover.Content>
</Popover.Root>
