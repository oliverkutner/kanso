import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, it } from 'node:test';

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
		assert.match(llmsFull, /Full Component Reference/);
		assert.match(skill, /name: kanso/);
		assert.match(skill, /data-variant/);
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
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/textarea/index.ts')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/input/input.css')));
			assert.ok(existsSync(join(tempDir, 'src/lib/components/ui/badge/badge.svelte')));
		} finally {
			rmSync(tempDir, { recursive: true, force: true });
		}
	});
});
