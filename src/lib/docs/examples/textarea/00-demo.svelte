<script lang="ts">
	import * as Field from '#lib/components/ui/field/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<div class="w-full max-w-sm">
	<Field.Root name="bio">
		<Field.Label>Bio</Field.Label>
		<Textarea placeholder="Tell us a little bit about yourself..." />
		<Field.Description>You can @mention other users and teams.</Field.Description>
	</Field.Root>
</div>
