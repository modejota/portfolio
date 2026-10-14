// Renders the LaTeX CV sources in cv/ into public/cv/*.pdf.
// Requires a LaTeX distribution providing `pdflatex` on PATH (MiKTeX, TeX Live...).
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';
import latex from 'node-latex';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'cv');
const outDir = join(root, 'public', 'cv');

const cvs = [
  { source: 'main-en.tex', output: 'Jose-Alberto-Gomez-Garcia-CV-EN.pdf' },
  { source: 'main-es.tex', output: 'Jose-Alberto-Gomez-Garcia-CV-ES.pdf' },
];

await mkdir(outDir, { recursive: true });

for (const { source, output } of cvs) {
  const target = join(outDir, output);
  const tmp = `${target}.tmp`;
  try {
    const tex = await readFile(join(srcDir, source), 'utf8');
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
