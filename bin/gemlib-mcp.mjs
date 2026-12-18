#!/usr/bin/env node
/**
 * Thin MIT-licensed stdio launcher for the local Gemlib MCP server (`gemlib mcp`).
 *
 * Locates the installed Gemlib desktop core binary on macOS or Windows, wires the
 * desktop app's data directory so the Library registry stays in sync, and spawns
 * `gemlib mcp` over stdio with zero open network ports.
 */

import { execFileSync, spawn } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import { join, resolve } from 'node:path';

function isExecutableFile(p) {
  try {
    return Boolean(p) && existsSync(p) && statSync(p).isFile();
  } catch {
    return false;
  }
}

function findWindowsInstallLocation() {
  try {
    const out = execFileSync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\com.gemlib.desktop', '/v', 'InstallLocation'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    );
    const match = /InstallLocation\s+REG_SZ\s+(.+)/i.exec(out);
    return match?.[1]?.trim() || null;
  } catch {
    return null;
  }
}

function findOnPath(cmdName) {
  const pathEnv = process.env.PATH || '';
  const sep = platform() === 'win32' ? ';' : ':';
  for (const dir of pathEnv.split(sep)) {
    if (!dir) continue;
    const candidate = join(dir, cmdName);
    if (isExecutableFile(candidate)) return candidate;
  }
  return null;
}

function resolveGemlibBinary() {
  if (process.env.GEMLIB_BIN && isExecutableFile(process.env.GEMLIB_BIN)) {
    return resolve(process.env.GEMLIB_BIN);
  }

  const os = platform();
  if (os === 'darwin') {
    const candidates = [
      '/Applications/Gemlib.app/Contents/Resources/bin/gemlib',
      join(homedir(), 'Applications', 'Gemlib.app', 'Contents', 'Resources', 'bin', 'gemlib'),
    ];
    for (const c of candidates) {
      if (isExecutableFile(c)) return c;
    }
    return findOnPath('gemlib');
  }

  if (os === 'win32') {
    const candidates = [];
    const regLoc = findWindowsInstallLocation();
    if (regLoc) candidates.push(join(regLoc, 'bin', 'gemlib.exe'));
    if (process.env.LOCALAPPDATA) {
      candidates.push(join(process.env.LOCALAPPDATA, 'Programs', 'Gemlib', 'bin', 'gemlib.exe'));
    }
    for (const c of candidates) {
      if (isExecutableFile(c)) return c;
    }
    return findOnPath('gemlib.exe');
  }

  return findOnPath('gemlib');
}

function defaultUserDataDir() {
  const os = platform();
  if (os === 'darwin') {
    return join(homedir(), 'Library', 'Application Support', 'gemlib');
  }
  if (os === 'win32') {
    return join(process.env.APPDATA || join(homedir(), 'AppData', 'Roaming'), 'gemlib');
  }
  return join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'gemlib');
}

const args = process.argv.slice(2);
const binary = resolveGemlibBinary();

if (args.includes('--which')) {
  const userDataDir = process.env.GEMLIB_USER_DATA_DIR || defaultUserDataDir();
  process.stdout.write(
    `${JSON.stringify({
      ok: Boolean(binary),
      binary: binary || null,
      userDataDir,
      typeConfigDir: process.env.GEMLIB_TYPE_CONFIG_DIR || join(userDataDir, 'type_config'),
    })}\n`,
  );
  process.exit(binary ? 0 : 1);
}

if (!binary) {
  process.stderr.write(
    [
      'gemlib-mcp: Could not locate the local Gemlib desktop core binary.',
      'Install Gemlib for macOS or Windows (15-day free trial, no email required):',
      '  https://gemlib.app/download',
      'Or set GEMLIB_BIN to the path of your gemlib executable.',
      '',
    ].join('\n'),
  );
  process.exit(1);
}

const userDataDir = process.env.GEMLIB_USER_DATA_DIR || defaultUserDataDir();
const env = {
  ...process.env,
  GEMLIB_USER_DATA_DIR: userDataDir,
  GEMLIB_TYPE_CONFIG_DIR: process.env.GEMLIB_TYPE_CONFIG_DIR || join(userDataDir, 'type_config'),
  GEMLIB_COMPACT_OUTPUT: process.env.GEMLIB_COMPACT_OUTPUT || '1',
};

const child = spawn(binary, ['mcp', ...args], {
  stdio: 'inherit',
  env,
});

child.on('error', (err) => {
  process.stderr.write(`gemlib-mcp: Failed to launch ${binary}: ${err.message}\n`);
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
