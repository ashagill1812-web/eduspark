import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const processes = [
  spawn(npmCmd, ['run', 'dev'], {
    cwd: path.join(rootDir, 'backend'),
    stdio: 'inherit',
    shell: process.platform === 'win32',
  }),
  spawn(npmCmd, ['run', 'dev'], {
    cwd: path.join(rootDir, 'frontend'),
    stdio: 'inherit',
    shell: process.platform === 'win32',
  }),
];

function shutdown(signal) {
  for (const proc of processes) {
    if (!proc.killed) {
      proc.kill(signal);
    }
  }
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

for (const proc of processes) {
  proc.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown('SIGTERM');
    }
  });
}
