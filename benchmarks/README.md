# Kanso Benchmarks

Reproducible Vite 8 + Svelte 5 + Tailwind CSS v4 benchmark suite comparing **Kanso**, **shadcn-svelte** (`bits-ui` + `tailwind-merge` + `tailwind-variants` + `clsx`), and **daisyUI 5**.

Competitor dependencies live exclusively in `benchmarks/package.json` so Kanso's root `package.json` remains free of `tailwind-merge`, `bits-ui`, and `daisyui`.

## Run locally

```bash
npm install --prefix benchmarks
pnpm bench
```

This builds all client fixtures with Vite 8 (using `source(none)` + explicit `@source` per fixture so Tailwind v4 scans only each fixture's files), server-renders an identical 100-row table via `svelte/server`, measures `tailwind-merge` + `tailwind-variants` class resolution, counts local component files, and writes the results to `src/lib/docs/benchmark-data.json`.
