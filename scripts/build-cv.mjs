// Generates cv/main-{en,es}.tex from data/*.json and renders them into public/cv/*.pdf.
//   pnpm cv        -> generate .tex and compile PDFs (needs `pdflatex` on PATH: MiKTeX, TeX Live...)
//   pnpm cv:tex    -> generate the .tex files only
// The .tex files are generated: edit data/*.json or cv/template-*.tex instead.
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import latex from 'node-latex';
import { loadCvData, renderCv } from './lib/cv.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'cv');
const outDir = join(root, 'public', 'cv');
const texOnly = process.argv.includes('--tex-only');

const cvs = [
  { lang: 'en', source: 'main-en.tex', template: 'template-en.tex', output: 'Jose-Alberto-Gomez-Garcia-CV-EN.pdf' },
  { lang: 'es', source: 'main-es.tex', template: 'template-es.tex', output: 'Jose-Alberto-Gomez-Garcia-CV-ES.pdf' },
];

const data = await loadCvData(join(root, 'data'));
await mkdir(outDir, { recursive: true });

for (const { lang, source, template, output } of cvs) {
  const target = join(outDir, output);
  const tmp = `${target}.tmp`;
  try {
    const tex = renderCv(data, lang, await readFile(join(srcDir, template), 'utf8'));
    await writeFile(join(srcDir, source), tex);
    console.log(`✓ data -> cv/${source}`);
    if (texOnly) continue;
    await pipeline(
      latex(tex, { cmd: 'pdflatex', inputs: srcDir, passes: 2, args: ['-halt-on-error'] }),
      createWriteStream(tmp),
    );
    await rename(tmp, target);
    console.log(`✓ ${source} -> public/cv/${output}`);
  } catch (error) {
    await rm(tmp, { force: true });
    console.error(`✗ ${source} failed: ${error.message}`);
    process.exitCode = 1;
  }
}
