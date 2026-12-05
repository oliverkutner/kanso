/*
 * The single source of truth for which `data-variant` / `data-size` values each
 * `data-slot` accepts. Types, the dev guard, and the registry test all read it,
 * so a value added to CSS but not here fails the test suite.
 */
/* Every button-like part shares Button's recipe (button/button.css), so it shares its values too. */
const BUTTON = {
	variants: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'],
	sizes: ['default', 'sm', 'lg', 'icon', 'icon-sm', 'icon-lg']
} as const;

export const SLOT_CONTRACT = {
	button: BUTTON,
	badge: {
		variants: ['default', 'secondary', 'destructive', 'success', 'warning', 'outline', 'ghost'],
		sizes: []
	},
	alert: { variants: ['default', 'destructive', 'success', 'warning'], sizes: [] },
	avatar: { variants: [], sizes: ['default', 'sm', 'lg'] },
	card: { variants: [], sizes: ['default', 'sm'] },
	'dialog-trigger': BUTTON,
	'image-cropper-rotate': BUTTON,
	'image-cropper-flip': BUTTON,
	'dialog-close': BUTTON,
	'alert-dialog-trigger': BUTTON,
	'alert-dialog-close': BUTTON,
	'drawer-trigger': BUTTON,
	'drawer-close': BUTTON,
	'empty-media': { variants: ['default', 'icon'], sizes: [] },
	'menu-trigger': BUTTON,
	'menu-item': { variants: ['default', 'destructive'], sizes: [] },
	'menu-checkbox-item': { variants: ['default', 'destructive'], sizes: [] },
	'menu-radio-item': { variants: ['default', 'destructive'], sizes: [] },
	'meter-indicator': { variants: ['default', 'success', 'warning', 'destructive'], sizes: [] },
	input: { variants: [], sizes: ['default', 'sm', 'lg'] },
	'native-select': { variants: [], sizes: ['default', 'sm', 'lg'] },
	'popover-trigger': BUTTON,
	'popover-close': BUTTON,
	sidebar: { variants: ['default', 'floating', 'inset'], sizes: [] },
	'sidebar-menu-button': { variants: ['default', 'outline'], sizes: ['default', 'sm', 'lg'] },
	'sidebar-menu-sub-button': { variants: [], sizes: ['default', 'sm'] },
	'select-trigger': { variants: [], sizes: ['default', 'sm', 'lg'] },
	spinner: { variants: [], sizes: ['default', 'sm', 'lg'] },
	'tabs-list': { variants: ['default', 'underline'], sizes: [] },
	'toast-action': BUTTON,
	'tooltip-trigger': BUTTON,
	'toast-close': BUTTON,
	toggle: { variants: ['default', 'outline'], sizes: ['default', 'sm', 'lg'] }
} as const satisfies Record<string, { variants: readonly string[]; sizes: readonly string[] }>;

export type Slot = keyof typeof SLOT_CONTRACT;
export type VariantOf<S extends Slot> = (typeof SLOT_CONTRACT)[S]['variants'][number];
export type SizeOf<S extends Slot> = (typeof SLOT_CONTRACT)[S]['sizes'][number];

export interface ContractViolation {
	element: Element;
	slot: string;
	attribute: 'data-variant' | 'data-size';
	value: string;
	allowed: readonly string[];
}

/* Only elements with a data-slot are checked: bare markup may use data-* freely. */
export function findContractViolations(root: ParentNode = document): ContractViolation[] {
	const violations: ContractViolation[] = [];
	for (const element of root.querySelectorAll(
		'[data-slot][data-variant], [data-slot][data-size]'
	)) {
		const slot = element.getAttribute('data-slot')!;
		const entry = (
			SLOT_CONTRACT as Record<string, { variants: readonly string[]; sizes: readonly string[] }>
		)[slot];
		for (const [attribute, key] of [
			['data-variant', 'variants'],
			['data-size', 'sizes']
		] as const) {
			const value = element.getAttribute(attribute);
			if (value === null) continue;
			const allowed = entry?.[key] ?? [];
			if (!allowed.includes(value)) {
				violations.push({ element, slot, attribute, value, allowed });
			}
		}
	}
	return violations;
}
