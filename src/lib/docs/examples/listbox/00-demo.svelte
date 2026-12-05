<script lang="ts">
	import * as Listbox from '#lib/components/ui/listbox/index.js';
</script>

<div class="w-full max-w-xs">
	<Listbox.Root aria-label="Regions" defaultValue="iad">
		<Listbox.Item value="iad">
			US East (iad1)
			<Listbox.ItemIndicator />
		</Listbox.Item>
		<Listbox.Item value="fra">
			EU Central (fra1)
			<Listbox.ItemIndicator />
		</Listbox.Item>
		<Listbox.Item value="hnd">
			Asia Pacific (hnd1)
			<Listbox.ItemIndicator />
		</Listbox.Item>
	</Listbox.Root>
</div>
