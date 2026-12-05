<script module lang="ts">
	export const meta = {
		title: 'Validation messages',
		description:
			'Native constraints plus Field.Error with match for your own wording. Errors show after the first submit.'
	};
</script>

<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<form class="flex w-full max-w-sm flex-col gap-4" onsubmit={(event) => event.preventDefault()}>
	<Field.Root name="email">
		<Field.Label>Email</Field.Label>
		<Input.Root type="email" required placeholder="alex@acme.com" />
		<Field.Error match="valueMissing">Enter your email address.</Field.Error>
		<Field.Error match="typeMismatch">Enter an address like alex@acme.com.</Field.Error>
	</Field.Root>
	<Button type="submit" class="self-start">Subscribe</Button>
</form>
