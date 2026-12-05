import '../button/button.css';
import './drawer.css';
import {
	DrawerTrigger as UiDrawerTrigger,
	DrawerClose as UiDrawerClose
} from '@ui-sdk/svelte/drawer';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const DrawerTrigger = UiDrawerTrigger as Styled<
	typeof UiDrawerTrigger,
	VariantOf<'drawer-trigger'>,
	SizeOf<'drawer-trigger'>
>;
export { DrawerTrigger as Trigger };

const DrawerClose = UiDrawerClose as Styled<
	typeof UiDrawerClose,
	VariantOf<'drawer-close'>,
	SizeOf<'drawer-close'>
>;
export { DrawerClose as Close };

/* Layout parts Kanso adds (plain <div>s), so shadcn-style markup works unchanged. */
export { default as Header } from './drawer-header.svelte';
export { default as Footer } from './drawer-footer.svelte';

export {
	Drawer as Root,
	DrawerBackdrop as Backdrop,
	DrawerContent as Content,
	DrawerHandle as Handle,
	DrawerTitle as Title,
	DrawerDescription as Description,
	DrawerShortcut as Shortcut,
	DrawerOutlet as Outlet,
	createDrawerController as createController,
	sheetPhysics
} from '@ui-sdk/svelte/drawer';
export type {
	DrawerApi,
	DrawerBackdropState,
	DrawerContentProps,
	DrawerContentState,
	DrawerController,
	DrawerDismissAttemptDetails,
	DrawerDismissReason,
	DrawerDriver,
	DrawerHandleState,
	DrawerKeyframes,
	DrawerOpenChangeReason,
	DrawerOptions,
	DrawerOutletProps,
	DrawerOutletState,
	DrawerPayloadChangeReason,
	DrawerPrimitive,
	DrawerSide,
	DrawerSnapPointChangeReason,
	DrawerTriggerProps,
	SheetPhysics,
	SnapPoint
} from '@ui-sdk/svelte/drawer';
