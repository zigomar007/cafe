import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const staticIndex = existsSync('index.html') ? readFileSync('index.html') : null;
try {
  cpSync('app.html', 'index.html');
  execFileSync('vite', ['build'], { stdio: 'inherit' });
} finally {
  if (staticIndex !== null) writeFileSync('index.html', staticIndex);
}
