import { SLOT_CONTRACT } from '#lib/components/ui/contract.js';

export interface ComponentDoc {
	slug: string;
	name: string;
	description: string;
	kind: 'ui-sdk' | 'presentational';
	uiSdkEntry?: string;
	isNew?: boolean;
	files: string[];
	variants?: string[];
	sizes?: string[];
	usage: string;
	aiNotes: string;
}

export const DOC_SECTIONS = [
	{ title: 'Introduction', href: '/docs' },
	{ title: 'Components', href: '/docs/components' },
	{ title: 'Blocks', href: '/blocks' },
	{ title: 'Installation', href: '/docs/installation' },
	{ title: 'Theming', href: '/docs/theming' },
	{ title: 'AI & Agents', href: '/docs/agents' },
	{ title: 'llms.txt', href: '/llms.txt' }
] as const;

export const COMPONENTS: ComponentDoc[] = [
	{
		slug: 'accordion',
		name: 'Accordion',
		description: 'Vertically stacked interactive headings that reveal associated content panels.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/accordion',
		files: ['accordion/accordion.css', 'accordion/index.ts'],
		usage: `<script lang="ts">
  import * as Accordion from '#lib/components/ui/accordion/index.js';
</script>

<Accordion.Root defaultValue={['item-1']}>
  <Accordion.Item value="item-1">
    <Accordion.Header>
      <Accordion.Trigger>Why CSS-first?</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>
      Zero tailwind-merge overhead and deterministic Tailwind v4 overrides.
    </Accordion.Panel>
  </Accordion.Item>
</Accordion.Root>`,
		aiNotes:
			'Give multi-section Accordions an aria-label on Accordion.Root so agents can identify the group.'
	},
	{
		slug: 'alert',
		name: 'Alert',
		description: 'Displays a callout for important status messages or feedback.',
		kind: 'presentational',
		files: [
			'alert/alert.css',
			'alert/alert.svelte',
			'alert/alert-title.svelte',
			'alert/alert-description.svelte',
			'alert/index.ts'
		],
		variants: ['default', 'destructive'],
		usage: `<script lang="ts">
  import * as Alert from '#lib/components/ui/alert/index.js';
</script>

<Alert.Root data-variant="destructive">
  <Alert.Title>Deployment failed</Alert.Title>
  <Alert.Description>Missing required environment variable.</Alert.Description>
</Alert.Root>`,
		aiNotes:
			'Renders role="alert" so assistive technology and agents read urgent notices immediately.'
	},
	{
		slug: 'alert-dialog',
		name: 'Alert Dialog',
		description: 'A modal dialog that interrupts the user and expects an explicit confirmation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/alert-dialog',
		isNew: true,
		files: ['alert-dialog/index.ts', 'dialog/dialog.css'],
		variants: [...SLOT_CONTRACT['dialog-trigger'].variants],
		sizes: [...SLOT_CONTRACT['dialog-trigger'].sizes],
		usage: `<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
</script>

<AlertDialog.Root>
  <AlertDialog.Trigger data-variant="destructive">Delete workspace</AlertDialog.Trigger>
  <AlertDialog.Backdrop />
  <AlertDialog.Content>
    <AlertDialog.Title>Delete workspace permanently?</AlertDialog.Title>
    <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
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
</AlertDialog.Root>`,
		aiNotes:
			'Put data-agent-confirm on the confirming AlertDialog.Close button, never on the trigger.'
	},
	{
		slug: 'avatar',
		name: 'Avatar',
		description: 'An image element with an automatic fallback for representing users or entities.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/avatar',
		files: ['avatar/avatar.css', 'avatar/index.ts'],
		sizes: ['default', 'sm', 'lg'],
		usage: `<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root role="img" aria-label="Ada Lovelace">
  <Avatar.Fallback>AL</Avatar.Fallback>
</Avatar.Root>`,
		aiNotes: 'Pass role="img" and aria-label on Avatar.Root, or aria-hidden="true" when decorative.'
	},
	{
		slug: 'badge',
		name: 'Badge',
		description: 'Displays a badge or a component that looks like a badge.',
		kind: 'presentational',
		files: ['badge/badge.css', 'badge/badge.svelte', 'badge/index.ts'],
		variants: ['default', 'secondary', 'destructive', 'outline', 'ghost'],
		usage: `<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Badge>Default</Badge>
  <Badge data-variant="secondary">Secondary</Badge>
  <Badge data-variant="destructive">Destructive</Badge>
  <Badge data-variant="outline">Outline</Badge>
  <Badge data-variant="ghost">Ghost</Badge>
</div>`,
		aiNotes: 'Pure presentational element; also usable without Svelte via <span data-slot="badge">.'
	},
	{
		slug: 'button',
		name: 'Button',
		description: 'Displays a button or a component that looks like a button.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/button',
		files: ['button/button.css', 'button/index.ts'],
		variants: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
		sizes: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg'],
		usage: `<script lang="ts">
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex items-center gap-2">
  <Button data-variant="outline">Button</Button>
  <Button data-variant="outline" data-size="icon" aria-label="Submit">
    <ArrowUpIcon aria-hidden="true" />
  </Button>
</div>`,
		aiNotes:
			'Always use Button (not bare <button>) so runtime agents discover and invoke it via agent.act().'
	},
	{
		slug: 'card',
		name: 'Card',
		description: 'Displays a card with header, content, and footer.',
		kind: 'presentational',
		files: [
			'card/card.css',
			'card/card.svelte',
			'card/card-header.svelte',
			'card/card-title.svelte',
			'card/card-description.svelte',
			'card/card-content.svelte',
			'card/card-footer.svelte',
			'card/index.ts'
		],
		sizes: ['default', 'sm'],
		usage: `<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Workspace</Card.Title>
    <Card.Description>Monochrome zero-radius container.</Card.Description>
  </Card.Header>
  <Card.Content>Body content</Card.Content>
</Card.Root>`,
		aiNotes: 'Supports both <Card.Root> compound syntax and pure CSS [data-slot="card"] markup.'
	},
	{
		slug: 'checkbox',
		name: 'Checkbox',
		description: 'Allows the user to toggle between checked, unchecked, and indeterminate states.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/checkbox',
		files: ['checkbox/checkbox.css', 'checkbox/index.ts'],
		usage: `<script lang="ts">
  import * as Checkbox from '#lib/components/ui/checkbox/index.js';
</script>

<label class="inline-flex items-center gap-2 text-sm">
  <Checkbox.Root defaultChecked>
    <Checkbox.Indicator />
  </Checkbox.Root>
  Email notifications
</label>`,
		aiNotes:
			'Wrap inside <label> or Field.Root with Field.Label so agents find it by its visible name.'
	},
	{
		slug: 'collapsible',
		name: 'Collapsible',
		description: 'An interactive disclosure panel that expands and collapses a single region.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/collapsible',
		files: ['collapsible/collapsible.css', 'collapsible/index.ts'],
		usage: `<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
</script>

<Collapsible.Root>
  <Collapsible.Trigger>Advanced options</Collapsible.Trigger>
  <Collapsible.Panel>Custom cache headers and edge routing.</Collapsible.Panel>
</Collapsible.Root>`,
		aiNotes: 'Trigger text names the collapsible region for screen readers and runtime agents.'
	},
	{
		slug: 'dialog',
		name: 'Dialog',
		description:
			'Top-layer modal window overlaid on the primary page with focus trapping and Escape dismissal.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/dialog',
		files: ['dialog/dialog.css', 'dialog/index.ts'],
		variants: [...SLOT_CONTRACT['dialog-trigger'].variants],
		sizes: [...SLOT_CONTRACT['dialog-trigger'].sizes],
		usage: `<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger data-variant="default">Open dialog</Dialog.Trigger>
  <Dialog.Backdrop />
  <Dialog.Content>
    <Dialog.Title>Project details</Dialog.Title>
    <Dialog.Description>Review settings before continuing.</Dialog.Description>
    <div class="flex justify-end gap-2">
      <Dialog.Close data-variant="default">Done</Dialog.Close>
    </div>
  </Dialog.Content>
</Dialog.Root>`,
		aiNotes:
			'Renders in the browser top layer with zero portal wrapper. Dialog.Title names the dialog.'
	},
	{
		slug: 'dropdown-menu',
		name: 'Dropdown Menu',
		description: 'Displays a top-layer menu of actions, checkboxes, radio choices, and submenus.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/menu',
		files: ['dropdown-menu/dropdown-menu.css', 'dropdown-menu/index.ts'],
		usage: `<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
</script>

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
</DropdownMenu.Root>`,
		aiNotes:
			'Give each row its own Menu with a unique trigger label (e.g. "Actions for Project A").'
	},
	{
		slug: 'field',
		name: 'Field',
		description: 'Connects a form control to its label, description, and validation errors.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/field',
		isNew: true,
		files: ['field/field.css', 'field/index.ts'],
		usage: `<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Input from '#lib/components/ui/input/index.js';
</script>

<Field.Root name="email">
  <Field.Label>Email</Field.Label>
  <Input.Root type="email" required placeholder="ada@kanso.dev" />
  <Field.Description>Used only for security alerts.</Field.Description>
  <Field.Error />
</Field.Root>`,
		aiNotes:
			'Always pair with ui-sdk Input/Select/Textarea (never FieldControl) for full agent visibility.'
	},
	{
		slug: 'input',
		name: 'Input',
		description: 'Text input control with InputGroup addons, clear button, and controlled state.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/input',
		files: ['input/input.css', 'input/index.ts'],
		sizes: ['default', 'sm', 'lg'],
		usage: `<script lang="ts">
  import * as Input from '#lib/components/ui/input/index.js';
</script>

<Input.Group>
  <span>https://</span>
  <Input.Root aria-label="Website" placeholder="kanso.dev" />
  <Input.Clear aria-label="Clear website">×</Input.Clear>
</Input.Group>`,
		aiNotes:
			'Mark secret inputs with data-agent-secret so agents can fill them without reading back values.'
	},
	{
		slug: 'kbd',
		name: 'Kbd',
		description: 'Displays keyboard keys or shortcut combinations in monospace.',
		kind: 'presentational',
		files: ['kbd/kbd.css', 'kbd/kbd.svelte', 'kbd/index.ts'],
		usage: `<script lang="ts">
  import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<div class="inline-flex items-center gap-1">
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</div>`,
		aiNotes: 'Pure semantic <kbd> element.'
	},
	{
		slug: 'popover',
		name: 'Popover',
		description: 'Displays rich interactive content anchored beside a trigger in the top layer.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/popover',
		files: ['popover/popover.css', 'popover/index.ts'],
		usage: `<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger data-variant="outline">Dimensions</Popover.Trigger>
  <Popover.Content>
    <Popover.Title>Layout tokens</Popover.Title>
    <Popover.Description>Adjust canvas spacing and borders.</Popover.Description>
    <Popover.Close data-variant="default">Close</Popover.Close>
  </Popover.Content>
</Popover.Root>`,
		aiNotes: 'Uses Popover.Title to name the dialog region for screen readers and agents.'
	},
	{
		slug: 'progress',
		name: 'Progress',
		description: 'Displays determinate or indeterminate completion status of a task.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/progress',
		files: ['progress/progress.css', 'progress/index.ts'],
		usage: `<script lang="ts">
  import * as Progress from '#lib/components/ui/progress/index.js';
</script>

<Progress.Root value={64}>
  <Progress.Label>Bundle budget</Progress.Label>
  <Progress.Value />
  <Progress.Track>
    <Progress.Indicator />
  </Progress.Track>
</Progress.Root>`,
		aiNotes: 'Always include Progress.Label or aria-label so agents can read the metric.'
	},
	{
		slug: 'radio-group',
		name: 'Radio Group',
		description: 'A set of mutually exclusive options navigated with arrow keys.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/radio',
		files: ['radio-group/radio-group.css', 'radio-group/index.ts'],
		usage: `<script lang="ts">
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root defaultValue="zero" aria-label="Corner radius">
  <label class="inline-flex items-center gap-2 text-sm">
    <RadioGroup.Item value="zero"><RadioGroup.Indicator /></RadioGroup.Item>
    Zero (0px)
  </label>
  <label class="inline-flex items-center gap-2 text-sm">
    <RadioGroup.Item value="soft"><RadioGroup.Indicator /></RadioGroup.Item>
    Soft (4px)
  </label>
</RadioGroup.Root>`,
		aiNotes:
			'RadioGroup.Root needs a Field.Label or aria-label; each Radio item needs visible label text.'
	},
	{
		slug: 'select',
		name: 'Select',
		description:
			'Displays a top-layer popup list of options with keyboard navigation and typeahead.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/select',
		files: ['select/select.css', 'select/index.ts'],
		sizes: ['default', 'sm', 'lg'],
		usage: `<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const items = [
    { value: 'viewer', label: 'Viewer' },
    { value: 'editor', label: 'Editor' }
  ];
</script>

<Select.Root {items} defaultValue="editor">
  <Select.Label>Role</Select.Label>
  <Select.Trigger><Select.Value /></Select.Trigger>
  <Select.Content>
    {#each items as item (item.value)}
      <Select.Item value={item.value}>
        {item.label}
        <Select.ItemIndicator />
      </Select.Item>
    {/each}
  </Select.Content>
</Select.Root>`,
		aiNotes:
			'Pass items on Select.Root so SSR and agent.snapshot() know labels before the popup opens.'
	},
	{
		slug: 'separator',
		name: 'Separator',
		description: 'Visually or semantically divides groups of content horizontally or vertically.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/separator',
		files: ['separator/separator.css', 'separator/index.ts'],
		usage: `<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Separator />`,
		aiNotes: 'Pass orientation="vertical" for inline dividers.'
	},
	{
		slug: 'skeleton',
		name: 'Skeleton',
		description: 'Placeholder block shown while asynchronous content is loading.',
		kind: 'presentational',
		files: ['skeleton/skeleton.css', 'skeleton/skeleton.svelte', 'skeleton/index.ts'],
		usage: `<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<Skeleton class="h-4 w-48" />`,
		aiNotes: 'Automatically sets aria-hidden="true" so agents ignore loading placeholders.'
	},
	{
		slug: 'slider',
		name: 'Slider',
		description:
			'Allows selecting a numeric value or range along a track with pointer or keyboard.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/slider',
		files: ['slider/slider.css', 'slider/index.ts'],
		usage: `<script lang="ts">
  import * as Slider from '#lib/components/ui/slider/index.js';
</script>

<Slider.Root defaultValue={50} aria-label="Opacity">
  <Slider.Control>
    <Slider.Track>
      <Slider.Indicator />
      <Slider.Thumb />
    </Slider.Track>
  </Slider.Control>
  <Slider.Value />
</Slider.Root>`,
		aiNotes:
			'Name Slider.Root with Field.Label or aria-label so agents can set numeric values directly.'
	},
	{
		slug: 'spinner',
		name: 'Spinner',
		description: 'Minimal monochrome SVG indicator for pending operations.',
		kind: 'presentational',
		files: ['spinner/spinner.css', 'spinner/spinner.svelte', 'spinner/index.ts'],
		sizes: ['default', 'sm', 'lg'],
		usage: `<script lang="ts">
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Spinner label="Saving changes" />`,
		aiNotes: 'Sets role="status" and aria-label for accessible loading feedback.'
	},
	{
		slug: 'switch',
		name: 'Switch',
		description: 'A binary control that toggles a setting on or off immediately.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/switch',
		files: ['switch/switch.css', 'switch/index.ts'],
		usage: `<script lang="ts">
  import * as Switch from '#lib/components/ui/switch/index.js';
</script>

<label class="inline-flex items-center gap-2 text-sm">
  <Switch.Root defaultChecked>
    <Switch.Thumb />
  </Switch.Root>
  Strict mode
</label>`,
		aiNotes:
			'Sharp rectangular geometry at --radius: 0px; automatically turns pill-rounded when --radius > 0.'
	},
	{
		slug: 'table',
		name: 'Table',
		description: 'Responsive architectural data table primitives ready for TanStack Table.',
		kind: 'presentational',
		isNew: true,
		files: [
			'table/table.css',
			'table/table.svelte',
			'table/table-header.svelte',
			'table/table-body.svelte',
			'table/table-footer.svelte',
			'table/table-row.svelte',
			'table/table-head.svelte',
			'table/table-cell.svelte',
			'table/table-caption.svelte',
			'table/index.ts'
		],
		usage: `<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>Package</Table.Head>
      <Table.Head>Size</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>@ui-sdk/svelte</Table.Cell>
      <Table.Cell>Zero wrappers</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>`,
		aiNotes: 'Pairs directly with @tanstack/table-core in Svelte 5 runes.'
	},
	{
		slug: 'tabs',
		name: 'Tabs',
		description: 'Layered views switched one at a time with optional animated sliding indicator.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/tabs',
		files: ['tabs/tabs.css', 'tabs/index.ts'],
		variants: ['default', 'underline'],
		usage: `<script lang="ts">
  import * as Tabs from '#lib/components/ui/tabs/index.js';
</script>

<Tabs.Root defaultValue="preview">
  <Tabs.List aria-label="View" data-variant="underline">
    <Tabs.Tab value="preview">Preview</Tabs.Tab>
    <Tabs.Tab value="code">Code</Tabs.Tab>
    <Tabs.Indicator />
  </Tabs.List>
  <Tabs.Panel value="preview">Live preview</Tabs.Panel>
  <Tabs.Panel value="code">Source code</Tabs.Panel>
</Tabs.Root>`,
		aiNotes: 'Give Tabs.List a descriptive aria-label so agents can call select(["Tab Name"]).'
	},
	{
		slug: 'textarea',
		name: 'Textarea',
		description: 'Multi-line text control connected to Field and native form validation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/textarea',
		files: ['textarea/index.ts', 'input/input.css'],
		usage: `<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Textarea aria-label="Release notes" placeholder="Describe what changed..." />`,
		aiNotes: 'Shares input.css tokens and invalid/focus styles with Input.'
	},
	{
		slug: 'toast',
		name: 'Toast',
		description:
			'Top-layer stacked notifications with actions, swipe dismissal, and screen reader announcements.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/toast',
		isNew: true,
		files: ['toast/toast.css', 'toast/index.ts'],
		usage: `<script lang="ts">
  import * as Toast from '#lib/components/ui/toast/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button onclick={() => Toast.toast.success('Saved')}>Notify</Button>`,
		aiNotes: 'Mount Toast.Region once in +layout.svelte; never add data-agent-hidden to it.'
	},
	{
		slug: 'toggle',
		name: 'Toggle',
		description: 'A two-state button that can be either on or off.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/toggle',
		files: ['toggle/toggle.css', 'toggle/index.ts'],
		variants: ['default', 'outline'],
		sizes: ['default', 'sm', 'lg'],
		usage: `<script lang="ts">
  import * as Toggle from '#lib/components/ui/toggle/index.js';
</script>

<Toggle.Root data-variant="outline" defaultPressed>Bold</Toggle.Root>`,
		aiNotes:
			'Keep the toggle label constant across pressed/unpressed states; aria-pressed communicates state.'
	},
	{
		slug: 'tooltip',
		name: 'Tooltip',
		description: 'Short top-layer hint revealed on hover and keyboard focus.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/tooltip',
		files: ['tooltip/tooltip.css', 'tooltip/index.ts'],
		usage: `<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Root>
  <Tooltip.Trigger>Hover me</Tooltip.Trigger>
  <Tooltip.Content>Zero-portal top-layer tooltip</Tooltip.Content>
</Tooltip.Root>`,
		aiNotes: 'Give shared Tooltip roots an aria-label so agents can inspect them cleanly.'
	}
];

export function getComponentDoc(slug: string): ComponentDoc | undefined {
	return COMPONENTS.find((item) => item.slug === slug);
}

export function getNewComponents(): ComponentDoc[] {
	return COMPONENTS.filter((item) => item.isNew);
}

export function allComponentsToMarkdown(): string {
	const lines = [
		'# Kanso Components',
		'',
		`All ${COMPONENTS.length} components available in Kanso UI.`,
		''
	];
	for (const doc of COMPONENTS) {
		lines.push(`- **${doc.name}** (\`/docs/components/${doc.slug}\`): ${doc.description}`);
	}
	return lines.join('\n');
}

export function componentToMarkdown(doc: ComponentDoc): string {
	const lines = [
		`# ${doc.name}`,
		'',
		doc.description,
		'',
		`- Kind: ${doc.kind}${doc.uiSdkEntry ? ` (${doc.uiSdkEntry})` : ''}`,
		`- Files: ${doc.files.map((f) => `src/lib/components/ui/${f}`).join(', ')}`
	];
	if (doc.variants?.length) {
		lines.push(`- Variants (\`data-variant\`): ${doc.variants.join(', ')}`);
	}
	if (doc.sizes?.length) {
		lines.push(`- Sizes (\`data-size\`): ${doc.sizes.join(', ')}`);
	}
	lines.push(
		'',
		'## Usage',
		'',
		'```svelte',
		doc.usage,
		'```',
		'',
		'## AI & Accessibility',
		'',
		doc.aiNotes
	);
	return lines.join('\n');
}
