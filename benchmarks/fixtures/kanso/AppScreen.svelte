<script lang="ts">
	import { Button } from '#lib/components/ui/button/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';
	import * as Select from '#lib/components/ui/select/index.js';

	const regions = [
		{ value: 'iad', label: 'US East (iad1)' },
		{ value: 'fra', label: 'EU Central (fra1)' },
		{ value: 'hnd', label: 'Asia Pacific (hnd1)' }
	];

	let tab = $state<string | null>('overview');
	let enabled = $state(true);
	let region = $state<string | null>('iad');
</script>

<div class="flex flex-col gap-4 p-4">
	<div class="flex items-center gap-2">
		<Badge data-variant="outline">Production</Badge>
		<Button data-size="sm" class="uppercase">Deploy</Button>
		<Button data-variant="outline" data-size="sm">Preview</Button>
		<Dialog.Root>
			<Dialog.Trigger data-variant="outline" data-size="sm">Settings</Dialog.Trigger>
			<Dialog.Backdrop />
			<Dialog.Content>
				<div class="flex flex-col gap-1.5">
					<Dialog.Title>Project settings</Dialog.Title>
					<Dialog.Description>Configure deployment preferences.</Dialog.Description>
				</div>
				<div class="flex justify-end">
					<Dialog.Close>Done</Dialog.Close>
				</div>
			</Dialog.Content>
		</Dialog.Root>
	</div>

	<label class="inline-flex items-center gap-3 text-sm">
		<span>Auto-deploy</span>
		<Switch.Root bind:checked={enabled}><Switch.Thumb /></Switch.Root>
	</label>

	<Select.Root items={regions} bind:value={region}>
		<Select.Trigger aria-label="Region" class="w-56">
			<Select.Value placeholder="Select region" />
		</Select.Trigger>
		<Select.Content />
	</Select.Root>

	<Tabs.Root bind:value={tab}>
		<Tabs.List aria-label="Sections">
			<Tabs.Tab value="overview">Overview</Tabs.Tab>
			<Tabs.Tab value="logs">Logs</Tabs.Tab>
			<Tabs.Indicator />
		</Tabs.List>
		<Tabs.Panel value="overview" class="text-sm">Overview panel</Tabs.Panel>
		<Tabs.Panel value="logs" class="text-sm">Logs panel</Tabs.Panel>
	</Tabs.Root>
</div>
