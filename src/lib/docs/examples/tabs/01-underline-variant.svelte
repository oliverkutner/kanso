<script module lang="ts">
	export const meta = {
		title: 'Underline Variant',
		description: 'Full-width page section tabs via data-variant="underline" on Tabs.List.'
	};
</script>

<script lang="ts">
	import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root defaultValue="overview" class="w-full max-w-md">
	<Tabs.List aria-label="Project sections" data-variant="underline">
		<Tabs.Tab value="overview">Overview</Tabs.Tab>
		<Tabs.Tab value="deployments">Deployments</Tabs.Tab>
		<Tabs.Tab value="domains">Domains</Tabs.Tab>
		<Tabs.Tab value="settings">Settings</Tabs.Tab>
		<Tabs.Indicator />
	</Tabs.List>
	<Tabs.Panel value="overview">Production traffic is normal across 3 regions.</Tabs.Panel>
	<Tabs.Panel value="deployments">Last production build deployed 14 minutes ago.</Tabs.Panel>
	<Tabs.Panel value="domains">acme.com and www.acme.com verified with TLS.</Tabs.Panel>
	<Tabs.Panel value="settings">Environment variables and access policies.</Tabs.Panel>
</Tabs.Root>
