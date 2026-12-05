<script lang="ts">
	import { Tabs as TabsPrimitive, Switch as SwitchPrimitive, Select as SelectPrimitive } from 'bits-ui';
	import Button from './Button.svelte';
	import Badge from './Badge.svelte';
	import DialogDemo from './DialogDemo.svelte';
	import { cn } from './utils.js';

	const regions = [
		{ value: 'iad', label: 'US East (iad1)' },
		{ value: 'fra', label: 'EU Central (fra1)' },
		{ value: 'hnd', label: 'Asia Pacific (hnd1)' }
	];

	let tab = $state('overview');
	let enabled = $state(true);
	let region = $state('iad');
</script>

<div class="flex flex-col gap-4 p-4">
	<div class="flex items-center gap-2">
		<Badge variant="outline">Production</Badge>
		<Button variant="default" size="sm" class="uppercase">Deploy</Button>
		<Button variant="outline" size="sm">Preview</Button>
		<DialogDemo
			triggerLabel="Settings"
			title="Project settings"
			description="Configure deployment preferences."
		/>
	</div>

	<label class="inline-flex items-center gap-3 text-sm">
		<span>Auto-deploy</span>
		<SwitchPrimitive.Root
			bind:checked={enabled}
			class={cn(
				'peer inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input'
			)}
		>
			<SwitchPrimitive.Thumb
				class={cn(
					'pointer-events-none block size-4 rounded-full bg-background ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0'
				)}
			/>
		</SwitchPrimitive.Root>
	</label>

	<SelectPrimitive.Root type="single" bind:value={region}>
		<SelectPrimitive.Trigger
			aria-label="Region"
			class={cn(
				'flex h-9 w-56 items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs'
			)}
		>
			{regions.find((r) => r.value === region)?.label ?? 'Select region'}
		</SelectPrimitive.Trigger>
		<SelectPrimitive.Portal>
			<SelectPrimitive.Content
				class={cn(
					'z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md'
				)}
			>
				{#each regions as item (item.value)}
					<SelectPrimitive.Item
						value={item.value}
						label={item.label}
						class={cn(
							'relative flex w-full cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground'
						)}
					>
						{item.label}
					</SelectPrimitive.Item>
				{/each}
			</SelectPrimitive.Content>
		</SelectPrimitive.Portal>
	</SelectPrimitive.Root>

	<TabsPrimitive.Root bind:value={tab} class="flex flex-col gap-2">
		<TabsPrimitive.List
			class={cn(
				'inline-flex h-9 w-fit items-center justify-center rounded-lg bg-muted p-[3px] text-muted-foreground'
			)}
		>
			<TabsPrimitive.Trigger
				value="overview"
				class={cn(
					'inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] data-[state=active]:bg-background data-[state=active]:shadow-sm'
				)}
			>
				Overview
			</TabsPrimitive.Trigger>
			<TabsPrimitive.Trigger
				value="logs"
				class={cn(
					'inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] data-[state=active]:bg-background data-[state=active]:shadow-sm'
				)}
			>
				Logs
			</TabsPrimitive.Trigger>
		</TabsPrimitive.List>
		<TabsPrimitive.Content value="overview" class="text-sm">Overview panel</TabsPrimitive.Content>
		<TabsPrimitive.Content value="logs" class="text-sm">Logs panel</TabsPrimitive.Content>
	</TabsPrimitive.Root>
</div>
