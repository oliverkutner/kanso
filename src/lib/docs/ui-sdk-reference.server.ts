import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import type {
	AccessibilityRef,
	GuideRef,
	PartRef,
	StylingHook,
	UiSdkReference
} from './ui-sdk-types.js';

/*
 * Reads the docs and type declarations that ship inside @ui-sdk/svelte, so every component
 * page lists the installed version's parts and guides. Nothing here is hand-copied: updating
 * the package updates the reference, and a part ui-sdk adds shows up as "not re-exported".
 */

export const UI_SDK_DOCS = 'https://ui-sdk.dev/docs/svelte';

const require = createRequire(import.meta.url);
const pkgDir = path.dirname(require.resolve('@ui-sdk/svelte/package.json'));
const { version } = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8')) as {
	version: string;
};
const uiDir = path.resolve('src/lib/components/ui');

/* Sections every page has, or that Kanso covers itself (styling, installation). */
const SKIPPED_SECTIONS = new Set([
	'Installation',
	'Composition',
	'Usage',
	'Styling',
	'Data Attributes',
	'API Reference',
	'Accessibility'
]);

function anchor(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/* Runtime (non-type) exports of an entry, from its declaration file. */
function runtimeExports(entry: string): Set<string> {
	const file = path.join(pkgDir, 'dist', `${entry}.d.ts`);
	const names = new Set<string>();
	if (!fs.existsSync(file)) return names;
	const source = fs.readFileSync(file, 'utf8');
	for (const match of source.matchAll(/export\s+(type\s+)?\{([^}]*)\}/g)) {
		if (match[1]) continue;
		for (const spec of match[2].split(',')) {
			const item = spec.trim();
			if (!item || item.startsWith('type ')) continue;
			names.add(
				item
					.split(/\s+as\s+/)
					.pop()!
					.trim()
			);
		}
	}
	for (const match of source.matchAll(
		/export\s+(?:declare\s+)?(?:const|function|class)\s+(\w+)/g
	)) {
		names.add(match[1]);
	}
	return names;
}

/* Maps ui-sdk export name -> the name Kanso's index.ts exports it under. */
function kansoAliases(slug: string, entry: string): Map<string, string> {
	const dir = path.join(uiDir, slug);
	const aliases = new Map<string, string>();
	if (!fs.existsSync(dir)) return aliases;
	/* index.ts plus helpers it re-exports from, such as button/action-button.ts */
	const source = fs
		.readdirSync(dir)
		.filter((name) => name.endsWith('.ts') && !name.includes('.test.'))
		.map((name) => fs.readFileSync(path.join(dir, name), 'utf8'))
		.join('\n');
	const from = `'@ui-sdk/svelte/${entry}'`;
	const local = new Map<string, string>(); // local identifier -> ui-sdk name

	for (const match of source.matchAll(/import\s+\{([^}]*)\}\s+from\s+'([^']+)'/g)) {
		if (`'${match[2]}'` !== from) continue;
		for (const spec of match[1].split(',')) {
			const [original, renamed] = spec.trim().split(/\s+as\s+/);
			if (original) local.set((renamed ?? original).trim(), original.trim());
		}
	}
	for (const match of source.matchAll(/const\s+(\w+)\s*=\s*(\w+)\s+as\b/g)) {
		const original = local.get(match[2]);
		if (original) local.set(match[1], original);
	}
	for (const match of source.matchAll(/export\s+\{([^}]*)\}(?:\s+from\s+'([^']+)')?/g)) {
		const reexport = match[2] ? `'${match[2]}'` === from : true;
		for (const spec of match[1].split(',')) {
			const [name, alias] = spec.trim().split(/\s+as\s+/);
			if (!name) continue;
			const original = match[2] ? (reexport ? name.trim() : undefined) : local.get(name.trim());
			if (original) aliases.set(original, (alias ?? name).trim());
		}
	}
	return aliases;
}

export function getUiSdkReference(
	slug: string,
	uiSdkEntry: string | undefined,
	namespace: string | null
): UiSdkReference | null {
	if (!uiSdkEntry) return null;
	const entry = uiSdkEntry.replace('@ui-sdk/svelte/', '');
	const file = path.join(pkgDir, 'docs', 'components', `${entry}.md`);
	if (!fs.existsSync(file)) return null;

	const href = `${UI_SDK_DOCS}/components/${entry}`;
	const markdown = fs.readFileSync(file, 'utf8');
	const exports = runtimeExports(entry);
	const aliases = kansoAliases(slug, entry);

	const guides: GuideRef[] = [];
	const parts: PartRef[] = [];
	let inApi = false;

	for (const line of markdown.split('\n')) {
		const h2 = /^## (.+)$/.exec(line);
		if (h2) {
			const title = h2[1].trim();
			inApi = title === 'API Reference';
			if (!SKIPPED_SECTIONS.has(title)) guides.push({ title, href: `${href}#${anchor(title)}` });
			continue;
		}
		const h3 = inApi && /^### (.+)$/.exec(line);
		if (!h3) continue;
		const heading = h3[1].trim();
		for (const name of heading.split(/,\s*|\s+and\s+/)) {
			if (!exports.has(name)) continue;
			const alias = aliases.get(name);
			parts.push({
				uiSdk: name,
				kanso: alias ? (namespace ? `${namespace}.${alias}` : alias) : null,
				href: `${href}#${anchor(heading)}`
			});
		}
	}

	/* Every other runtime export (groups, separators, controllers…), so the table is the full surface. */
	const listed = new Set(parts.map((part) => part.uiSdk));
	for (const name of [...exports].sort()) {
		if (listed.has(name)) continue;
		const alias = aliases.get(name);
		parts.push({
			uiSdk: name,
			kanso: alias ? (namespace ? `${namespace}.${alias}` : alias) : null,
			href
		});
	}

	return {
		entry: uiSdkEntry,
		href,
		version,
		parts,
		guides,
		composition: compositionTrees(markdown, aliases, namespace),
		accessibility: accessibility(markdown)
	};
}

/* The body of one `## Title` section, up to the next h2. */
function section(markdown: string, title: string): string {
	const start = markdown.indexOf(`\n## ${title}\n`);
	if (start === -1) return '';
	const body = markdown.slice(start + title.length + 5);
	const end = body.search(/\n## /);
	return end === -1 ? body : body.slice(0, end);
}

function plainText(markdown: string): string {
	return markdown
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/\s+/g, ' ')
		.trim();
}

/* ui-sdk's ```text trees, with each export renamed to what Kanso's index.ts calls it. */
function compositionTrees(
	markdown: string,
	aliases: Map<string, string>,
	namespace: string | null
): string[] {
	const names = [...aliases.keys()].sort((a, b) => b.length - a.length);
	const rename = (tree: string) =>
		names.length === 0
			? tree
			: tree.replace(new RegExp(`\\b(${names.join('|')})\\b`, 'g'), (name) => {
					const alias = aliases.get(name)!;
					return namespace ? `${namespace}.${alias}` : alias;
				});
	return [...section(markdown, 'Composition').matchAll(/```text\n([\s\S]*?)```/g)].map((m) =>
		rename(m[1].trimEnd())
	);
}

function accessibility(markdown: string): AccessibilityRef | null {
	const body = section(markdown, 'Accessibility');
	if (!body) return null;
	const [intro, ...rest] = body.split(/\n### /);
	const keyboardBlock = rest.find((block) => block.startsWith('Keyboard')) ?? '';
	const keyboard = keyboardBlock
		.split('\n')
		.filter((line) => line.startsWith('|') && !/^\|\s*-/.test(line))
		.slice(1)
		.map((line) =>
			line
				.split('|')
				.slice(1, -1)
				.map((cell) => plainText(cell))
		)
		.filter((cells) => cells.length >= 2)
		.map(([keys, does]) => ({ keys, does }));
	const firstParagraph = (text: string) =>
		plainText(
			text
				.trim()
				.split(/\n\s*\n/)
				.find((p) => p.trim() && !p.trim().startsWith('|')) ?? ''
		);
	return {
		summary: firstParagraph(intro),
		keyboardNote: firstParagraph(keyboardBlock.replace(/^Keyboard\n/, '')),
		keyboard
	};
}

/*
 * Reads a component's own stylesheets: every part it styles (a top-level rule that starts
 * with [data-slot='…']) and the state attributes ([data-open], [data-pressed]…) its rules react to.
 * Compound selectors such as [data-slot='drawer-content'][data-sidebar] restyle another
 * component's part, so they are left out.
 */
export function getStylingHooks(slug: string): StylingHook[] {
	const dir = path.join(uiDir, slug);
	if (!fs.existsSync(dir)) return [];
	const hooks = new Map<string, Set<string>>();
	for (const name of fs.readdirSync(dir).filter((file) => file.endsWith('.css'))) {
		let current: string[] = [];
		let selecting = false;
		for (const line of fs.readFileSync(path.join(dir, name), 'utf8').split('\n')) {
			const topLevel = /^\t[^\t}]/.test(line);
			if (topLevel && !selecting) {
				current = [];
				selecting = !line.includes('{');
				if (line.trimStart().startsWith('@')) continue;
			} else if (topLevel && selecting) {
				selecting = !line.includes('{');
			}
			if (topLevel) {
				for (const match of line.matchAll(/\[data-slot='([^']+)'\](?!\[)/g)) {
					current.push(match[1]);
					if (!hooks.has(match[1])) hooks.set(match[1], new Set());
				}
				continue;
			}
			for (const match of line.matchAll(/\[data-([a-z-]+)(?:='[^']*')?\]/g)) {
				if (['slot', 'variant', 'size'].includes(match[1])) continue;
				for (const slot of current) hooks.get(slot)!.add(`data-${match[1]}`);
			}
		}
	}
	/* dialog.css also styles alert-dialog-*: those parts are listed on Alert Dialog's page. */
	const others = fs
		.readdirSync(uiDir, { withFileTypes: true })
		.filter((entry) => entry.isDirectory() && entry.name !== slug)
		.map((entry) => entry.name);
	const ownedElsewhere = (slot: string) =>
		others.some(
			(other) => other.length > slug.length && (slot === other || slot.startsWith(`${other}-`))
		);
	return [...hooks]
		.filter(([slot]) => !ownedElsewhere(slot))
		.map(([slot, states]) => ({ slot, states: [...states].sort() }));
}

/* Parts Kanso adds itself (plain Svelte files), e.g. Card.Header or Dialog.Footer, with the
   elements each renders: every tag that carries a data-slot, outermost first. */
export function getKansoParts(
	slug: string,
	namespace: string | null
): { name: string; renders: string | null }[] {
	const file = path.join(uiDir, slug, 'index.ts');
	if (!fs.existsSync(file)) return [];
	const source = fs.readFileSync(file, 'utf8');
	const parts: { name: string; renders: string | null }[] = [];
	for (const match of source.matchAll(
		/export\s+\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+'\.\/([^']+\.svelte)'/g
	)) {
		const component = fs.readFileSync(path.join(uiDir, slug, match[2]), 'utf8');
		const tags = [...component.matchAll(/<([a-z][\w-]*)\b[^>]*?\bdata-slot=/g)].map(
			(tag) => `<${tag[1]}>`
		);
		parts.push({ name: match[1], renders: tags.length ? [...new Set(tags)].join(' › ') : null });
	}
	for (const match of source.matchAll(/export\s+const\s+(\w+)\s*=\s*Raw\w+/g)) {
		parts.push({ name: match[1], renders: null });
	}
	return parts.map((part) => ({
		...part,
		name: namespace ? `${namespace}.${part.name}` : part.name
	}));
}
