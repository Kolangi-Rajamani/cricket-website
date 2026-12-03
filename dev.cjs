const { spawn } = require('node:child_process');
const path = require('node:path');

const root = __dirname;
const children = [];
let stopping = false;

function stop(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children) {
    if (child.exitCode === null) child.kill();
  }
}

function start(name, script, cwd, args = []) {
  const child = spawn(process.execPath, [script, ...args], {
    cwd: path.join(root, cwd),
    stdio: 'inherit',
  });
  children.push(child);

  child.on('error', (error) => {
    console.error(`Unable to start ${name}:`, error);
    stop(1);
  });
  child.on('exit', (code) => {
    if (!stopping) {
      console.error(`${name} stopped${code === 0 ? '' : ` with exit code ${code}`}.`);
      stop(code || 1);
    }
  });
}

process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());

start('Backend', 'server.js', 'backend');
start('Frontend', path.join('node_modules', 'vite', 'bin', 'vite.js'), 'frontend', ['--host', '127.0.0.1']);
