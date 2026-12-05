import { getContext, setContext } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';

/* Below this width Sidebar.Root renders as a Drawer instead of a column. Keep in sync with sidebar.css. */
export const SIDEBAR_MOBILE_QUERY = 'max-width: 767px';

const KEY = Symbol('kanso-sidebar');

/*
 * Shared by every sidebar part under one Sidebar.Provider. Desktop and mobile keep
 * separate open states, as in shadcn: collapsing the column never opens the drawer.
 */
export class SidebarState {
	readonly id: string;
	openMobile = $state(false);
	/* Written by Sidebar.Root, so parts like MenuButton's tooltip know the layout. */
	side = $state<'left' | 'right'>('left');
	collapsible = $state<'offcanvas' | 'icon' | 'none'>('offcanvas');
	#getOpen: () => boolean;
	#setOpen: (open: boolean) => void;
	#mobile = new MediaQuery(SIDEBAR_MOBILE_QUERY, false);

	constructor(id: string, getOpen: () => boolean, setOpen: (open: boolean) => void) {
		this.id = id;
		this.#getOpen = getOpen;
		this.#setOpen = setOpen;
	}

	get open(): boolean {
		return this.#getOpen();
	}

	set open(value: boolean) {
		this.#setOpen(value);
	}

	get isMobile(): boolean {
		return this.#mobile.current;
	}

	get state(): 'expanded' | 'collapsed' {
		return this.open ? 'expanded' : 'collapsed';
	}

	/* True while the column is a collapsed icon rail: labels are hidden, tooltips take over. */
	get isIconRail(): boolean {
		return !this.isMobile && !this.open && this.collapsible === 'icon';
	}

	toggle = (): void => {
		if (this.isMobile) this.openMobile = !this.openMobile;
		else this.open = !this.open;
	};
}

export function setSidebar(state: SidebarState): SidebarState {
	return setContext(KEY, state);
}

/* For parts that also work outside a provider, like a MenuButton in a plain list. */
export function getSidebar(): SidebarState | undefined {
	return getContext<SidebarState | undefined>(KEY);
}

/* Read the nearest Sidebar.Provider, e.g. to build your own trigger or close the drawer after navigating. */
export function useSidebar(): SidebarState {
	const state = getContext<SidebarState | undefined>(KEY);
	if (!state) throw new Error('Sidebar parts must be rendered inside <Sidebar.Provider>.');
	return state;
}
