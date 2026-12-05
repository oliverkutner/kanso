<script lang="ts">
	import * as Autocomplete from '#lib/components/ui/autocomplete/index.js';
</script>

<div class="w-full max-w-xs">
	<Autocomplete.Root>
		<Autocomplete.Label>City</Autocomplete.Label>
		<Autocomplete.Input placeholder="Type a city..." />
		<Autocomplete.Content>
			<Autocomplete.Empty>No matching cities.</Autocomplete.Empty>
			<Autocomplete.List>
				<Autocomplete.Item value="Kyoto">Kyoto</Autocomplete.Item>
				<Autocomplete.Item value="Tokyo">Tokyo</Autocomplete.Item>
				<Autocomplete.Item value="Zurich">Zurich</Autocomplete.Item>
				<Autocomplete.Item value="San Francisco">San Francisco</Autocomplete.Item>
			</Autocomplete.List>
		</Autocomplete.Content>
	</Autocomplete.Root>
</div>
