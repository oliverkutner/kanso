<script lang="ts">
	import * as TriggerMenu from '#lib/components/ui/trigger-menu/index.js';
</script>

<div class="w-full max-w-md">
	<TriggerMenu.Root triggers={[{ char: '@' }]}>
		<TriggerMenu.Input aria-label="Message" placeholder="Type @ to mention someone..." />
		<TriggerMenu.Content>
			<TriggerMenu.Empty>No matches.</TriggerMenu.Empty>
			<TriggerMenu.List>
				<TriggerMenu.Item value="ada" label="Ada Lovelace">Ada Lovelace</TriggerMenu.Item>
				<TriggerMenu.Item value="grace" label="Grace Hopper">Grace Hopper</TriggerMenu.Item>
				<TriggerMenu.Item value="alan" label="Alan Turing">Alan Turing</TriggerMenu.Item>
			</TriggerMenu.List>
		</TriggerMenu.Content>
	</TriggerMenu.Root>
</div>
