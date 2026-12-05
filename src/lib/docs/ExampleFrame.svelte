<script lang="ts">
	import type { Example } from './examples.js';
	import CodeBlock from './CodeBlock.svelte';
	import * as Tabs from '#lib/components/ui/tabs/index.js';

	interface Props {
		example: Example;
		/** The page preview gets the taller stage. */
		hero?: boolean;
	}

	let { example, hero = false }: Props = $props();
</script>

<Tabs.Root defaultValue="preview" class="flex flex-col gap-3">
	<Tabs.List data-variant="underline" aria-label="{example.title} preview or code">
		<Tabs.Tab value="preview">Preview</Tabs.Tab>
		<Tabs.Tab value="code">Code</Tabs.Tab>
	</Tabs.List>
	<Tabs.Panel value="preview">
		<div
			class={[
				'flex w-full flex-wrap items-center justify-center-safe gap-4 overflow-x-auto rounded-lg border border-border bg-background p-6 sm:p-10',
				hero ? 'min-h-[280px] sm:min-h-[360px]' : 'min-h-40'
			]}
		>
			<example.component />
		</div>
	</Tabs.Panel>
	<Tabs.Panel value="code">
		<CodeBlock title="{example.id}.svelte" code={example.code} />
	</Tabs.Panel>
</Tabs.Root>
