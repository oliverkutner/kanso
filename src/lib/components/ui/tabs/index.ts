import './tabs.css';
import { TabsList as UiTabsList } from '@ui-sdk/svelte/tabs';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const TabsList = UiTabsList as Styled<
	typeof UiTabsList,
	VariantOf<'tabs-list'>,
	SizeOf<'tabs-list'>
>;
export { TabsList as List };

export {
	Tabs as Root,
	TabsIndicator as Indicator,
	TabsPanel as Panel,
	TabsTab as Tab,
	TabsTabIcon as TabIcon,
	createTabsController as createController
} from '@ui-sdk/svelte/tabs';
export type {
	TabsApi,
	TabsChangeOptions,
	TabsController,
	TabsDirection,
	TabsIndicatorProps,
	TabsIndicatorState,
	TabsListState,
	TabsOptions,
	TabsOrientation,
	TabsPanelProps,
	TabsPanelState,
	TabsPrimitive,
	TabsState,
	TabsTabIconProps,
	TabsTabIconState,
	TabsTabProps,
	TabsTabState,
	TabsValueChangeReason
} from '@ui-sdk/svelte/tabs';
