import { findContractViolations } from './contract.js';

/*
 * Dev-only: CSS silently ignores an unknown data-variant/data-size, so this marks the
 * element with [data-kanso-invalid] (outlined in layout.css) and warns once per value.
 * Catches what types can't: values built at runtime or set on raw markup.
 */
export function watchContract(root: HTMLElement = document.body): () => void {
	const warned = new Set<string>();
	let frame = 0;

	const scan = () => {
		frame = 0;
		for (const el of root.querySelectorAll('[data-kanso-invalid]')) {
			el.removeAttribute('data-kanso-invalid');
		}
		for (const v of findContractViolations(root)) {
			v.element.setAttribute('data-kanso-invalid', `${v.attribute}=${v.value}`);
			const key = `${v.slot}|${v.attribute}|${v.value}`;
			if (warned.has(key)) continue;
			warned.add(key);
			console.warn(
				`[kanso] ${v.attribute}="${v.value}" has no styles on data-slot="${v.slot}". ` +
					(v.allowed.length
						? `Allowed: ${v.allowed.join(', ')}.`
						: `This part takes no ${v.attribute}.`),
				v.element
			);
		}
	};

	const observer = new MutationObserver(() => {
		frame ||= requestAnimationFrame(scan);
	});
	observer.observe(root, {
		subtree: true,
		childList: true,
		attributeFilter: ['data-variant', 'data-size', 'data-slot']
	});
	scan();

	return () => {
		observer.disconnect();
		cancelAnimationFrame(frame);
	};
}
