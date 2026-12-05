<script module lang="ts">
	export const meta = {
		title: 'Selection',
		description:
			'Click or press Enter to select a file; arrow keys move, Right and Left open and close folders.'
	};
</script>

<script lang="ts">
	import * as Tree from '#lib/components/ui/tree/index.js';
</script>

<Tree.Root
	aria-label="Changed files"
	defaultExpanded={['src', 'src/lib']}
	defaultValue="src/lib/form.ts"
	class="max-w-xs"
>
	<Tree.Item value="src">
		<Tree.ItemLabel><Tree.ItemIndicator /><span>src</span></Tree.ItemLabel>
		<Tree.Group>
			<Tree.Item value="src/lib">
				<Tree.ItemLabel><Tree.ItemIndicator /><span>lib</span></Tree.ItemLabel>
				<Tree.Group>
					<Tree.Item value="src/lib/form.ts"><Tree.ItemLabel>form.ts</Tree.ItemLabel></Tree.Item>
					<Tree.Item value="src/lib/utils.ts"><Tree.ItemLabel>utils.ts</Tree.ItemLabel></Tree.Item>
				</Tree.Group>
			</Tree.Item>
			<Tree.Item value="src/app.html"><Tree.ItemLabel>app.html</Tree.ItemLabel></Tree.Item>
		</Tree.Group>
	</Tree.Item>
	<Tree.Item value="package.json"><Tree.ItemLabel>package.json</Tree.ItemLabel></Tree.Item>
</Tree.Root>
