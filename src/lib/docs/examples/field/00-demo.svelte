<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
</script>

<div class="w-full max-w-sm">
	<Field.Root name="workspace">
		<Field.Label>Workspace slug</Field.Label>
		<Input.Root required placeholder="acme-design" />
		<Field.Description>Lowercase letters and hyphens only.</Field.Description>
		<Field.Error />
	</Field.Root>
</div>
