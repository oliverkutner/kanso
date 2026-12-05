import type { StylingHook, UiSdkReference } from './ui-sdk-types.js';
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
	/* The data-slots that take variants / sizes, when it isn't the component's root
	   (Dialog's values belong to its trigger and close buttons). */
	variantsOn?: string[];
	sizesOn?: string[];
	usage: string;
	aiNotes: string;
}

export const DOC_SECTIONS = [
	{ title: 'Introduction', href: '/docs' },
	{ title: 'Components', href: '/docs/components' },
	{ title: 'Blocks', href: '/blocks' },
	{ title: 'Installation', href: '/docs/installation' },
	{ title: 'Theming', href: '/docs/theming' },
	{ title: 'Utilities', href: '/docs/utilities' },
	{ title: 'Forms', href: '/docs/forms' },
	{ title: 'AI & Agents', href: '/docs/agents' },
	{ title: 'Benchmarks', href: '/docs/benchmarks' },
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
		variants: [...SLOT_CONTRACT.alert.variants],
		usage: `<script lang="ts">
  import * as Alert from '#lib/components/ui/alert/index.js';
</script>

<Alert.Root data-variant="destructive">
  <Alert.Title>Deployment failed</Alert.Title>
  <Alert.Description>Missing required environment variable.</Alert.Description>
</Alert.Root>`,
		aiNotes:
			'destructive and warning render role="alert", so screen readers read them at once; the other variants render role="status", announced without interrupting. Pass role to override. Put a Lucide icon as the first child, with no wrapper or size classes: the alert gives it its own column.'
	},
	{
		slug: 'alert-dialog',
		name: 'Alert Dialog',
		description: 'A modal dialog that interrupts the user and expects an explicit confirmation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/alert-dialog',
		files: [
			'alert-dialog/alert-dialog-header.svelte',
			'alert-dialog/alert-dialog-footer.svelte',
			'alert-dialog/index.ts',
			'dialog/dialog.css'
		],
		variants: [...SLOT_CONTRACT['dialog-trigger'].variants],
		variantsOn: ['alert-dialog-trigger', 'alert-dialog-close'],
		sizes: [...SLOT_CONTRACT['dialog-trigger'].sizes],
		sizesOn: ['alert-dialog-trigger', 'alert-dialog-close'],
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
		slug: 'autocomplete',
		name: 'Autocomplete',
		description: 'Free-text input with live suggestion list filtering and keyboard navigation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/autocomplete',
		files: ['autocomplete/autocomplete.css', 'autocomplete/index.ts'],
		usage: `<script lang="ts">
  import * as Autocomplete from '#lib/components/ui/autocomplete/index.js';
</script>

<Autocomplete.Root>
  <Autocomplete.Label>City</Autocomplete.Label>
  <Autocomplete.Input placeholder="Type a city..." />
  <Autocomplete.Content>
    <Autocomplete.List>
      <Autocomplete.Item value="Kyoto">Kyoto</Autocomplete.Item>
      <Autocomplete.Item value="Tokyo">Tokyo</Autocomplete.Item>
      <Autocomplete.Item value="Zurich">Zurich</Autocomplete.Item>
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete.Root>`,
		aiNotes:
			'Use Autocomplete for free-text suggestions; use Combobox when values must match an option. Put Input, Clear and Trigger in one <div> (not a Field): the input keeps room for whichever buttons are mounted. Clear and Trigger draw their own X and chevron when left empty.'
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
		variants: [...SLOT_CONTRACT.badge.variants],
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
		slug: 'breadcrumb',
		name: 'Breadcrumb',
		description: 'Displays the path to the current resource using a hierarchy of links.',
		kind: 'presentational',
		files: [
			'breadcrumb/breadcrumb.css',
			'breadcrumb/breadcrumb.svelte',
			'breadcrumb/breadcrumb-list.svelte',
			'breadcrumb/breadcrumb-item.svelte',
			'breadcrumb/breadcrumb-link.svelte',
			'breadcrumb/breadcrumb-page.svelte',
			'breadcrumb/breadcrumb-separator.svelte',
			'breadcrumb/breadcrumb-ellipsis.svelte',
			'breadcrumb/index.ts'
		],
		usage: `<script lang="ts">
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
</script>

<Breadcrumb.Root>
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/docs/components">Components</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb.Root>`,
		aiNotes: 'Uses nav[aria-label="Breadcrumb"] and aria-current="page" on Breadcrumb.Page.'
	},
	{
		slug: 'button',
		name: 'Button',
		description:
			'Zero-JS native button with href and pending support, plus opt-in ActionButton from @ui-sdk/svelte/button.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/button',
		files: [
			'button/button.css',
			'button/button.svelte',
			'button/action-button.ts',
			'button/index.ts'
		],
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
			'Button renders a zero-JS native <button> (or <a> with href) styled by button.css. Import ActionButton from the same module when you need @ui-sdk/svelte/button Promise pending-lock or standalone createAgent() discovery.'
	},
	{
		slug: 'button-group',
		name: 'Button Group',
		description: 'Joins related buttons, inputs, or labels into a single bordered bar.',
		kind: 'presentational',
		files: [
			'button-group/button-group.css',
			'button-group/button-group.svelte',
			'button-group/button-group-text.svelte',
			'button-group/button-group-separator.svelte',
			'button-group/index.ts'
		],
		usage: `<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
</script>

<ButtonGroup.Root aria-label="View actions">
  <Button data-variant="outline" data-size="sm">Archive</Button>
  <Button data-variant="outline" data-size="sm">Report</Button>
  <Button data-variant="outline" data-size="sm">Snooze</Button>
</ButtonGroup.Root>`,
		aiNotes: 'Pass aria-label on ButtonGroup.Root so screen readers announce the grouped controls.'
	},
	{
		slug: 'calendar',
		name: 'Calendar',
		description: 'Accessible month-grid date picker supporting single, multiple, and range modes.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/calendar',
		files: ['calendar/calendar.css', 'calendar/index.ts'],
		usage: `<script lang="ts">
  import * as Calendar from '#lib/components/ui/calendar/index.js';
</script>

<Calendar.Root defaultValue="2026-10-16">
  <div class="flex items-center justify-between gap-2">
    <Calendar.Previous aria-label="Previous month">‹</Calendar.Previous>
    <Calendar.Heading />
    <Calendar.Next aria-label="Next month">›</Calendar.Next>
  </div>
  <Calendar.Grid>
    <Calendar.Weekdays>
      {#snippet children(index)}
        <Calendar.Weekday {index} />
      {/snippet}
    </Calendar.Weekdays>
    <Calendar.Weeks>
      {#snippet children(cell)}
        <Calendar.Day value={cell.date} />
      {/snippet}
    </Calendar.Weeks>
  </Calendar.Grid>
</Calendar.Root>`,
		aiNotes:
			'Uses plain ISO date strings (YYYY-MM-DD) with zero external date library dependencies.'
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
			'card/card-action.svelte',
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
		slug: 'carousel',
		name: 'Carousel',
		description:
			'Slides in a scroll-snap row, paged by buttons, indicators, swipes or arrow keys, with optional autoplay.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/carousel',
		files: ['carousel/carousel.css', 'carousel/index.ts'],
		usage: `<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root aria-label="Highlights">
  <Carousel.Viewport>
    <Carousel.Content>
      <Carousel.Item>Zero tailwind-merge overhead</Carousel.Item>
      <Carousel.Item>Native top-layer popups</Carousel.Item>
      <Carousel.Item>Built-in createAgent() bridge</Carousel.Item>
    </Carousel.Content>
  </Carousel.Viewport>
  <div class="flex items-center justify-between gap-2">
    <Carousel.Previous>Prev</Carousel.Previous>
    <Carousel.Next>Next</Carousel.Next>
  </div>
</Carousel.Root>`,
		aiNotes:
			'Always set aria-label on Carousel.Root, and aria-label on icon-only Previous, Next and each Indicator (page={n}, 1-based). Slides bring their own surface (a Card, an image); show several with --carousel-per-view on the root and page them with slidesPerPage. Autoplay is defaultPlaying plus interval, with a PlayToggle.'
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
		slug: 'color-picker',
		name: 'Color Picker',
		description: '2D color area, channel sliders, swatches, and CSS color input.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/color-picker',
		files: ['color-picker/color-picker.css', 'color-picker/index.ts'],
		usage: `<script lang="ts">
  import * as ColorPicker from '#lib/components/ui/color-picker/index.js';
</script>

<ColorPicker.Root aria-label="Accent color" defaultValue="#2563eb">
  <ColorPicker.Area>
    <ColorPicker.AreaThumb />
  </ColorPicker.Area>
  <ColorPicker.Slider channel="hue">
    <ColorPicker.SliderThumb />
  </ColorPicker.Slider>
  <div class="flex items-center gap-2">
    <ColorPicker.Swatch />
    <ColorPicker.Input aria-label="Hex value" />
  </div>
</ColorPicker.Root>`,
		aiNotes:
			'Name ColorPicker.Root with aria-label; agents can set any valid CSS color via setValue.'
	},
	{
		slug: 'combobox',
		name: 'Combobox',
		description: 'Searchable autocomplete input paired with a filterable option list.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/combobox',
		files: ['combobox/combobox.css', 'combobox/index.ts'],
		usage: `<script lang="ts">
  import * as Combobox from '#lib/components/ui/combobox/index.js';

  const frameworks = [
    { value: 'sveltekit', label: 'SvelteKit' },
    { value: 'astro', label: 'Astro' },
    { value: 'nuxt', label: 'Nuxt' }
  ];
</script>

<Combobox.Root items={frameworks}>
  <Combobox.Label>Framework</Combobox.Label>
  <Combobox.Input placeholder="Search framework..." />
  <Combobox.Content>
    <Combobox.Empty>No matches.</Combobox.Empty>
    <Combobox.List>
      {#each frameworks as item (item.value)}
        <Combobox.Item value={item.value}>
          {item.label}
          <Combobox.ItemIndicator />
        </Combobox.Item>
      {/each}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>`,
		aiNotes:
			'Name the input with Combobox.Label or aria-label so agents can search and select via setValue. Put Input, Clear and Trigger in one <div> (not a Field): the input keeps room for whichever buttons are mounted. Clear and Trigger draw their own X and chevron when left empty.'
	},
	{
		slug: 'command',
		name: 'Command',
		description: 'Keyboard-first command menu with search filtering, groups, and shortcuts.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/command',
		files: ['command/command.css', 'command/index.ts'],
		usage: `<script lang="ts">
  import * as Command from '#lib/components/ui/command/index.js';
</script>

<Command.Root>
  <Command.Input aria-label="Search commands" placeholder="Type a command..." />
  <Command.Empty>No commands found.</Command.Empty>
  <Command.List>
    <Command.Group>
      <Command.GroupLabel>Actions</Command.GroupLabel>
      <Command.Item value="new-project">
        New project
        <Command.Shortcut>⌘N</Command.Shortcut>
      </Command.Item>
      <Command.Item value="deploy">
        Deploy production
        <Command.Shortcut>⌘D</Command.Shortcut>
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command.Root>`,
		aiNotes: 'Give Command.Input an aria-label and each Command.Item a unique value.'
	},
	{
		slug: 'date-input',
		name: 'Date Input',
		description: 'Locale-ordered segmented date input returning plain ISO YYYY-MM-DD strings.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/date-input',
		files: ['date-input/date-input.css', 'date-input/index.ts'],
		usage: `<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as DateInput from '#lib/components/ui/date-input/index.js';
</script>

<Field.Root name="startDate">
  <Field.Label>Start date</Field.Label>
  <DateInput.Root defaultValue="2026-11-02" />
</Field.Root>`,
		aiNotes:
			'Wrap DateInput.Root in Field.Root with Field.Label; values are ISO YYYY-MM-DD strings.'
	},
	{
		slug: 'date-picker',
		name: 'Date Picker',
		description: 'Segmented date input paired with a top-layer calendar popup and presets.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/date-picker',
		files: ['date-picker/date-picker.css', 'date-picker/index.ts'],
		usage: `<script lang="ts">
  import * as DatePicker from '#lib/components/ui/date-picker/index.js';
</script>

<DatePicker.Root defaultValue="2026-10-16">
  <DatePicker.Input aria-label="Due date" />
  <DatePicker.Trigger aria-label="Open calendar" />
  <DatePicker.Content />
</DatePicker.Root>`,
		aiNotes: 'Combines typed ISO date input with a zero-portal top-layer calendar popover.'
	},
	{
		slug: 'dialog',
		name: 'Dialog',
		description:
			'Top-layer modal window overlaid on the primary page with focus trapping and Escape dismissal.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/dialog',
		files: [
			'dialog/dialog.css',
			'dialog/dialog-header.svelte',
			'dialog/dialog-footer.svelte',
			'dialog/index.ts'
		],
		variants: [...SLOT_CONTRACT['dialog-trigger'].variants],
		variantsOn: ['dialog-trigger', 'dialog-close'],
		sizes: [...SLOT_CONTRACT['dialog-trigger'].sizes],
		sizesOn: ['dialog-trigger', 'dialog-close'],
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
		slug: 'drawer',
		name: 'Drawer',
		description: 'A draggable slide-over sheet anchored to any edge of the screen.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/drawer',
		files: [
			'drawer/drawer.css',
			'drawer/drawer-header.svelte',
			'drawer/drawer-footer.svelte',
			'drawer/index.ts'
		],
		variants: [...SLOT_CONTRACT['drawer-trigger'].variants],
		variantsOn: ['drawer-trigger', 'drawer-close'],
		sizes: [...SLOT_CONTRACT['drawer-trigger'].sizes],
		sizesOn: ['drawer-trigger', 'drawer-close'],
		usage: `<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
</script>

<Drawer.Root side="right">
  <Drawer.Trigger data-variant="outline">Open drawer</Drawer.Trigger>
  <Drawer.Backdrop />
  <Drawer.Content>
    <Drawer.Title>Workspace filters</Drawer.Title>
    <Drawer.Description>Filter deployments by status or region.</Drawer.Description>
    <div class="mt-auto flex justify-end gap-2">
      <Drawer.Close data-variant="outline">Cancel</Drawer.Close>
      <Drawer.Close>Apply</Drawer.Close>
    </div>
  </Drawer.Content>
</Drawer.Root>`,
		aiNotes:
			'Uses the shared button recipe for Drawer.Trigger and Drawer.Close; Drawer.Title names the sheet.'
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
		slug: 'empty',
		name: 'Empty',
		description: 'Structured empty-state container with icon slot, copy, and primary actions.',
		kind: 'presentational',
		files: [
			'empty/empty.css',
			'empty/empty.svelte',
			'empty/empty-header.svelte',
			'empty/empty-media.svelte',
			'empty/empty-title.svelte',
			'empty/empty-description.svelte',
			'empty/empty-content.svelte',
			'empty/index.ts'
		],
		variants: [...SLOT_CONTRACT['empty-media'].variants],
		variantsOn: ['empty-media'],
		usage: `<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
</script>

<Empty.Root>
  <Empty.Header>
    <Empty.Title>No deployments yet</Empty.Title>
    <Empty.Description>Create your first deployment to see live logs here.</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button data-size="sm">New deployment</Button>
  </Empty.Content>
</Empty.Root>`,
		aiNotes: 'Use data-variant="icon" on Empty.Media for a framed square icon tile.'
	},
	{
		slug: 'field',
		name: 'Field',
		description: 'Connects a form control to its label, description, and validation errors.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/field',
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
		slug: 'file-input',
		name: 'File Input',
		description: 'Drag-and-drop, paste, and browse file uploader with validation and file list.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/file-input',
		files: ['file-input/file-input.css', 'file-input/index.ts'],
		usage: `<script lang="ts">
  import * as FileInput from '#lib/components/ui/file-input/index.js';
</script>

<FileInput.Root name="attachments" multiple>
  <FileInput.Dropzone>
    <p>Drop files here or browse</p>
    <FileInput.Trigger>Choose files</FileInput.Trigger>
  </FileInput.Dropzone>
  <FileInput.List aria-label="Selected files" />
</FileInput.Root>`,
		aiNotes: 'Exports formatFileSize and relativePath alongside the dropzone and list parts.'
	},
	{
		slug: 'hover-card',
		name: 'Hover Card',
		description: 'Preview additional details when hovering or focusing a link.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/hover-card',
		files: ['hover-card/hover-card.css', 'hover-card/index.ts'],
		usage: `<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="https://github.com/oliverkutner/kanso">@kanso</HoverCard.Trigger>
  <HoverCard.Content>
    <p class="font-medium">Kanso UI</p>
    <p class="text-xs text-muted-foreground">CSS-first, monochrome Svelte 5 component library.</p>
  </HoverCard.Content>
</HoverCard.Root>`,
		aiNotes:
			'HoverCard.Trigger is a real <a> link; keep essential info reachable on the target page.'
	},
	{
		slug: 'image-cropper',
		name: 'Image Cropper',
		description: 'Interactive image crop selection with aspect ratio, handles, zoom, and rotation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/image-cropper',
		files: ['image-cropper/image-cropper.css', 'image-cropper/index.ts'],
		usage: `<script lang="ts">
  import * as ImageCropper from '#lib/components/ui/image-cropper/index.js';
</script>

<ImageCropper.Root aria-label="Cover crop" src="/cover.png" aspectRatio={16 / 9}>
  <ImageCropper.Viewport>
    <ImageCropper.Image alt="Cover preview" />
    <ImageCropper.Selection>
      <ImageCropper.Grid />
    </ImageCropper.Selection>
    <ImageCropper.Handle position="nw" />
    <ImageCropper.Handle position="ne" />
    <ImageCropper.Handle position="sw" />
    <ImageCropper.Handle position="se" />
  </ImageCropper.Viewport>
</ImageCropper.Root>`,
		aiNotes: 'Pair with cropImage() from #lib/image.js to export the cropped canvas blob.'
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
		slug: 'label',
		name: 'Label',
		description: 'Accessible control label that links to native and custom ui-sdk controls.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/label',
		files: ['label/label.css', 'label/index.ts'],
		usage: `<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import * as Input from '#lib/components/ui/input/index.js';
</script>

<div class="flex flex-col gap-1.5">
  <Label for="api-key">API key</Label>
  <Input.Root id="api-key" placeholder="sk_live_..." />
</div>`,
		aiNotes: 'Connects to both native inputs and custom ui-sdk controls via the for attribute.'
	},
	{
		slug: 'listbox',
		name: 'Listbox',
		description:
			'Always-visible single or multi-select option list with roving keyboard navigation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/listbox',
		files: ['listbox/listbox.css', 'listbox/index.ts'],
		usage: `<script lang="ts">
  import * as Listbox from '#lib/components/ui/listbox/index.js';
</script>

<Listbox.Root aria-label="Regions" defaultValue="iad">
  <Listbox.Item value="iad">US East <Listbox.ItemIndicator /></Listbox.Item>
  <Listbox.Item value="fra">EU Central <Listbox.ItemIndicator /></Listbox.Item>
  <Listbox.Item value="hnd">Asia Pacific <Listbox.ItemIndicator /></Listbox.Item>
</Listbox.Root>`,
		aiNotes: 'Give Listbox.Root an aria-label; add multiple for multi-select arrays.'
	},
	{
		slug: 'menubar',
		name: 'Menubar',
		description:
			'Horizontal application menu bar connecting DropdownMenu instances with one tab stop.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/menubar',
		files: ['menubar/menubar.css', 'menubar/index.ts'],
		usage: `<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
</script>

<Menubar.Root aria-label="Application menu">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>File</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>New file</DropdownMenu.Item>
      <DropdownMenu.Item>Save</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>Edit</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>Undo</DropdownMenu.Item>
      <DropdownMenu.Item>Redo</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</Menubar.Root>`,
		aiNotes:
			'Compose DropdownMenu.Root instances inside Menubar.Root; arrow keys glide across menus.'
	},
	{
		slug: 'meter',
		name: 'Meter',
		description: 'Displays a scalar measurement within a known range, such as quota or storage.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/meter',
		files: ['meter/meter.css', 'meter/index.ts'],
		variants: [...SLOT_CONTRACT['meter-indicator'].variants],
		variantsOn: ['meter-indicator'],
		usage: `<script lang="ts">
  import * as Meter from '#lib/components/ui/meter/index.js';
</script>

<Meter.Root value={72} min={0} max={100}>
  <div class="flex items-center justify-between">
    <Meter.Label>Storage quota</Meter.Label>
    <Meter.Value />
  </div>
  <Meter.Track>
    <Meter.Indicator data-variant="warning" />
  </Meter.Track>
</Meter.Root>`,
		aiNotes: 'Use Meter for static measurements (storage, CPU); use Progress for ongoing tasks.'
	},
	{
		slug: 'native-select',
		name: 'Native Select',
		description:
			'A styled native <select>: the OS picker on phones, autofill and form posts with zero JavaScript.',
		kind: 'presentational',
		files: [
			'native-select/native-select.css',
			'native-select/native-select.svelte',
			'native-select/index.ts'
		],
		sizes: [...SLOT_CONTRACT['native-select'].sizes],
		usage: `<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { NativeSelect } from '#lib/components/ui/native-select/index.js';
</script>

<Label for="region">Region</Label>
<NativeSelect id="region" name="region">
  <option value="iad1">US East (iad1)</option>
  <option value="fra1">EU Central (fra1)</option>
</NativeSelect>`,
		aiNotes:
			'Prefer Select when options need icons, search or rich rows; prefer NativeSelect for long plain lists, mobile-first forms and progressive enhancement. Pair it with Label for/id, since Field only wires ui-sdk controls.'
	},
	{
		slug: 'navigation-menu',
		name: 'Navigation Menu',
		description: 'Top-level site navigation bar with animated shared viewport panels.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/navigation-menu',
		files: ['navigation-menu/navigation-menu.css', 'navigation-menu/index.ts'],
		usage: `<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root aria-label="Primary">
  <NavigationMenu.List>
    <NavigationMenu.Item value="docs">
      <NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="/docs">Introduction</NavigationMenu.Link>
        <NavigationMenu.Link href="/docs/benchmarks">Benchmarks</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
  <NavigationMenu.Viewport />
</NavigationMenu.Root>`,
		aiNotes: 'Include NavigationMenu.Viewport inside NavigationMenu.Root for smooth panel sizing.'
	},
	{
		slug: 'number-input',
		name: 'Number Input',
		description: 'Locale-formatted numeric input with increment/decrement steppers and scrubbing.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/number-input',
		files: ['number-input/number-input.css', 'number-input/index.ts'],
		usage: `<script lang="ts">
  import * as NumberInput from '#lib/components/ui/number-input/index.js';
</script>

<NumberInput.Root defaultValue={4} min={1} max={32}>
  <NumberInput.Group>
    <NumberInput.Decrement aria-label="Decrease replicas">−</NumberInput.Decrement>
    <NumberInput.Control aria-label="Replicas" />
    <NumberInput.Increment aria-label="Increase replicas">+</NumberInput.Increment>
  </NumberInput.Group>
</NumberInput.Root>`,
		aiNotes: 'Name NumberInput.Control via Field.Label or aria-label so agents can call setValue.'
	},
	{
		slug: 'otp-input',
		name: 'OTP Input',
		description: 'One-time verification code input with paste, autofill, and active caret.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/otp-input',
		files: ['otp-input/otp-input.css', 'otp-input/index.ts'],
		usage: `<script lang="ts">
  import * as OTPInput from '#lib/components/ui/otp-input/index.js';
</script>

<OTPInput.Root maxLength={6} aria-label="Verification code">
  <OTPInput.Group>
    <OTPInput.Slot index={0} />
    <OTPInput.Slot index={1} />
    <OTPInput.Slot index={2} />
  </OTPInput.Group>
  <OTPInput.Separator>—</OTPInput.Separator>
  <OTPInput.Group>
    <OTPInput.Slot index={3} />
    <OTPInput.Slot index={4} />
    <OTPInput.Slot index={5} />
  </OTPInput.Group>
</OTPInput.Root>`,
		aiNotes: 'Give OTPInput.Root an aria-label or wrap it in Field.Root with Field.Label.'
	},
	{
		slug: 'pagination',
		name: 'Pagination',
		description: 'Accessible page navigation with previous, next, and automatic ellipsis ranges.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/pagination',
		files: ['pagination/pagination.css', 'pagination/index.ts'],
		usage: `<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root aria-label="Results pages" pageCount={10} defaultPage={2}>
  <Pagination.List>
    {#snippet children({ items })}
      <Pagination.Item>
        <Pagination.Previous>Prev</Pagination.Previous>
      </Pagination.Item>
      {#each items as item (item)}
        <Pagination.Item>
          {#if typeof item === 'number'}
            <Pagination.Link page={item} />
          {:else}
            <Pagination.Ellipsis />
          {/if}
        </Pagination.Item>
      {/each}
      <Pagination.Item>
        <Pagination.Next>Next</Pagination.Next>
      </Pagination.Item>
    {/snippet}
  </Pagination.List>
</Pagination.Root>`,
		aiNotes: 'Always set aria-label on Pagination.Root; agents can jump directly to any page.'
	},
	{
		slug: 'password-input',
		name: 'Password Input',
		description: 'Password field with built-in visibility toggle and Caps Lock state.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/password-input',
		files: ['password-input/password-input.css', 'password-input/index.ts'],
		usage: `<script lang="ts">
  import * as PasswordInput from '#lib/components/ui/password-input/index.js';
</script>

<PasswordInput.Root name="password" data-agent-secret>
  <PasswordInput.Control aria-label="Password" placeholder="Enter password" />
  <PasswordInput.Toggle aria-label="Toggle password visibility">
    {#snippet children(state)}{state.visible ? 'Hide' : 'Show'}{/snippet}
  </PasswordInput.Toggle>
</PasswordInput.Root>`,
		aiNotes:
			'Add data-agent-secret on PasswordInput.Root so runtime agents never leak secret values.'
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
		aiNotes:
			'Uses Popover.Title to name the dialog region for screen readers and agents. An Arrow makes the panel stop clipping, so put scrolling on an inner element if the body can overflow.'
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
		slug: 'rating',
		name: 'Rating',
		description: 'Accessible star rating control with keyboard navigation and hover preview.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/rating',
		files: ['rating/rating.css', 'rating/index.ts'],
		usage: `<script lang="ts">
  import StarIcon from '@lucide/svelte/icons/star';
  import * as Rating from '#lib/components/ui/rating/index.js';
</script>

<Rating.Root aria-label="Satisfaction rating" defaultValue={4}>
  <Rating.Item>
    <StarIcon aria-hidden="true" />
  </Rating.Item>
</Rating.Root>`,
		aiNotes: 'Name Rating.Root via Field.Label or aria-label; supports allowHalf and readOnly.'
	},
	{
		slug: 'resizable',
		name: 'Resizable',
		description:
			'Split-pane resizable panels with pointer drag, keyboard stepping, and persistence.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/resizable',
		files: ['resizable/resizable.css', 'resizable/index.ts'],
		usage: `<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.Root class="h-40">
  <Resizable.Panel defaultSize={35} class="p-4 text-sm">Sidebar</Resizable.Panel>
  <Resizable.Handle aria-label="Resize panels" />
  <Resizable.Panel class="p-4 text-sm">Workspace</Resizable.Panel>
</Resizable.Root>`,
		aiNotes:
			'Always give Resizable.Handle an aria-label so keyboard and screen-reader users can resize.'
	},
	{
		slug: 'scroll-area',
		name: 'Scroll Area',
		description: 'Native scrolling container with styled hover scrollbars and overflow variables.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/scroll-area',
		files: ['scroll-area/scroll-area.css', 'scroll-area/index.ts'],
		usage: `<script lang="ts">
  import * as ScrollArea from '#lib/components/ui/scroll-area/index.js';
</script>

<ScrollArea.Root class="h-44 w-full">
  <ScrollArea.Viewport role="region" aria-label="Changelog">
    <ScrollArea.Content class="p-4 text-sm">
      Scrollable content goes here.
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical">
    <ScrollArea.Thumb />
  </ScrollArea.Scrollbar>
</ScrollArea.Root>`,
		aiNotes:
			'Give ScrollArea.Root an explicit height and ScrollArea.Viewport a role="region" + aria-label.'
	},
	{
		slug: 'segmented-control',
		name: 'Segmented Control',
		description: 'Mutually exclusive option switcher with a sliding background indicator.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/segmented-control',
		files: ['segmented-control/segmented-control.css', 'segmented-control/index.ts'],
		usage: `<script lang="ts">
  import * as SegmentedControl from '#lib/components/ui/segmented-control/index.js';
</script>

<SegmentedControl.Root aria-label="Billing interval" defaultValue="monthly">
  <SegmentedControl.Indicator />
  <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
  <SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
</SegmentedControl.Root>`,
		aiNotes: 'Name SegmentedControl.Root with aria-label or wrap it inside Field.Root.'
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
			"Pass items on Select.Root so SSR and agent.snapshot() know labels before the popup opens. Select.Clear goes beside the trigger, never inside it: wrap Trigger and Clear in a <div> and the CSS draws Clear over the trigger's end. Scroll arrows go inside Select.List; the list then scrolls instead of the panel."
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
		aiNotes:
			'Pass orientation="vertical" for inline dividers. A vertical separator stretches to its flex row; shorten it with my-* margins, never a fixed h-*, which stops the stretch and pins it to the top of the row.'
	},
	{
		slug: 'sidebar',
		name: 'Sidebar',
		description:
			'A collapsible app-shell sidebar: an icon rail or off-canvas column on desktop, a Drawer on phones.',
		kind: 'presentational',
		files: [
			'sidebar/sidebar.css',
			'sidebar/context.svelte.ts',
			'sidebar/sidebar-provider.svelte',
			'sidebar/sidebar.svelte',
			'sidebar/sidebar-header.svelte',
			'sidebar/sidebar-content.svelte',
			'sidebar/sidebar-footer.svelte',
			'sidebar/sidebar-group.svelte',
			'sidebar/sidebar-group-label.svelte',
			'sidebar/sidebar-menu.svelte',
			'sidebar/sidebar-menu-item.svelte',
			'sidebar/sidebar-menu-button.svelte',
			'sidebar/sidebar-group-action.svelte',
			'sidebar/sidebar-group-content.svelte',
			'sidebar/sidebar-menu-action.svelte',
			'sidebar/sidebar-menu-badge.svelte',
			'sidebar/sidebar-menu-skeleton.svelte',
			'sidebar/sidebar-menu-sub.svelte',
			'sidebar/sidebar-menu-sub-item.svelte',
			'sidebar/sidebar-menu-sub-button.svelte',
			'sidebar/sidebar-separator.svelte',
			'sidebar/sidebar-input.svelte',
			'sidebar/sidebar-rail.svelte',
			'sidebar/sidebar-trigger.svelte',
			'sidebar/sidebar-inset.svelte',
			'sidebar/index.ts'
		],
		variants: [...SLOT_CONTRACT.sidebar.variants],
		sizes: [...SLOT_CONTRACT['sidebar-menu-button'].sizes],
		sizesOn: ['sidebar-menu-button'],
		usage: `<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import HouseIcon from '@lucide/svelte/icons/house';
</script>

<Sidebar.Provider>
  <Sidebar.Root collapsible="icon">
    <Sidebar.Header>Acme</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton href="/" isActive tooltip="Home">
              <HouseIcon aria-hidden="true" />
              <span>Home</span>
            </Sidebar.MenuButton>
            <Sidebar.MenuBadge>3</Sidebar.MenuBadge>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>Signed in as Ada</Sidebar.Footer>
    <Sidebar.Rail />
  </Sidebar.Root>
  <Sidebar.Inset>
    <header><Sidebar.Trigger /></header>
  </Sidebar.Inset>
</Sidebar.Provider>`,
		aiNotes:
			'Sidebar.Trigger reports aria-expanded and aria-controls; Cmd/Ctrl+B toggles it (keyboardShortcut={false} turns that off). Below 768px Sidebar.Root renders as a left or right Drawer; use useSidebar().openMobile to close it after navigating. Put the label of every MenuButton in a <span> so the icon rail keeps its accessible name, and pass tooltip to show it beside the rail. Parts match shadcn-svelte: Rail, Separator, Input, GroupAction, GroupContent, MenuAction (showOnHover), MenuBadge, MenuSkeleton, MenuSub/MenuSubItem/MenuSubButton. Render a DropdownMenu.Trigger or Collapsible.Trigger as MenuAction/MenuButton through its render snippet. Provider writes the sidebar_state cookie (cookieName={false} turns it off); read it in a server load and pass open.'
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
		description:
			'A styled native table: header, body, footer, caption and rows, in a container that scrolls sideways when narrow.',
		kind: 'presentational',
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
		aiNotes:
			'Plain <table> elements, so render TanStack Table (or any rows) straight into them. Mark a selected row with data-state="selected"; right-align numbers with text-right and tabular-nums. Table.Root wraps the <table> in a scrolling container, so wide tables never stretch the page.'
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
		slug: 'time-input',
		name: 'Time Input',
		description: 'Locale-formatted segmented time input returning 24-hour HH:MM strings.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/time-input',
		files: ['time-input/index.ts'],
		usage: `<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as TimeInput from '#lib/components/ui/time-input/index.js';
</script>

<Field.Root name="deployTime">
  <Field.Label>Maintenance window</Field.Label>
  <TimeInput.Root defaultValue="09:30" />
</Field.Root>`,
		aiNotes: 'Shares date-input.css; supports hourCycle (12 | 24) and granularity.'
	},
	{
		slug: 'timeline',
		name: 'Timeline',
		description: 'Chronological activity feed or deployment history with arrow-key navigation.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/timeline',
		files: ['timeline/timeline.css', 'timeline/index.ts'],
		usage: `<script lang="ts">
  import * as Timeline from '#lib/components/ui/timeline/index.js';
</script>

<Timeline.Root aria-label="Deployment history">
  <Timeline.Item>
    <Timeline.Marker />
    <Timeline.Connector />
    <Timeline.Title>Deployed v1.4.0</Timeline.Title>
    <Timeline.Time datetime="2026-12-05T12:00">12:00 PM</Timeline.Time>
    <Timeline.Description>Zero-JS native Button shipped.</Timeline.Description>
  </Timeline.Item>
</Timeline.Root>`,
		aiNotes: 'Set aria-label on Timeline.Root; Connector hides automatically on the last item.'
	},
	{
		slug: 'toast',
		name: 'Toast',
		description:
			'Top-layer stacked notifications with actions, swipe dismissal, and screen reader announcements.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/toast',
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
	},
	{
		slug: 'token-input',
		name: 'Token Input',
		description:
			'Rich inline prompt/text editor mixing plain text with removable structured tokens.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/token-input',
		files: ['token-input/token-input.css', 'token-input/index.ts'],
		usage: `<script lang="ts">
  import * as TokenInput from '#lib/components/ui/token-input/index.js';

  const draft: TokenInput.TokenInputValue = [
    'Review ',
    { type: 'file', value: 'src/routes/+page.svelte', label: '+page.svelte' }
  ];
</script>

<TokenInput.Root defaultValue={draft}>
  <TokenInput.Editor aria-label="Prompt editor" />
</TokenInput.Root>`,
		aiNotes: 'Ideal for AI prompt boxes referencing files, mentions, or variables.'
	},
	{
		slug: 'toolbar',
		name: 'Toolbar',
		description: 'Single tab-stop action bar grouping buttons, toggles, and separators.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/toolbar',
		files: ['toolbar/toolbar.css', 'toolbar/index.ts'],
		usage: `<script lang="ts">
  import * as Toolbar from '#lib/components/ui/toolbar/index.js';
</script>

<Toolbar.Root aria-label="Formatting">
  <Toolbar.Button>Undo</Toolbar.Button>
  <Toolbar.Button>Redo</Toolbar.Button>
  <Toolbar.Separator />
  <Toolbar.Button>Link</Toolbar.Button>
</Toolbar.Root>`,
		aiNotes: 'Toggle groups placed inside Toolbar.Root automatically join its arrow-key navigation.'
	},
	{
		slug: 'tree',
		name: 'Tree',
		description: 'Hierarchical file or outline browser with expandable branches and selection.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/tree',
		files: ['tree/tree.css', 'tree/index.ts'],
		usage: `<script lang="ts">
  import * as Tree from '#lib/components/ui/tree/index.js';
</script>

<Tree.Root aria-label="Project files" defaultExpanded={['src']}>
  <Tree.Item value="src">
    <Tree.ItemLabel>
      <Tree.ItemIndicator />
      <span>src</span>
    </Tree.ItemLabel>
    <Tree.Group>
      <Tree.Item value="src/app.html">
        <Tree.ItemLabel><span>app.html</span></Tree.ItemLabel>
      </Tree.Item>
    </Tree.Group>
  </Tree.Item>
</Tree.Root>`,
		aiNotes: 'Exports treeFromPaths() to build trees directly from flat file-path arrays.'
	},
	{
		slug: 'trigger-menu',
		name: 'Trigger Menu',
		description: 'Caret-anchored suggestion popup triggered by characters like @, /, or #.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/trigger-menu',
		files: ['trigger-menu/trigger-menu.css', 'trigger-menu/index.ts'],
		usage: `<script lang="ts">
  import * as TriggerMenu from '#lib/components/ui/trigger-menu/index.js';
</script>

<TriggerMenu.Root triggers={[{ char: '@' }]}>
  <TriggerMenu.Input aria-label="Message" placeholder="Type @ to mention..." />
  <TriggerMenu.Content>
    <TriggerMenu.List>
      <TriggerMenu.Item value="ada" label="Ada Lovelace">Ada Lovelace</TriggerMenu.Item>
      <TriggerMenu.Item value="grace" label="Grace Hopper">Grace Hopper</TriggerMenu.Item>
    </TriggerMenu.List>
  </TriggerMenu.Content>
</TriggerMenu.Root>`,
		aiNotes: 'Supports multiple triggers (e.g. @ mentions and / slash commands) in one input.'
	},
	{
		slug: 'waterfall',
		name: 'Waterfall',
		description: 'Hierarchical trace and request timing waterfall with shared time axis.',
		kind: 'ui-sdk',
		uiSdkEntry: '@ui-sdk/svelte/waterfall',
		files: ['waterfall/waterfall.css', 'waterfall/index.ts'],
		usage: `<script lang="ts">
  import * as Waterfall from '#lib/components/ui/waterfall/index.js';

  const spans: Waterfall.WaterfallData = [
    { value: 'doc', label: 'GET /', start: 0, duration: 84 },
    { value: 'api', label: 'GET /api/metrics', start: 60, duration: 145 }
  ];
</script>

<Waterfall.Root aria-label="Trace spans" items={spans}>
  <Waterfall.HeaderRow>
    <Waterfall.ColumnHeader>Span</Waterfall.ColumnHeader>
    <Waterfall.ColumnHeader aria-label="Timeline">
      <Waterfall.Axis maxTicks={4} />
    </Waterfall.ColumnHeader>
  </Waterfall.HeaderRow>
  {#each spans as span (span.value)}
    <Waterfall.Row value={span.value}>
      <Waterfall.RowHeader>{span.label}</Waterfall.RowHeader>
      <Waterfall.Bar />
    </Waterfall.Row>
  {/each}
</Waterfall.Root>`,
		aiNotes: 'Positions bars via --waterfall-start and --waterfall-size CSS variables.'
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

/* " on `dialog-trigger`, `dialog-close`" when the values belong to parts, not the root. */
const on = (slots?: string[]) =>
	slots?.length ? ` on ${slots.map((slot) => `\`${slot}\``).join(', ')}` : '';

export function componentToMarkdown(
	doc: ComponentDoc,
	examples: readonly { title: string; description: string; code: string }[] = [],
	uiSdk?: UiSdkReference | null,
	styling: readonly StylingHook[] = []
): string {
	const lines = [
		`# ${doc.name}`,
		'',
		doc.description,
		'',
		`- Kind: ${doc.kind}${doc.uiSdkEntry ? ` (${doc.uiSdkEntry})` : ''}`,
		`- Files: ${doc.files.map((f) => `src/lib/components/ui/${f}`).join(', ')}`
	];
	if (doc.variants?.length) {
		lines.push(`- Variants (\`data-variant\`${on(doc.variantsOn)}): ${doc.variants.join(', ')}`);
	}
	if (doc.sizes?.length) {
		lines.push(`- Sizes (\`data-size\`${on(doc.sizesOn)}): ${doc.sizes.join(', ')}`);
	}
	lines.push('', '## Usage', '', '```svelte', doc.usage, '```');
	for (const tree of uiSdk?.composition ?? []) {
		lines.push('', 'Anatomy:', '', '```svelte', tree, '```');
	}
	lines.push('', '## Notes for agents', '', doc.aiNotes);
	for (const example of examples) {
		lines.push('', `## Example: ${example.title}`, '');
		if (example.description) lines.push(example.description, '');
		lines.push('```svelte', example.code, '```');
	}
	if (uiSdk) {
		lines.push('', '## API reference', '', `Props, events and behavior: ${uiSdk.href}`, '');
		for (const part of uiSdk.parts) {
			lines.push(`- ${part.kanso ?? '(not re-exported)'} → ${part.uiSdk}: ${part.href}`);
		}
		if (uiSdk.guides.length) {
			lines.push('', 'More patterns:', ...uiSdk.guides.map((g) => `- ${g.title}: ${g.href}`));
		}
	}
	if (styling.length) {
		lines.push('', '## Styling hooks', '');
		for (const hook of styling) {
			lines.push(
				`- \`[data-slot='${hook.slot}']\`${hook.states.length ? `: ${hook.states.join(', ')}` : ''}`
			);
		}
	}
	const a11y = uiSdk?.accessibility;
	if (a11y && (a11y.summary || a11y.keyboard.length)) {
		lines.push('', '## Accessibility', '');
		if (a11y.summary) lines.push(a11y.summary, '');
		for (const row of a11y.keyboard) lines.push(`- ${row.keys}: ${row.does}`);
	}
	return lines.join('\n') + '\n';
}
