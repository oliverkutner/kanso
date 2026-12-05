import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';
import { SLOT_CONTRACT } from '../src/lib/components/ui/contract.ts';

const ROOT = resolve(import.meta.dirname, '..');
const PRERENDER_DIR = join(ROOT, '.svelte-kit', 'output', 'prerendered', 'pages');
const UI_DIR = join(ROOT, 'src', 'lib', 'components', 'ui');

describe('Kanso registry & AI distribution layer', () => {
	it('prerenders /llms.txt, /llms-full.txt, /skill.md, and /registry.json', () => {
		const llms = readFileSync(join(PRERENDER_DIR, 'llms.txt'), 'utf8');
		const llmsFull = readFileSync(join(PRERENDER_DIR, 'llms-full.txt'), 'utf8');
		const skill = readFileSync(join(PRERENDER_DIR, 'skill.md'), 'utf8');
		const registry = JSON.parse(readFileSync(join(PRERENDER_DIR, 'registry.json'), 'utf8'));

		assert.match(llms, /Unified Component Contract/);
		assert.match(llms, /\/skill\.md/);
		assert.match(llms, /\/docs\/benchmarks/);
		assert.match(llmsFull, /Full Component Reference/);
		assert.match(skill, /name: kanso/);
		assert.match(skill, /data-variant/);
		assert.match(skill, /ActionButton/);
		assert.match(skill, /href=/);
		assert.equal(registry.name, 'kanso');

		const uiFolders = readdirSync(UI_DIR, { withFileTypes: true })
			.filter((d) => d.isDirectory())
			.map((d) => d.name)
			.sort();

		const registryNames = registry.items.map((i) => i.name).sort();
		assert.deepEqual(registryNames, uiFolders);
	});

	it('prerenders every /r/<slug>.json with complete raw file contents', () => {
		const registry = JSON.parse(readFileSync(join(PRERENDER_DIR, 'registry.json'), 'utf8'));

		for (const entry of registry.items) {
			const payloadPath = join(PRERENDER_DIR, 'r', `${entry.name}.json`);
			assert.ok(existsSync(payloadPath), `Missing prerendered ${payloadPath}`);
			const payload = JSON.parse(readFileSync(payloadPath, 'utf8'));
			assert.equal(payload.name, entry.name);
			assert.ok(payload.files.length > 0, `${entry.name} has no files`);

			for (const file of payload.files) {
				assert.ok(file.content.trim().length > 0, `Empty file ${file.path}`);
				assert.doesNotMatch(
					payload.usage,
					/ (variant|size)=/,
					`${entry.name} usage still has non-unified variant=/size= prop`
				);
			}
		}
	});

	it('CLI init & add resolve cross-component dependencies into a clean project', () => {
		const tempDir = mkdtempSync(join(tmpdir(), 'kanso-cli-'));
		try {
			execFileSync(process.execPath, [join(ROOT, 'bin', 'kanso.mjs'), 'init', '--dir', tempDir], {
				encoding: 'utf8'
			});
			assert.ok(existsSync(join(tempDir, 'src/lib/utils.ts')));
			assert.ok(existsSync(join(tempDir, 'src/routes/layout.css')));
			assert.ok(existsSync(join(tempDir, '.agents/skills/kanso/SKILL.md')));

			const addOut = execFileSync(
				process.execPath,
				[
					join(ROOT, 'bin', 'kanso.mjs'),
					'add',
					'alert-dialog',
					'badge',
					'textarea',
					'--dir',
					tempDir
				],
				{ encoding: 'utf8' }
			);

			assert.match(addOut, /alert-dialog\/index\.ts/);
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/alert-dialog/index.ts')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/dialog/dialog.css')));
			assert.ok(
				existsSync(join(tempDir, 'src/lib/components/ui/button/button.css')),
				'alert-dialog → dialog → button: the shared button recipe must be installed'
			);
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/button/button.svelte')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/button/action-button.ts')));
			assert.match(addOut, /@ui-sdk\/svelte/);
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/textarea/index.ts')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/input/input.css')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/badge/badge.svelte')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/contract.ts')));
		} finally {
			rmSync(tempDir, { recursive: true, force: true });
		}
	});

	it('keeps SLOT_CONTRACT and component CSS in sync', () => {
		const cssBySlot = new Map();
		for (const dir of readdirSync(UI_DIR, { withFileTypes: true })) {
			if (!dir.isDirectory()) continue;
			for (const name of readdirSync(join(UI_DIR, dir.name))) {
				if (!name.endsWith('.css')) continue;
				const css = readFileSync(join(UI_DIR, dir.name, name), 'utf8');
				for (const [, slot] of css.matchAll(/data-slot='([^']+)'/g)) {
					cssBySlot.set(slot, (cssBySlot.get(slot) ?? '') + css);
				}
			}
		}

		for (const [slot, { variants, sizes }] of Object.entries(SLOT_CONTRACT)) {
			const css = cssBySlot.get(slot);
			assert.ok(css, `contract slot "${slot}" has no CSS`);
			for (const [attr, values] of [
				['data-variant', variants],
				['data-size', sizes]
			]) {
				for (const value of values) {
					if (value === 'default') continue;
					assert.ok(
						css.includes(`${attr}='${value}'`),
						`contract allows ${attr}="${value}" on "${slot}" but no CSS styles it`
					);
				}
			}
		}

		const allowed = new Set(
			Object.values(SLOT_CONTRACT).flatMap(({ variants, sizes }) => [
				...variants.map((v) => `data-variant='${v}'`),
				...sizes.map((v) => `data-size='${v}'`)
			])
		);
		for (const css of new Set(cssBySlot.values())) {
			for (const [match] of css.matchAll(/data-(?:variant|size)='[^']+'/g)) {
				assert.ok(allowed.has(match), `CSS styles ${match} but SLOT_CONTRACT does not list it`);
			}
		}
	});
});
