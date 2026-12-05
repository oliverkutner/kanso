import './pagination.css';

export {
	Pagination as Root,
	PaginationEllipsis as Ellipsis,
	PaginationFirst as First,
	PaginationItem as Item,
	PaginationLast as Last,
	PaginationLink as Link,
	PaginationList as List,
	PaginationNext as Next,
	PaginationPrevious as Previous,
	createPaginationController as createController,
	paginationRange
} from '@ui-sdk/svelte/pagination';
export type {
	PaginationChangeOptions,
	PaginationController,
	PaginationLinkProps,
	PaginationLinkState,
	PaginationOptions,
	PaginationPageChangeReason,
	PaginationPrimitive,
	PaginationRangeItem,
	PaginationRangeOptions,
	PaginationState,
	PaginationStepState
} from '@ui-sdk/svelte/pagination';
