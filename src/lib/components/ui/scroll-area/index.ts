import './scroll-area.css';

export {
	ScrollArea as Root,
	ScrollAreaContent as Content,
	ScrollAreaCorner as Corner,
	ScrollAreaScrollToEnd as ScrollToEnd,
	ScrollAreaScrollbar as Scrollbar,
	ScrollAreaThumb as Thumb,
	ScrollAreaViewport as Viewport,
	createScrollAreaController as createController
} from '@ui-sdk/svelte/scroll-area';
export type {
	ScrollAreaController,
	ScrollAreaOptions,
	ScrollAreaPrimitive,
	ScrollAreaScrollOptions,
	ScrollAreaScrollToEndState,
	ScrollAreaScrollbarProps,
	ScrollAreaScrollbarState,
	ScrollAreaState,
	ScrollAreaThumbState,
	ScrollAreaType
} from '@ui-sdk/svelte/scroll-area';
