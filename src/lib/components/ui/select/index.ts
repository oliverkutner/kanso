import './select.css';
import { SelectTrigger as UiSelectTrigger } from '@ui-sdk/svelte/select';
import type { Styled } from '#lib/utils.js';
import type { SizeOf, VariantOf } from '../contract.js';

const SelectTrigger = UiSelectTrigger as Styled<
	typeof UiSelectTrigger,
	VariantOf<'select-trigger'>,
	SizeOf<'select-trigger'>
>;
export { SelectTrigger as Trigger };

export {
	Select as Root,
	SelectArrow as Arrow,
	SelectClear as Clear,
	SelectContent as Content,
	SelectEmpty as Empty,
	SelectGroup as Group,
	SelectGroupLabel as GroupLabel,
	SelectInput as Input,
	SelectItem as Item,
	SelectItemIcon as ItemIcon,
	SelectItemIndicator as ItemIndicator,
	SelectItemText as ItemText,
	SelectItems as Items,
	SelectLabel as Label,
	SelectList as List,
	SelectScrollDownArrow as ScrollDownArrow,
	SelectScrollUpArrow as ScrollUpArrow,
	SelectSelectAll as SelectAll,
	SelectSeparator as Separator,
	SelectStatus as Status,
	SelectValue as Value,
	SelectValueIcon as ValueIcon,
	createSelectController as createController
} from '@ui-sdk/svelte/select';
export type {
	ListAnnouncement,
	ListData,
	ListFilter,
	ListGroup,
	ListHighlightDetails,
	ListItem,
	ListSeparator,
	MatchSegment,
	SelectApi,
	SelectArrowState,
	SelectChangeOptions,
	SelectClearProps,
	SelectClearState,
	SelectContentProps,
	SelectContentState,
	SelectController,
	SelectDismissReason,
	SelectEmptyState,
	SelectInputState,
	SelectItemIconProps,
	SelectItemIconState,
	SelectItemIndicatorProps,
	SelectItemIndicatorState,
	SelectItemProps,
	SelectItemState,
	SelectItemTextState,
	SelectOpenChangeReason,
	SelectOptions,
	SelectPrimitive,
	SelectQueryChangeReason,
	SelectSelectAllState,
	SelectSharedOptions,
	SelectStatusState,
	SelectTriggerProps,
	SelectTriggerState,
	SelectValueChangeReason,
	SelectValueData,
	SelectValueProps,
	SelectValueState
} from '@ui-sdk/svelte/select';
