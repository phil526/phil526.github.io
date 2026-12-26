import { build } from 'esbuild';
await build({ entryPoints: [new URL('src/hall.js', import.meta.url).pathname], bundle: true, minify: true, format: 'esm', target: ['es2020', 'safari15'], outfile: process.argv[2] || 'out/hall.js', legalComments: 'eof' });
