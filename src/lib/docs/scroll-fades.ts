import type { Attachment } from 'svelte/attachments';

/*
 * Marks the scroller's parent with data-scroll-top / data-scroll-bottom while
 * there is hidden content above or below, so edge fades show only then and
 * never dim the first or last item of a list at rest.
 */
export const scrollFades: Attachment<HTMLElement> = (node) => {
	const host = node.parentElement;
	if (!host) return;

	const update = () => {
		host.toggleAttribute('data-scroll-top', node.scrollTop > 0);
		host.toggleAttribute(
			'data-scroll-bottom',
			node.scrollTop + node.clientHeight < node.scrollHeight - 1
		);
	};

	update();
	node.addEventListener('scroll', update, { passive: true });
	const observer = new ResizeObserver(update);
	observer.observe(node);
	for (const child of node.children) observer.observe(child);

	return () => {
		node.removeEventListener('scroll', update);
		observer.disconnect();
	};
};
