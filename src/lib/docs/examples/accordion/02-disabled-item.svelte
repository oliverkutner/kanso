<script module lang="ts">
	export const meta = {
		title: 'Disabled Item',
		description: 'A disabled item stays in the tab order, so people can still find it.'
	};
</script>

<script lang="ts">
	import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root aria-label="Workspace settings" class="w-full max-w-md">
	<Accordion.Item value="general">
		<Accordion.Header>
			<Accordion.Trigger>General</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>Workspace name, URL and default time zone.</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="sso" disabled>
		<Accordion.Header>
			<Accordion.Trigger>Single sign-on (Enterprise plan)</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>SAML and SCIM settings.</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="danger">
		<Accordion.Header>
			<Accordion.Trigger>Danger zone</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>Transfer ownership or delete this workspace.</Accordion.Panel>
	</Accordion.Item>
</Accordion.Root>
