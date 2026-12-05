<script lang="ts">
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
</script>

<Checkbox.Group defaultValue={['updates']} aria-label="Notifications">
	<label class="inline-flex items-center gap-2 text-sm">
		<Checkbox.Root value="updates">
			<Checkbox.Indicator />
		</Checkbox.Root>
		Product updates
	</label>
	<label class="inline-flex items-center gap-2 text-sm">
		<Checkbox.Root value="security">
			<Checkbox.Indicator />
		</Checkbox.Root>
		Security alerts
	</label>
	<label class="inline-flex items-center gap-2 text-sm text-muted-foreground">
		<Checkbox.Root value="marketing" disabled>
			<Checkbox.Indicator />
		</Checkbox.Root>
		Marketing emails (disabled)
	</label>
</Checkbox.Group>
