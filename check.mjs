// Prints the share batches baked into hostInit, built without and with an absolute `import` for @acme/logger.
import { execSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

for (const absolute of ['', '1']) {
  execSync('npx vite build', { stdio: 'ignore', env: { ...process.env, ABSOLUTE_IMPORT: absolute } });
  const file = readdirSync('dist/assets').find((name) => name.startsWith('hostInit-'));
  const batches = readFileSync(`dist/assets/${file}`, 'utf8').match(/__mfHostInitShareBatches = (.*);/)[1];
  console.log(`${absolute ? 'absolute import' : 'tsconfig path  '}: ${batches}`);
}
