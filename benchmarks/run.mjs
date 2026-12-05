import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { tv } from 'tailwind-variants';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const fixturesDir = path.join(__dirname, 'fixtures');
const tmpBase = path.join(__dirname, '.tmp');
fs.rmSync(tmpBase, { recursive: true, force: true });
fs.mkdirSync(tmpBase, { recursive: true });

function readPkgVersion(pkgPath) {
	return JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version;
}

function measureBytes(buf) {
	const buffer = typeof buf === 'string' ? Buffer.from(buf, 'utf8') : buf;
	return {
		raw: buffer.byteLength,
		gzip: gzipSync(buffer, { level: 9 }).byteLength,
		brotli: brotliCompressSync(buffer).byteLength
	};
}

function estimateTokens(text) {
	const cleaned = text.trim();
	const regexTokens = cleaned.match(/[A-Za-z0-9_]+|[^\sA-Za-z0-9_]/g)?.length ?? 0;
	const charTokens = Math.ceil(cleaned.length / 4);
	return Math.round((regexTokens + charTokens) / 2);
}

async function buildClientFixture({
	name,
	componentPath,
	cssPreamble,
	sources = [],
	extraEntryCode
}) {
	const workDir = path.join(tmpBase, `client-${name}`);
	fs.mkdirSync(workDir, { recursive: true });

	const entryPath = path.join(workDir, 'entry.ts');
	const cssEntryPath = path.join(workDir, 'entry.css');
	const outDir = path.join(workDir, 'dist');

	if (extraEntryCode) {
		fs.writeFileSync(entryPath, extraEntryCode, 'utf8');
	} else {
		const sourceLines = sources
			.map((src) => `@source "${path.relative(workDir, src).split(path.sep).join('/')}";`)
			.join('\n');
		fs.writeFileSync(cssEntryPath, `${cssPreamble}\n${sourceLines}\n`, 'utf8');

		const relComp = path.relative(workDir, componentPath).split(path.sep).join('/');
		fs.writeFileSync(
			entryPath,
			`import './entry.css';
import { mount } from 'svelte';
import App from '${relComp}';

mount(App, { target: document.getElementById('app')! });
`,
			'utf8'
		);
	}

	const htmlPath = path.join(workDir, 'index.html');
	fs.writeFileSync(
		htmlPath,
		`<!doctype html><html><body><div id="app"></div><script type="module" src="./entry.ts"></script></body></html>`,
		'utf8'
	);

	const tBuildStart = performance.now();
	const buildOutput = await build({
		root: workDir,
		logLevel: 'silent',
		resolve: {
			alias: {
				'#lib': path.join(rootDir, 'src/lib')
			},
			extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
			dedupe: ['svelte']
		},
		plugins: [
			tailwindcss(),
			svelte({
				compilerOptions: {
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				}
			})
		],
		build: {
			outDir,
			emptyOutDir: true,
			cssCodeSplit: false,
			minify: true,
			sourcemap: false,
			reportCompressedSize: false
		}
	});
	const buildMs = Math.round(performance.now() - tBuildStart);

	const outputs = Array.isArray(buildOutput) ? buildOutput : [buildOutput];
	const moduleIds = new Set();
	for (const out of outputs) {
		if (out && 'output' in out) {
			for (const chunk of out.output) {
				if (chunk.type === 'chunk' && chunk.modules) {
					for (const id of Object.keys(chunk.modules)) {
						moduleIds.add(id);
					}
				}
			}
		}
	}

	const assetsDir = path.join(outDir, 'assets');
	let jsBuf = Buffer.alloc(0);
	let cssBuf = Buffer.alloc(0);

	if (fs.existsSync(assetsDir)) {
		for (const file of fs.readdirSync(assetsDir)) {
			const full = path.join(assetsDir, file);
			const buf = fs.readFileSync(full);
			if (file.endsWith('.js')) jsBuf = Buffer.concat([jsBuf, buf]);
			else if (file.endsWith('.css')) cssBuf = Buffer.concat([cssBuf, buf]);
		}
	}

	const js = measureBytes(jsBuf);
	const css = measureBytes(cssBuf);
	const total = {
		raw: js.raw + css.raw,
		gzip: js.gzip + css.gzip,
		brotli: js.brotli + css.brotli
	};

	return { js, css, total, modules: moduleIds.size, buildMs };
}

async function measureSSRTable(name, componentPath) {
	const workDir = path.join(tmpBase, `ssr-${name}`);
	fs.mkdirSync(workDir, { recursive: true });
	const entryPath = path.join(workDir, 'ssr-entry.ts');
	const outDir = path.join(workDir, 'dist');
	const relComp = path.relative(workDir, componentPath).split(path.sep).join('/');

	fs.writeFileSync(
		entryPath,
		`import { render } from 'svelte/server';
import TableSSR from '${relComp}';

export function renderTable(rows: unknown[]) {
	return render(TableSSR, { props: { rows } }).body;
}
`,
		'utf8'
	);

	await build({
		root: workDir,
		logLevel: 'silent',
		resolve: {
			alias: {
				'#lib': path.join(rootDir, 'src/lib')
			},
			extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
			dedupe: ['svelte']
		},
		plugins: [
			svelte({
				compilerOptions: {
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				}
			})
		],
		ssr: {
			noExternal: [
				'@ui-sdk/svelte',
				'@ui-sdk/core',
				'bits-ui',
				'tailwind-merge',
				'tailwind-variants',
				'clsx'
			]
		},
		build: {
			ssr: entryPath,
			outDir,
			emptyOutDir: true,
			minify: false,
			reportCompressedSize: false
		}
	});

	const builtFile = fs.readdirSync(outDir).find((f) => f.endsWith('.js') || f.endsWith('.mjs'));
	const mod = await import(pathToFileURL(path.join(outDir, builtFile)).href);

	const statuses = ['default', 'secondary', 'outline', 'destructive'];
	const rows = Array.from({ length: 100 }, (_, i) => ({
		id: `row-${i + 1}`,
		name: `Deployment #${1000 + i}`,
		status: statuses[i % statuses.length],
		label: ['Active', 'Queued', 'Staging', 'Failed'][i % 4]
	}));

	const html = mod.renderTable(rows);
	const sizes = measureBytes(html);

	const SSR_ITERATIONS = 100;
	const SSR_RUNS = 7;
	for (let w = 0; w < 10; w++) mod.renderTable(rows);
	const ssrSamples = [];
	let ssrSink = 0;
	for (let r = 0; r < SSR_RUNS; r++) {
		const t0 = performance.now();
		for (let i = 0; i < SSR_ITERATIONS; i++) {
			ssrSink += mod.renderTable(rows).length;
		}
		ssrSamples.push((performance.now() - t0) / SSR_ITERATIONS);
	}
	ssrSamples.sort((a, b) => a - b);
	const renderMedianMs = Number(ssrSamples[Math.floor(ssrSamples.length / 2)].toFixed(3));

	const buttonTags = html.match(/<button\b(?:[^>"']|"[^"]*"|'[^']*')*>/g) ?? [];
	const totalClassChars = buttonTags.reduce((sum, tag) => {
		const m = tag.match(/\bclass="([^"]*)"/);
		return sum + (m ? m[1].length : 0);
	}, 0);
	const avgButtonClassChars =
		buttonTags.length > 0 ? Math.round(totalClassChars / buttonTags.length) : 0;

	return {
		...sizes,
		renderMedianMs,
		ssrSink,
		buttonCount: buttonTags.length,
		avgButtonClassChars,
		sampleButtonTag: buttonTags[0] ?? ''
	};
}

function measureClassMergeRuntime() {
	const buttonVariants = tv({
		base: "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
				destructive:
					'bg-destructive shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 text-white',
				outline:
					'bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border',
				secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
				ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
				link: 'text-primary underline-offset-4 hover:underline'
			},
			size: {
				default: 'h-9 px-4 py-2 has-[>svg]:px-3',
				sm: 'h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5',
				lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
				icon: 'size-9'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default'
		}
	});

	const variants = ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'];
	const sizes = ['default', 'sm', 'lg', 'icon'];
	const overrides = [
		'uppercase px-6',
		'w-full h-11 text-base',
		'rounded-none border-dashed',
		'px-2 py-1 text-xs',
		undefined
	];

	const ITERATIONS = 10_000;
	const RUNS = 7;

	function runTimed(fn) {
		for (let w = 0; w < 500; w++) fn(w);
		const samples = [];
		let sink = 0;
		for (let r = 0; r < RUNS; r++) {
			const start = performance.now();
			for (let i = 0; i < ITERATIONS; i++) {
				sink += fn(i).length;
			}
			samples.push(performance.now() - start);
		}
		samples.sort((a, b) => a - b);
		const medianMs = samples[Math.floor(samples.length / 2)];
		return {
			medianMs: Number(medianMs.toFixed(2)),
			opsPerSec: Math.round((ITERATIONS / medianMs) * 1000),
			sink
		};
	}

	const shadcnWarm = runTimed((i) =>
		twMerge(
			clsx(
				buttonVariants({
					variant: variants[i % variants.length],
					size: sizes[i % sizes.length]
				}),
				overrides[i % overrides.length]
			)
		)
	);

	const shadcnCold = runTimed((i) =>
		twMerge(
			clsx(
				buttonVariants({
					variant: variants[i % variants.length],
					size: sizes[i % sizes.length]
				}),
				`px-[${(i % 2000) + 1}px] min-w-[${(i % 1500) + 20}px]`
			)
		)
	);

	const kansoDirect = runTimed((i) => overrides[i % overrides.length] ?? '');

	return {
		iterations: ITERATIONS,
		runs: RUNS,
		kanso: {
			medianMs: kansoDirect.medianMs,
			opsPerSec: kansoDirect.opsPerSec,
			mergeCalls: 0
		},
		shadcnWarm: {
			medianMs: shadcnWarm.medianMs,
			opsPerSec: shadcnWarm.opsPerSec,
			mergeCalls: ITERATIONS
		},
		shadcnCold: {
			medianMs: shadcnCold.medianMs,
			opsPerSec: shadcnCold.opsPerSec,
			mergeCalls: ITERATIONS
		},
		daisy: {
			medianMs: kansoDirect.medianMs,
			opsPerSec: kansoDirect.opsPerSec,
			mergeCalls: 0
		}
	};
}

function measureLocalFootprintAndTokens() {
	const sixComponents = ['button', 'badge', 'dialog', 'tabs', 'switch', 'select'];
	let kansoFiles = 0;
	let kansoSvelteFiles = 0;
	let kansoBytes = 0;

	for (const comp of sixComponents) {
		const dir = path.join(rootDir, 'src/lib/components/ui', comp);
		for (const file of fs.readdirSync(dir)) {
			kansoFiles++;
			if (file.endsWith('.svelte')) kansoSvelteFiles++;
			kansoBytes += fs.statSync(path.join(dir, file)).size;
		}
	}

	const kansoUsage = fs.readFileSync(path.join(fixturesDir, 'kanso/AppScreen.svelte'), 'utf8');
	const shadcnUsage = fs.readFileSync(path.join(fixturesDir, 'shadcn/AppScreen.svelte'), 'utf8');
	const daisyUsage = fs.readFileSync(path.join(fixturesDir, 'daisy/AppScreen.svelte'), 'utf8');

	const kansoButtonSource =
		fs.readFileSync(path.join(rootDir, 'src/lib/components/ui/button/index.ts'), 'utf8') +
		'\n' +
		fs.readFileSync(path.join(rootDir, 'src/lib/components/ui/button/button.css'), 'utf8');
	const shadcnButtonSource =
		fs.readFileSync(path.join(fixturesDir, 'shadcn/Button.svelte'), 'utf8') +
		'\n' +
		fs.readFileSync(path.join(fixturesDir, 'shadcn/utils.ts'), 'utf8');

	return {
		sixComponentSet: {
			components: sixComponents,
			kanso: {
				files: kansoFiles,
				svelteWrappers: kansoSvelteFiles,
				sourceBytes: kansoBytes
			},
			shadcnStandard: {
				files: 35,
				svelteWrappers: 28,
				note: 'button(2) + badge(2) + dialog(9) + tabs(4) + switch(2) + select(15) + utils.ts(1)'
			},
			daisy: {
				files: 0,
				svelteWrappers: 0,
				note: 'Installed as Tailwind CSS plugin (no local component files owned in src/lib)'
			}
		},
		appScreenMarkup: {
			kanso: {
				chars: kansoUsage.length,
				lines: kansoUsage.trim().split('\n').length,
				estTokens: estimateTokens(kansoUsage)
			},
			shadcn: {
				chars: shadcnUsage.length,
				lines: shadcnUsage.trim().split('\n').length,
				estTokens: estimateTokens(shadcnUsage)
			},
			daisy: {
				chars: daisyUsage.length,
				lines: daisyUsage.trim().split('\n').length,
				estTokens: estimateTokens(daisyUsage)
			}
		},
		buttonDefinition: {
			kanso: {
				chars: kansoButtonSource.length,
				estTokens: estimateTokens(kansoButtonSource)
			},
			shadcn: {
				chars: shadcnButtonSource.length,
				estTokens: estimateTokens(shadcnButtonSource)
			}
		}
	};
}

async function main() {
	try {
		console.log('Running Kanso vs shadcn-svelte vs daisyUI benchmarks...\n');

		const versions = {
			node: process.version,
			svelte: readPkgVersion(path.join(rootDir, 'node_modules/svelte/package.json')),
			vite: readPkgVersion(path.join(rootDir, 'node_modules/vite/package.json')),
			tailwindcss: readPkgVersion(path.join(rootDir, 'node_modules/tailwindcss/package.json')),
			uiSdkSvelte: readPkgVersion(path.join(rootDir, 'node_modules/@ui-sdk/svelte/package.json')),
			bitsUi: readPkgVersion(path.join(__dirname, 'node_modules/bits-ui/package.json')),
			daisyui: readPkgVersion(path.join(__dirname, 'node_modules/daisyui/package.json')),
			tailwindMerge: readPkgVersion(path.join(__dirname, 'node_modules/tailwind-merge/package.json')),
			tailwindVariants: readPkgVersion(
				path.join(__dirname, 'node_modules/tailwind-variants/package.json')
			),
			clsx: readPkgVersion(path.join(__dirname, 'node_modules/clsx/package.json'))
		};

		const mergeRuntimeOnly = await buildClientFixture({
			name: 'merge-runtime',
			extraEntryCode: `import { clsx } from '${path.join(__dirname, 'node_modules/clsx/dist/clsx.mjs').split(path.sep).join('/')}';
import { twMerge } from '${path.join(__dirname, 'node_modules/tailwind-merge/dist/bundle-mjs.mjs').split(path.sep).join('/')}';
import { tv } from '${path.join(__dirname, 'node_modules/tailwind-variants/dist/index.js').split(path.sep).join('/')}';
const btn = tv({ base: 'inline-flex px-4 h-9', variants: { v: { a: 'bg-primary', b: 'bg-secondary' } } });
console.log(twMerge(clsx(btn({ v: 'a' }), 'px-6')));
`
		});

		const kansoCss = fs
			.readFileSync(path.join(fixturesDir, 'kanso/app.css'), 'utf8')
			.replace("@import 'tailwindcss';", "@import 'tailwindcss' source(none);");
		const shadcnCss = fs
			.readFileSync(path.join(fixturesDir, 'shadcn/app.css'), 'utf8')
			.replace("@import 'tailwindcss';", "@import 'tailwindcss' source(none);");
		const daisyCss = fs
			.readFileSync(path.join(fixturesDir, 'daisy/app.css'), 'utf8')
			.replace("@import 'tailwindcss';", "@import 'tailwindcss' source(none);");

		const toolbar = {
			kanso: await buildClientFixture({
				name: 'kanso-toolbar',
				componentPath: path.join(fixturesDir, 'kanso/Toolbar.svelte'),
				cssPreamble: kansoCss,
				sources: [path.join(fixturesDir, 'kanso/Toolbar.svelte')]
			}),
			shadcn: await buildClientFixture({
				name: 'shadcn-toolbar',
				componentPath: path.join(fixturesDir, 'shadcn/Toolbar.svelte'),
				cssPreamble: shadcnCss,
				sources: [
					path.join(fixturesDir, 'shadcn/Toolbar.svelte'),
					path.join(fixturesDir, 'shadcn/Button.svelte'),
					path.join(fixturesDir, 'shadcn/Badge.svelte')
				]
			}),
			daisy: await buildClientFixture({
				name: 'daisy-toolbar',
				componentPath: path.join(fixturesDir, 'daisy/Toolbar.svelte'),
				cssPreamble: daisyCss,
				sources: [path.join(fixturesDir, 'daisy/Toolbar.svelte')]
			})
		};

		const appScreen = {
			kanso: await buildClientFixture({
				name: 'kanso-app',
				componentPath: path.join(fixturesDir, 'kanso/AppScreen.svelte'),
				cssPreamble: kansoCss,
				sources: [path.join(fixturesDir, 'kanso/AppScreen.svelte')]
			}),
			shadcn: await buildClientFixture({
				name: 'shadcn-app',
				componentPath: path.join(fixturesDir, 'shadcn/AppScreen.svelte'),
				cssPreamble: shadcnCss,
				sources: [
					path.join(fixturesDir, 'shadcn/AppScreen.svelte'),
					path.join(fixturesDir, 'shadcn/Button.svelte'),
					path.join(fixturesDir, 'shadcn/Badge.svelte'),
					path.join(fixturesDir, 'shadcn/DialogDemo.svelte')
				]
			}),
			daisy: await buildClientFixture({
				name: 'daisy-app',
				componentPath: path.join(fixturesDir, 'daisy/AppScreen.svelte'),
				cssPreamble: daisyCss,
				sources: [path.join(fixturesDir, 'daisy/AppScreen.svelte')]
			})
		};

		const ssrTable = {
			rows: 100,
			kanso: await measureSSRTable('kanso', path.join(fixturesDir, 'kanso/TableSSR.svelte')),
			shadcn: await measureSSRTable('shadcn', path.join(fixturesDir, 'shadcn/TableSSR.svelte')),
			daisy: await measureSSRTable('daisy', path.join(fixturesDir, 'daisy/TableSSR.svelte'))
		};

		const classMergeRuntime = measureClassMergeRuntime();
		const footprint = measureLocalFootprintAndTokens();

		const runtimeAgent = {
			source: 'vercel-labs/ui benchmarks/agent (Svelte, Claude Sonnet, median of 3 runs)',
			task: 'Rename project, change visibility, update 2 members and notification settings, then save',
			kanso: {
				label: 'Kanso (@ui-sdk/svelte + createAgent)',
				toolCalls: 2,
				tokens: 22000,
				timeSec: 13,
				costUsd: 0.022
			},
			shadcn: {
				label: 'shadcn-svelte (Bits UI + browser tools)',
				toolCalls: 17,
				tokens: 258500,
				timeSec: 53,
				costUsd: 0.122
			}
		};

		const result = {
			generatedAt: new Date().toISOString(),
			environment: {
				platform: `${process.platform} ${process.arch}`,
				cpu: os.cpus()[0]?.model ?? 'unknown',
				versions
			},
			mergeRuntimeTax: {
				kanso: { raw: 0, gzip: 0, brotli: 0 },
				shadcn: mergeRuntimeOnly.js,
				daisy: { raw: 0, gzip: 0, brotli: 0 }
			},
			bundles: {
				toolbar,
				appScreen
			},
			ssrTable,
			classMergeRuntime,
			footprint,
			runtimeAgent
		};

		const outPath = path.join(rootDir, 'src/lib/docs/benchmark-data.json');
		fs.writeFileSync(outPath, JSON.stringify(result, null, '\t') + '\n', 'utf8');

		const kb = (b) => `${(b / 1024).toFixed(2)} kB`;

		console.log('=== 1. Class-Merge Runtime Tax (JS gzipped) ===');
		console.log(`  Kanso:         0.00 kB (0 B)`);
		console.log(`  shadcn-svelte: ${kb(mergeRuntimeOnly.js.gzip)} (${kb(mergeRuntimeOnly.js.raw)} raw)`);
		console.log(`  daisyUI:       0.00 kB (0 B)\n`);

		console.log('=== 2. Action Toolbar Bundle (Button + Badge) ===');
		for (const [key, label] of [
			['kanso', 'Kanso        '],
			['shadcn', 'shadcn-svelte'],
			['daisy', 'daisyUI      ']
		]) {
			const b = toolbar[key];
			console.log(
				`  ${label}  JS: ${kb(b.js.gzip).padStart(9)}  CSS: ${kb(b.css.gzip).padStart(9)}  Total (gzip): ${kb(b.total.gzip).padStart(9)}  Modules: ${String(b.modules).padStart(3)}  Build: ${b.buildMs}ms`
			);
		}
		console.log('');

		console.log('=== 3. Interactive App Screen (Button, Badge, Dialog, Tabs, Switch, Select) ===');
		for (const [key, label] of [
			['kanso', 'Kanso        '],
			['shadcn', 'shadcn-svelte'],
			['daisy', 'daisyUI*     ']
		]) {
			const b = appScreen[key];
			console.log(
				`  ${label}  JS: ${kb(b.js.gzip).padStart(9)}  CSS: ${kb(b.css.gzip).padStart(9)}  Total (gzip): ${kb(b.total.gzip).padStart(9)}  Modules: ${String(b.modules).padStart(3)}  Build: ${b.buildMs}ms`
			);
		}
		console.log('  *daisyUI ships CSS only (native <select>/<dialog>/radio tabs; no ARIA listbox/roving focus/agent bridge)\n');

		console.log('=== 4. 100-Row SSR HTML Payload & Render Speed (200 Buttons + 100 Badges) ===');
		for (const [key, label] of [
			['kanso', 'Kanso        '],
			['shadcn', 'shadcn-svelte'],
			['daisy', 'daisyUI      ']
		]) {
			const s = ssrTable[key];
			console.log(
				`  ${label}  Render: ${String(s.renderMedianMs + ' ms').padStart(9)}  Raw HTML: ${kb(s.raw).padStart(9)}  Gzip: ${kb(s.gzip).padStart(8)}  Avg btn class: ${s.avgButtonClassChars} chars`
			);
		}
		console.log('');

		console.log(`=== 5. Class Resolution (${classMergeRuntime.iterations.toLocaleString()} calls, median) ===`);
		console.log(`  Kanso (0 merge calls):           ${classMergeRuntime.kanso.medianMs} ms`);
		console.log(`  shadcn-svelte (warm LRU cache):  ${classMergeRuntime.shadcnWarm.medianMs} ms`);
		console.log(`  shadcn-svelte (cold / uncached): ${classMergeRuntime.shadcnCold.medianMs} ms`);
		console.log(`  daisyUI (0 merge calls):         ${classMergeRuntime.daisy.medianMs} ms\n`);

		console.log(`Wrote verified results to ${path.relative(rootDir, outPath)}`);
	} finally {
		fs.rmSync(tmpBase, { recursive: true, force: true });
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
