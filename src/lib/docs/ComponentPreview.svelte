<script lang="ts">
	import * as Accordion from '#lib/components/ui/accordion/index.js';
	import * as Alert from '#lib/components/ui/alert/index.js';
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Checkbox from '#lib/components/ui/checkbox/index.js';
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import * as Input from '#lib/components/ui/input/index.js';
	import { Kbd } from '#lib/components/ui/kbd/index.js';
	import * as Popover from '#lib/components/ui/popover/index.js';
	import * as Progress from '#lib/components/ui/progress/index.js';
	import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
	import * as Select from '#lib/components/ui/select/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { Skeleton } from '#lib/components/ui/skeleton/index.js';
	import * as Slider from '#lib/components/ui/slider/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	import * as Switch from '#lib/components/ui/switch/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import * as Tabs from '#lib/components/ui/tabs/index.js';
	import { Textarea } from '#lib/components/ui/textarea/index.js';
	import * as Toast from '#lib/components/ui/toast/index.js';
	import * as Toggle from '#lib/components/ui/toggle/index.js';
	import * as Tooltip from '#lib/components/ui/tooltip/index.js';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import XIcon from '@lucide/svelte/icons/x';

	interface Props {
		slug: string;
	}

	let { slug }: Props = $props();

	let progressValue = $state(66);

	const roleItems = [
		{ value: 'viewer', label: 'Viewer' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'admin', label: 'Admin' }
	];
</script>

{#if slug === 'accordion'}
	<Accordion.Root defaultValue={['css']} aria-label="FAQ" class="w-full max-w-md">
		<Accordion.Item value="css">
			<Accordion.Header>
				<Accordion.Trigger>Why CSS-first in @layer components?</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Panel>
				Tailwind v4 utilities automatically override @layer components with zero tailwind-merge
				runtime.
			</Accordion.Panel>
		</Accordion.Item>
		<Accordion.Item value="agents">
			<Accordion.Header>
				<Accordion.Trigger>How does AI readiness work?</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Panel>
				Every interactive primitive is backed by @ui-sdk/svelte and discoverable through
				createAgent() and WebMCP.
			</Accordion.Panel>
		</Accordion.Item>
	</Accordion.Root>
{:else if slug === 'alert'}
	<div class="flex w-full max-w-md flex-col gap-3">
		<Alert.Root>
			<Alert.Title>Zero corner radius active</Alert.Title>
			<Alert.Description>
				Switch the radius dial in the header to preview 4px or 8px.
			</Alert.Description>
		</Alert.Root>
		<Alert.Root data-variant="destructive">
			<Alert.Title>Build blocked</Alert.Title>
			<Alert.Description>Missing required environment token in production.</Alert.Description>
		</Alert.Root>
	</div>
{:else if slug === 'alert-dialog'}
	<AlertDialog.Root>
		<AlertDialog.Trigger data-variant="destructive">Delete workspace</AlertDialog.Trigger>
		<AlertDialog.Backdrop />
		<AlertDialog.Content>
			<div class="flex flex-col gap-1.5">
				<AlertDialog.Title>Delete workspace permanently?</AlertDialog.Title>
				<AlertDialog.Description>
					This removes every component, token preset, and deployment log.
				</AlertDialog.Description>
			</div>
			<div class="flex justify-end gap-2">
				<AlertDialog.Close data-variant="outline">Cancel</AlertDialog.Close>
				<AlertDialog.Close
					value="confirm"
					data-variant="destructive"
					data-agent-confirm="Permanently deletes the workspace"
				>
					Delete forever
				</AlertDialog.Close>
			</div>
		</AlertDialog.Content>
	</AlertDialog.Root>
{:else if slug === 'avatar'}
	<div class="flex items-center gap-3">
		<Avatar.Root data-size="sm" role="img" aria-label="Ada Lovelace">
			<Avatar.Fallback>AL</Avatar.Fallback>
		</Avatar.Root>
		<Avatar.Root role="img" aria-label="Ken Thompson">
			<Avatar.Fallback>KT</Avatar.Fallback>
		</Avatar.Root>
		<Avatar.Root data-size="lg" role="img" aria-label="Grace Hopper">
			<Avatar.Fallback>GH</Avatar.Fallback>
		</Avatar.Root>
	</div>
{:else if slug === 'badge'}
	<div class="flex flex-wrap items-center gap-2.5">
		<Badge>Default</Badge>
		<Badge data-variant="secondary">Secondary</Badge>
		<Badge data-variant="destructive">Destructive</Badge>
		<Badge data-variant="outline">Outline</Badge>
		<Badge data-variant="ghost">Ghost</Badge>
	</div>
{:else if slug === 'button'}
	<div class="flex items-center gap-2">
		<Button data-variant="outline">Button</Button>
		<Button data-variant="outline" data-size="icon" aria-label="Submit">
			<ArrowUpIcon aria-hidden="true" />
		</Button>
	</div>
{:else if slug === 'card'}
	<Card.Root class="w-full max-w-md">
		<Card.Header>
			<div class="flex items-center justify-between gap-2">
				<Card.Title>Monochrome Kit</Card.Title>
				<Badge data-variant="outline">0px</Badge>
			</div>
			<Card.Description>
				Sharp borders, OKLCH contrast, and zero runtime style merging.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<p class="text-sm text-muted-foreground">
				Compose using Card.Root or pure [data-slot="card"] HTML.
			</p>
		</Card.Content>
		<Card.Footer>
			<Button data-variant="outline" data-size="sm">Cancel</Button>
			<Button data-size="sm">Continue</Button>
		</Card.Footer>
	</Card.Root>
{:else if slug === 'checkbox'}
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
			Marketing (disabled)
		</label>
	</Checkbox.Group>
{:else if slug === 'collapsible'}
	<Collapsible.Root class="w-full max-w-sm">
		<Collapsible.Trigger>Build metadata</Collapsible.Trigger>
		<Collapsible.Panel class="border border-border bg-muted p-3 font-mono text-xs">
			Svelte 5 · SvelteKit 3 · Tailwind v4 · @ui-sdk/svelte
		</Collapsible.Panel>
	</Collapsible.Root>
{:else if slug === 'dialog'}
	<Dialog.Root>
		<Dialog.Trigger data-variant="default">Share project</Dialog.Trigger>
		<Dialog.Backdrop />
		<Dialog.Content>
			<div class="flex flex-col gap-1.5">
				<Dialog.Title>Share project link</Dialog.Title>
				<Dialog.Description>Anyone with this link can view the token preset.</Dialog.Description>
			</div>
			<Field.Root>
				<Field.Label>Link</Field.Label>
				<Input.Root defaultValue="https://kanso.dev/r/monochrome" readonly />
			</Field.Root>
			<div class="flex justify-end gap-2">
				<Dialog.Close data-variant="default">Done</Dialog.Close>
			</div>
		</Dialog.Content>
	</Dialog.Root>
{:else if slug === 'dropdown-menu'}
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
		<DropdownMenu.Content align="start">
			<DropdownMenu.Group>
				<DropdownMenu.GroupLabel>My Account</DropdownMenu.GroupLabel>
				<DropdownMenu.Item value="profile">
					Profile
					<DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Item value="billing">
					Billing
					<DropdownMenu.Shortcut>⌘B</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Item value="settings">
					Settings
					<DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item value="team">Team</DropdownMenu.Item>
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger>
						Invite users
						<ChevronRightIcon aria-hidden="true" />
					</DropdownMenu.SubTrigger>
					<DropdownMenu.SubContent>
						<DropdownMenu.Item value="email">Email</DropdownMenu.Item>
						<DropdownMenu.Item value="message">Message</DropdownMenu.Item>
						<DropdownMenu.Separator />
						<DropdownMenu.Item value="more">More...</DropdownMenu.Item>
					</DropdownMenu.SubContent>
				</DropdownMenu.Sub>
				<DropdownMenu.Item value="new-team">
					New Team
					<DropdownMenu.Shortcut>⌘+T</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="github">GitHub</DropdownMenu.Item>
			<DropdownMenu.Item value="support">Support</DropdownMenu.Item>
			<DropdownMenu.Item value="api" disabled>API</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="logout">
				Log out
				<DropdownMenu.Shortcut>⇧⌘Q</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
{:else if slug === 'field'}
	<div class="w-full max-w-sm">
		<Field.Root name="workspace">
			<Field.Label>Workspace slug</Field.Label>
			<Input.Root required placeholder="acme-design" />
			<Field.Description>Lowercase letters and hyphens only.</Field.Description>
			<Field.Error />
		</Field.Root>
	</div>
{:else if slug === 'input'}
	<div class="flex w-full max-w-sm flex-col gap-3">
		<Input.Root aria-label="Project title" placeholder="Enter project title..." />
		<Input.Group>
			<span>https://</span>
			<Input.Root aria-label="Domain" defaultValue="kanso.dev" />
			<Input.Clear aria-label="Clear domain">
				<XIcon class="h-3.5 w-3.5" aria-hidden="true" />
			</Input.Clear>
		</Input.Group>
	</div>
{:else if slug === 'kbd'}
	<div class="flex items-center gap-3 text-sm text-muted-foreground">
		<span class="inline-flex items-center gap-1"><Kbd>⌘</Kbd><Kbd>K</Kbd> Search</span>
		<span class="inline-flex items-center gap-1"><Kbd>Esc</Kbd> Dismiss</span>
	</div>
{:else if slug === 'popover'}
	<Popover.Root>
		<Popover.Trigger data-variant="outline">Inspect tokens</Popover.Trigger>
		<Popover.Content>
			<Popover.Title>Design Dials</Popover.Title>
			<Popover.Description>
				All geometry derives from --radius, --border-width, and --spacing-unit.
			</Popover.Description>
			<div class="flex justify-end">
				<Popover.Close data-variant="default">Close</Popover.Close>
			</div>
		</Popover.Content>
	</Popover.Root>
{:else if slug === 'progress'}
	<div class="flex w-full max-w-sm flex-col gap-5">
		<Progress.Root value={progressValue}>
			<Progress.Label>CSS bundle budget</Progress.Label>
			<Progress.Value />
			<Progress.Track>
				<Progress.Indicator />
			</Progress.Track>
		</Progress.Root>
		<div class="flex items-center gap-2">
			<Button
				data-variant="outline"
				data-size="sm"
				onclick={() => (progressValue = Math.max(0, progressValue - 20))}
			>
				-20%
			</Button>
			<Button
				data-variant="outline"
				data-size="sm"
				onclick={() => (progressValue = Math.min(100, progressValue + 20))}
			>
				+20%
			</Button>
		</div>
		<Progress.Root value={null}>
			<Progress.Label>Syncing registry</Progress.Label>
			<Progress.Track>
				<Progress.Indicator />
			</Progress.Track>
		</Progress.Root>
	</div>
{:else if slug === 'radio-group'}
	<RadioGroup.Root defaultValue="zero" aria-label="Corner radius preset">
		<label class="inline-flex items-center gap-2 text-sm">
			<RadioGroup.Item value="zero"><RadioGroup.Indicator /></RadioGroup.Item>
			Sharp (0px)
		</label>
		<label class="inline-flex items-center gap-2 text-sm">
			<RadioGroup.Item value="subtle"><RadioGroup.Indicator /></RadioGroup.Item>
			Subtle (4px)
		</label>
		<label class="inline-flex items-center gap-2 text-sm">
			<RadioGroup.Item value="soft"><RadioGroup.Indicator /></RadioGroup.Item>
			Soft (8px)
		</label>
	</RadioGroup.Root>
{:else if slug === 'select'}
	<div class="w-full max-w-xs">
		<Field.Root name="role">
			<Field.Label>Member role</Field.Label>
			<Select.Root items={roleItems} defaultValue="editor">
				<Select.Trigger>
					<Select.Value />
				</Select.Trigger>
				<Select.Content>
					{#each roleItems as item (item.value)}
						<Select.Item value={item.value}>
							{item.label}
							<Select.ItemIndicator />
						</Select.Item>
					{/each}
				</Select.Content>
			</Select.Root>
		</Field.Root>
	</div>
{:else if slug === 'separator'}
	<div class="w-full max-w-sm">
		<div class="pb-3">
			<p class="text-sm font-medium">Kanso Primitives</p>
			<p class="text-xs text-muted-foreground">Zero-wrapper CSS-first components.</p>
		</div>
		<Separator />
		<div class="flex items-center gap-4 pt-3 text-sm">
			<span>Docs</span>
			<Separator orientation="vertical" />
			<span>Themes</span>
			<Separator orientation="vertical" />
			<span>Agents</span>
		</div>
	</div>
{:else if slug === 'skeleton'}
	<div class="flex w-full max-w-sm items-center gap-4">
		<Skeleton class="h-10 w-10 shrink-0" />
		<div class="flex flex-1 flex-col gap-2">
			<Skeleton class="h-4 w-3/4" />
			<Skeleton class="h-3 w-1/2" />
		</div>
	</div>
{:else if slug === 'slider'}
	<div class="w-full max-w-sm">
		<Slider.Root defaultValue={40} aria-label="Spacing scale">
			<div class="flex items-center justify-between text-xs">
				<span class="font-medium">Density</span>
				<Slider.Value />
			</div>
			<Slider.Control>
				<Slider.Track>
					<Slider.Indicator />
					<Slider.Thumb />
				</Slider.Track>
			</Slider.Control>
		</Slider.Root>
	</div>
{:else if slug === 'spinner'}
	<div class="flex items-center gap-4">
		<Spinner data-size="sm" label="Small loading indicator" />
		<Spinner label="Default loading indicator" />
		<Spinner data-size="lg" label="Large loading indicator" />
	</div>
{:else if slug === 'switch'}
	<div class="flex flex-col gap-3">
		<label class="inline-flex items-center gap-2.5 text-sm">
			<Switch.Root defaultChecked>
				<Switch.Thumb />
			</Switch.Root>
			Agent WebMCP bridge
		</label>
		<label class="inline-flex items-center gap-2.5 text-sm">
			<Switch.Root>
				<Switch.Thumb />
			</Switch.Root>
			High contrast borders
		</label>
	</div>
{:else if slug === 'table'}
	<div class="w-full max-w-lg">
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>Layer</Table.Head>
					<Table.Head>Owner</Table.Head>
					<Table.Head>Runtime JS</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				<Table.Row>
					<Table.Cell class="font-mono text-xs">@layer ui-sdk</Table.Cell>
					<Table.Cell>@ui-sdk/core</Table.Cell>
					<Table.Cell>Behavior only</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="font-mono text-xs">@layer components</Table.Cell>
					<Table.Cell>Kanso CSS</Table.Cell>
					<Table.Cell>0 B</Table.Cell>
				</Table.Row>
				<Table.Row>
					<Table.Cell class="font-mono text-xs">@layer utilities</Table.Cell>
					<Table.Cell>Tailwind v4</Table.Cell>
					<Table.Cell>0 B</Table.Cell>
				</Table.Row>
			</Table.Body>
		</Table.Root>
	</div>
{:else if slug === 'tabs'}
	<Tabs.Root defaultValue="preview" class="w-full max-w-md">
		<Tabs.List aria-label="Component tabs" data-variant="underline">
			<Tabs.Tab value="preview">Preview</Tabs.Tab>
			<Tabs.Tab value="code">Code</Tabs.Tab>
			<Tabs.Tab value="agent">Agent</Tabs.Tab>
			<Tabs.Indicator />
		</Tabs.List>
		<Tabs.Panel value="preview">Interactive component stage.</Tabs.Panel>
		<Tabs.Panel value="code">Copy-paste CSS + Svelte 5 markup.</Tabs.Panel>
		<Tabs.Panel value="agent">Live createAgent() inspection.</Tabs.Panel>
	</Tabs.Root>
{:else if slug === 'textarea'}
	<div class="w-full max-w-sm">
		<Field.Root name="notes">
			<Field.Label>Release notes</Field.Label>
			<Textarea placeholder="Summarize breaking changes or token updates..." />
		</Field.Root>
	</div>
{:else if slug === 'toast'}
	<div class="flex flex-wrap gap-2">
		<Button
			onclick={() =>
				Toast.toast('Deployment live', {
					description: 'Production build verified.',
					action: { label: 'Undo', onAction: () => Toast.toast.info('Rollback queued') }
				})}
		>
			Show Toast
		</Button>
		<Button data-variant="outline" onclick={() => Toast.toast.success('Copied to clipboard')}>
			Success
		</Button>
		<Button data-variant="destructive" onclick={() => Toast.toast.error('Validation failed')}>
			Error
		</Button>
	</div>
{:else if slug === 'toggle'}
	<div class="flex flex-wrap items-center gap-3">
		<Toggle.Root data-variant="outline" defaultPressed>Bold</Toggle.Root>
		<Toggle.Group defaultValue={['left']} aria-label="Text alignment">
			<Toggle.Root value="left" data-variant="outline" data-size="sm">Left</Toggle.Root>
			<Toggle.Root value="center" data-variant="outline" data-size="sm">Center</Toggle.Root>
			<Toggle.Root value="right" data-variant="outline" data-size="sm">Right</Toggle.Root>
		</Toggle.Group>
	</div>
{:else if slug === 'tooltip'}
	<Tooltip.Root>
		<Tooltip.Trigger>Hover or focus me</Tooltip.Trigger>
		<Tooltip.Content>Top-layer tooltip · Zero portals</Tooltip.Content>
	</Tooltip.Root>
{/if}
