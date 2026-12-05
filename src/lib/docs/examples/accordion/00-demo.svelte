<script lang="ts">
	import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root defaultValue={['password']} aria-label="Account FAQ" class="w-full max-w-md">
	<Accordion.Item value="password">
		<Accordion.Header>
			<Accordion.Trigger>How do I reset my password?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			Select “Forgot password” on the sign-in screen and we will email a one-time reset link valid
			for 15 minutes.
		</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="billing">
		<Accordion.Header>
			<Accordion.Trigger>Can I change my plan at any time?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			Yes. Upgrades apply immediately and unused time on your previous billing cycle is prorated
			automatically.
		</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="seats">
		<Accordion.Header>
			<Accordion.Trigger>How does team seat billing work?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			You are only billed for active members. Removing a seat credits the remaining days toward your
			next invoice.
		</Accordion.Panel>
	</Accordion.Item>
</Accordion.Root>
