import { COMPONENTS, componentToMarkdown, type ComponentDoc } from './registry.js';
import rawSkillMd from '../../../skills/kanso/SKILL.md?raw';
import rawUtilsTs from '../utils.ts?raw';
import rawContractTs from '../components/ui/contract.ts?raw';
import rawFormTs from '../form.ts?raw';
import rawShortcutsTs from '../shortcuts.ts?raw';
import rawAsyncOptionsTs from '../async-options.ts?raw';
import rawAppDts from '../../app.d.ts?raw';
import rawLayoutCss from '../../routes/layout.css?raw';

const rawUiFiles = import.meta.glob<string>('/src/lib/components/ui/**/*.{ts,svelte,css}', {
	query: '?raw',
	import: 'default',
	eager: true
});

export const KANSO_SKILL_MD = rawSkillMd;

/* Every component types its data-variant/data-size from the contract via Styled in utils. */
const SHARED_UI_FILES = [
	{ path: 'src/lib/utils.ts', content: rawUtilsTs },
	{ path: 'src/lib/components/ui/contract.ts', content: rawContractTs }
];

export interface RegistryFile {
	path: string;
	content: string;
}

export interface RegistryItemPayload {
	name: string;
	title: string;
	description: string;
	kind: ComponentDoc['kind'];
	uiSdkEntry?: string;
	dependencies: string[];
	registryDependencies: string[];
	variants?: string[];
	sizes?: string[];
	variantsOn?: string[];
	sizesOn?: string[];
	aiNotes: string;
	usage: string;
	files: RegistryFile[];
}

/* Keep in sync with the other copy (bin/kanso.mjs ↔ src/lib/docs/registry-payload.ts). */
const REGISTRY_DEPS: Record<string, string[]> = {
	'alert-dialog': ['dialog'],
	/* Their triggers and close buttons are styled by the shared recipe in button.css. */
	dialog: ['button'],
	drawer: ['button'],
	popover: ['button'],
	tooltip: ['button'],
	toast: ['button'],
	'image-cropper': ['button'],
	textarea: ['input'],
	'date-picker': ['calendar'],
	menubar: ['dropdown-menu'],
	'dropdown-menu': ['button'],
	'time-input': ['date-input'],
	/* Phones get the Drawer; its Trigger is a Button. */
	sidebar: ['drawer', 'button', 'collapsible']
};

function getNpmDependencies(doc: ComponentDoc): string[] {
	if (doc.kind === 'ui-sdk') {
		return ['@ui-sdk/core', '@ui-sdk/svelte'];
	}
	return [];
}

function getRegistryDependencies(doc: ComponentDoc): string[] {
	return REGISTRY_DEPS[doc.slug] ?? [];
}

function resolveUiFile(relativePath: string): RegistryFile {
	const key = `/src/lib/components/ui/${relativePath}`;
	const content = rawUiFiles[key];
	if (content === undefined) {
		throw new Error(`Missing component source file in registry: ${key}`);
	}
	return {
		path: `src/lib/components/ui/${relativePath}`,
		content
	};
}

export function buildRegistryItem(slug: string): RegistryItemPayload | undefined {
	const doc = COMPONENTS.find((c) => c.slug === slug);
	if (!doc) return undefined;

	const files = [...doc.files.map(resolveUiFile), ...SHARED_UI_FILES];

	return {
		name: doc.slug,
		title: doc.name,
		description: doc.description,
		kind: doc.kind,
		uiSdkEntry: doc.uiSdkEntry,
		dependencies: getNpmDependencies(doc),
		registryDependencies: getRegistryDependencies(doc),
		variants: doc.variants,
		sizes: doc.sizes,
		variantsOn: doc.variantsOn,
		sizesOn: doc.sizesOn,
		aiNotes: doc.aiNotes,
		usage: doc.usage,
		files
	};
}

export function buildRegistryIndex() {
	return {
		name: 'kanso',
		version: '0.1.0',
		description:
			'CSS-first, zero-radius monochrome, AI-ready UI kit for Svelte 5, SvelteKit 3, and Tailwind CSS v4.',
		endpoints: {
			llms: '/llms.txt',
			llmsFull: '/llms-full.txt',
			skill: '/skill.md',
			itemTemplate: '/r/{name}.json'
		},
		coreFiles: [
			...SHARED_UI_FILES,
			{ path: 'src/lib/form.ts', content: rawFormTs },
			{ path: 'src/lib/shortcuts.ts', content: rawShortcutsTs },
			{ path: 'src/lib/async-options.ts', content: rawAsyncOptionsTs },
			{ path: 'src/app.d.ts', content: rawAppDts },
			{ path: 'src/routes/layout.css', content: rawLayoutCss },
			{ path: '.agents/skills/kanso/SKILL.md', content: rawSkillMd }
		],
		items: COMPONENTS.map((doc) => ({
			name: doc.slug,
			title: doc.name,
			description: doc.description,
			kind: doc.kind,
			uiSdkEntry: doc.uiSdkEntry,
			dependencies: getNpmDependencies(doc),
			registryDependencies: getRegistryDependencies(doc),
			variants: doc.variants,
			sizes: doc.sizes,
			variantsOn: doc.variantsOn,
			sizesOn: doc.sizesOn,
			files: doc.files.map((f) => `src/lib/components/ui/${f}`),
			url: `/r/${doc.slug}.json`
		}))
	};
}

export function buildLlmsFullText(
	extras: (
		doc: (typeof COMPONENTS)[number]
	) => Parameters<typeof componentToMarkdown>[1 | 2][] = () => []
): string {
	const sections = [
		rawSkillMd.trim(),
		'',
		'Forms guide (Formisch + Valibot, one example per control, server validation, arrays, remote form()): /docs/forms',
		'',
		'---',
		'',
		`# Full Component Reference (${COMPONENTS.length} Components)`,
		''
	];

	for (const doc of COMPONENTS) {
		const [examples, uiSdk] = extras(doc) as [
			Parameters<typeof componentToMarkdown>[1],
			Parameters<typeof componentToMarkdown>[2]
		];
		sections.push(componentToMarkdown(doc, examples, uiSdk));
		sections.push('');
	}

	return sections.join('\n');
}
