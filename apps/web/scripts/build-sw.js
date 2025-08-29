#!/usr/bin/env node
import { build } from 'esbuild';
import { mkdir, cp } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, '../lib/sw/workbox.ts');
const out = resolve(__dirname, '../public/sw.js');

await mkdir(resolve(__dirname, '../public'), { recursive: true });

await build({
  entryPoints: [src],
  outfile: out,
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true
});

console.log('Built service worker ->', out);
