import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import type { GuideRef, PartRef, UiSdkReference } from './ui-sdk-types.js';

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

	return { entry: uiSdkEntry, href, version, parts, guides };
}

/* Parts Kanso adds itself (plain Svelte files), e.g. Card.Header or Dialog.Footer. */
export function getKansoParts(slug: string, namespace: string | null): string[] {
	const file = path.join(uiDir, slug, 'index.ts');
	if (!fs.existsSync(file)) return [];
	const source = fs.readFileSync(file, 'utf8');
	const names: string[] = [];
	for (const match of source.matchAll(
		/export\s+\{\s*default\s+as\s+(\w+)\s*\}\s+from\s+'\.\/[^']+\.svelte'/g
	)) {
		names.push(match[1]);
	}
	for (const match of source.matchAll(/export\s+const\s+(\w+)\s*=\s*Raw\w+/g)) names.push(match[1]);
	return names.map((name) => (namespace ? `${namespace}.${name}` : name));
}
