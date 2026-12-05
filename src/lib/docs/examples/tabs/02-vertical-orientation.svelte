<script module lang="ts">
	export const meta = {
		title: 'Vertical Orientation',
		description: 'Set orientation="vertical" for settings sidebars.'
	};
</script>

<script lang="ts">
	import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root orientation="vertical" defaultValue="general" class="w-full max-w-md">
	<Tabs.List aria-label="Account sections">
		<Tabs.Tab value="general">General</Tabs.Tab>
		<Tabs.Tab value="security">Security</Tabs.Tab>
		<Tabs.Tab value="billing">Billing</Tabs.Tab>
		<Tabs.Indicator />
	</Tabs.List>
	<Tabs.Panel value="general">Update your display name, timezone, and language.</Tabs.Panel>
	<Tabs.Panel value="security">
		Manage passkeys, 2FA recovery codes, and active sessions.
	</Tabs.Panel>
	<Tabs.Panel value="billing">View past invoices and update your default card.</Tabs.Panel>
</Tabs.Root>
