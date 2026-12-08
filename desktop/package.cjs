const { spawnSync } = require('node:child_process');

const env = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value !== '')
);
const result = spawnSync(
  process.execPath,
  [require.resolve('electron-builder/out/cli/cli.js'), '--publish', 'never', ...process.argv.slice(2)],
  { env, stdio: 'inherit' }
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
