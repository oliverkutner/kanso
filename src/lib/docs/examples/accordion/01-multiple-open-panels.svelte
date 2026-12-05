<script module lang="ts">
	export const meta = {
		title: 'Multiple Open Panels',
		description: 'Pass multiple so users can compare answers side by side.'
	};
</script>

<script lang="ts">
	import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root
	multiple
	defaultValue={['shipping', 'returns']}
	aria-label="Store policy"
	class="w-full max-w-md"
>
	<Accordion.Item value="shipping">
		<Accordion.Header>
			<Accordion.Trigger>How long does international shipping take?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			Standard international orders arrive within 5–9 business days with full door-to-door tracking.
		</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="returns">
		<Accordion.Header>
			<Accordion.Trigger>What is your 30-day return policy?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			Unused items in original packaging can be returned within 30 days for a full refund.
		</Accordion.Panel>
	</Accordion.Item>
	<Accordion.Item value="warranty">
		<Accordion.Header>
			<Accordion.Trigger>Is a hardware warranty included?</Accordion.Trigger>
		</Accordion.Header>
		<Accordion.Panel>
			Every order includes a 2-year replacement warranty covering manufacturing defects.
		</Accordion.Panel>
	</Accordion.Item>
</Accordion.Root>
