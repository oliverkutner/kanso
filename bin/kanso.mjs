#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const UI_ROOT = join(ROOT, 'src', 'lib', 'components', 'ui');

/* Keep in sync with the other copy (bin/kanso.mjs ↔ src/lib/docs/registry-payload.ts). */
const REGISTRY_DEPS = {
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

const CORE_FILES = [
	['src/lib/utils.ts', 'src/lib/utils.ts'],
	['src/lib/components/ui/contract.ts', 'src/lib/components/ui/contract.ts'],
	['src/lib/form.ts', 'src/lib/form.ts'],
	['src/lib/shortcuts.ts', 'src/lib/shortcuts.ts'],
	['src/lib/async-options.ts', 'src/lib/async-options.ts'],
	['src/app.d.ts', 'src/app.d.ts'],
	['src/routes/layout.css', 'src/routes/layout.css'],
	['skills/kanso/SKILL.md', '.agents/skills/kanso/SKILL.md']
];

function parseArgs(argv) {
	const flags = { dir: process.cwd(), registry: null, overwrite: false, all: false };
	const positional = [];
	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === '--dir' && argv[i + 1]) {
			flags.dir = resolve(argv[++i]);
		} else if (arg === '--registry' && argv[i + 1]) {
			flags.registry = argv[++i].replace(/\/$/, '');
		} else if (arg === '--overwrite' || arg === '-y') {
			flags.overwrite = true;
		} else if (arg === '--all') {
			flags.all = true;
		} else {
			positional.push(arg);
		}
	}
	return { command: positional[0], items: positional.slice(1), flags };
}

function writeTargetFile(targetDir, relPath, content, overwrite) {
	const fullPath = join(targetDir, relPath);
	if (existsSync(fullPath) && !overwrite) {
		return { path: relPath, status: 'skipped' };
	}
	mkdirSync(dirname(fullPath), { recursive: true });
	writeFileSync(fullPath, content, 'utf8');
	return { path: relPath, status: 'written' };
}

function listLocalComponents() {
	return readdirSync(UI_ROOT, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => d.name)
		.sort();
}

function loadLocalItem(slug) {
	const dir = join(UI_ROOT, slug);
	if (!existsSync(dir)) return null;

	const names = readdirSync(dir).sort();
	const files = names.map((name) => ({
		path: `src/lib/components/ui/${slug}/${name}`,
		content: readFileSync(join(dir, name), 'utf8')
	}));

	const usesUiSdk = files.some(
		(f) => f.content.includes("'@ui-sdk/svelte") || f.content.includes('"@ui-sdk/svelte')
	);
	for (const shared of ['src/lib/utils.ts', 'src/lib/components/ui/contract.ts']) {
		files.push({ path: shared, content: readFileSync(join(ROOT, shared), 'utf8') });
	}

	return {
		name: slug,
		dependencies: usesUiSdk ? ['@ui-sdk/core', '@ui-sdk/svelte'] : [],
		registryDependencies: REGISTRY_DEPS[slug] ?? [],
		files
	};
}

async function fetchJson(url) {
	const res = await fetch(url);
	if (!res.ok) {
		throw new Error(`HTTP ${res.status} fetching ${url}`);
	}
	return res.json();
}

async function resolveItems(slugs, registryUrl) {
	const queue = [...slugs];
	const resolved = new Map();

	while (queue.length > 0) {
		const slug = queue.shift();
		if (resolved.has(slug)) continue;

		const item = registryUrl
			? await fetchJson(`${registryUrl}/r/${slug}.json`)
			: loadLocalItem(slug);

		if (!item) {
			throw new Error(`Unknown component "${slug}". Run "kanso list" to see available components.`);
		}

		resolved.set(slug, item);
		for (const dep of item.registryDependencies ?? []) {
			if (!resolved.has(dep)) queue.push(dep);
		}
	}

	return [...resolved.values()];
}

async function main() {
	const { command, items, flags } = parseArgs(process.argv.slice(2));

	if (!command || command === 'help' || command === '--help' || command === '-h') {
		console.log(`kanso — CSS-first, AI-ready Svelte 5 UI kit CLI

Usage:
  kanso list                         List all available components
  kanso init [--dir path]            Copy core tokens, types, utils, and SKILL.md
  kanso add <slug...> [--dir path]   Add components and auto-resolve dependencies
  kanso add --all [--dir path]       Add every component in the registry

Options:
  --dir <path>        Target project directory (default: cwd)
  --registry <url>    Fetch from remote Kanso registry (e.g. https://kanso.dev)
  --overwrite, -y     Overwrite existing files`);
		return;
	}

	if (command === 'list') {
		const list = flags.registry
			? (await fetchJson(`${flags.registry}/registry.json`)).items.map((i) => i.name)
			: listLocalComponents();
		for (const name of list) {
			console.log(name);
		}
		return;
	}

	if (command === 'init') {
		const coreFiles = flags.registry
			? (await fetchJson(`${flags.registry}/registry.json`)).coreFiles
			: CORE_FILES.map(([src, dest]) => ({
					path: dest,
					content: readFileSync(join(ROOT, src), 'utf8')
				}));

		for (const file of coreFiles) {
			const res = writeTargetFile(flags.dir, file.path, file.content, flags.overwrite);
			console.log(`${res.status === 'written' ? '+' : '='} ${res.path}`);
		}
		console.log(
			'\nNext: pnpm add @ui-sdk/core @ui-sdk/svelte @lucide/svelte @fontsource-variable/inter @fontsource-variable/geist-mono'
		);
		return;
	}

	if (command === 'add') {
		let targets = items;
		if (flags.all) {
			targets = flags.registry
				? (await fetchJson(`${flags.registry}/registry.json`)).items.map((i) => i.name)
				: listLocalComponents();
		}
		if (targets.length === 0) {
			console.error('Specify at least one component slug or --all.');
			process.exitCode = 1;
			return;
		}

		const resolved = await resolveItems(targets, flags.registry);
		const writtenPaths = new Set();
		const npmDeps = new Set();

		for (const item of resolved) {
			for (const dep of item.dependencies ?? []) npmDeps.add(dep);
			for (const file of item.files) {
				if (writtenPaths.has(file.path)) continue;
				writtenPaths.add(file.path);
				const res = writeTargetFile(flags.dir, file.path, file.content, flags.overwrite);
				console.log(`${res.status === 'written' ? '+' : '='} ${res.path}`);
			}
		}

		if (npmDeps.size > 0) {
			console.log(`\nDependencies: pnpm add ${[...npmDeps].join(' ')}`);
		}
		return;
	}

	console.error(`Unknown command "${command}". Run "kanso help".`);
	process.exitCode = 1;
}

main().catch((err) => {
	console.error(err instanceof Error ? err.message : String(err));
	process.exitCode = 1;
});
