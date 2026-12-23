#!/usr/bin/env node
/**
 * Installs SheetXL the ways the docs tell people to, into throwaway home directories, and checks
 * what landed. Reads the public `sheetxl/skills` repo and npm, so it checks what is live, not this
 * working tree: run it after a release (checklist step 6) or before an announcement.
 *
 *   node packages/skills/scripts/check-install.mjs [--keep]
 *
 * 1. `npx -y skills add sheetxl/skills -g --all`: each skill lands once, at the top of its own
 *    folder, for the universal `.agents` location and for Claude Code.
 * 2. Claude Code plugin (skipped when `claude` is not on PATH): marketplace add, install, the
 *    plugin carries every skill, and its `.mcp.json` pins the `@sheetxl/mcp` version on npm
 *    `latest`.
 *
 * Neither step touches your own configuration: HOME, USERPROFILE and CLAUDE_CONFIG_DIR point into
 * a temp directory. `--keep` leaves it for inspection.
 */
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

const keep = process.argv.includes('--keep');
/** The skills the repo publishes, by folder name (`scripts/build.mjs`, `SKILLS`). */
const SKILLS = ['sheetxl', 'build-spreadsheet-app'];
const root = mkdtempSync(path.join(os.tmpdir(), 'sheetxl-install-'));
const failures = [];
const check = (ok, message) => {
  console.log(`${ok ? '  ok  ' : '  FAIL'} ${message}`);
  if (!ok) failures.push(message);
};
const run = (command, env, cwd) =>
  execSync(command, { cwd, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf-8' });

/** Every SKILL.md under `dir`, as paths relative to it. */
function skillFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'SKILL.md') out.push(path.relative(dir, full).replace(/\\/g, '/'));
    }
  };
  if (existsSync(dir)) walk(dir);
  return out;
}

const latest = run('npm view @sheetxl/mcp version').trim();
console.log(`@sheetxl/mcp latest: ${latest}`);

// 1. skills add
{
  console.log('\nskills add');
  const home = path.join(root, 'skills-home');
  const cwd = path.join(home, 'project');
  mkdirSync(cwd, { recursive: true });
  run('npx -y skills add sheetxl/skills -g --all -y', { HOME: home, USERPROFILE: home }, cwd);

  for (const base of ['.agents/skills', '.claude/skills']) {
    for (const name of SKILLS) {
      const skill = path.join(home, base, name);
      const file = path.join(skill, 'SKILL.md');
      check(existsSync(file), `${base}/${name}/SKILL.md exists`);
      const text = existsSync(file) ? readFileSync(file, 'utf-8') : '';
      check(new RegExp(`^name:\\s*${name}\\s*$`, 'm').test(text), `${base}/${name}/SKILL.md declares name: ${name}`);
      check(existsSync(path.join(skill, 'references', 'ui-app.md')), `${base}/${name}/references/ came with it`);
    }
  }
  // Agents load the SKILL.md at the top of each folder under the skills root: each skill once, and
  // nothing else of the repo copied in beside it.
  const roots = readdirSync(path.join(home, '.agents', 'skills'))
    .filter(name => existsSync(path.join(home, '.agents', 'skills', name, 'SKILL.md')))
    .sort();
  check(roots.join() === [...SKILLS].sort().join(), `skill folders under .agents/skills are ${SKILLS.join(', ')} (found: ${roots.join(', ') || 'none'})`);
  for (const name of roots) {
    const nested = skillFiles(path.join(home, '.agents', 'skills', name)).filter(f => f !== 'SKILL.md');
    check(nested.length === 0, `${name} holds no nested SKILL.md${nested.length ? ` (found: ${nested.join(', ')})` : ''}`);
  }
}

// 2. Claude Code plugin
{
  console.log('\nClaude Code plugin');
  let claude = true;
  try {
    run('claude --version');
  } catch {
    claude = false;
  }
  if (!claude) {
    console.log('  skip `claude` is not on PATH');
  } else {
    const config = path.join(root, 'claude-config');
    mkdirSync(config, { recursive: true });
    const env = { CLAUDE_CONFIG_DIR: config };
    run('claude plugin marketplace add sheetxl/skills', env);
    run('claude plugin install sheetxl@sheetxl', env);
    const list = run('claude plugin list', env);
    check(/sheetxl@sheetxl/.test(list) && /enabled/.test(list), 'sheetxl@sheetxl is installed and enabled');
    const version = list.match(/sheetxl@sheetxl[\s\S]*?Version:\s*(\S+)/)?.[1];
    check(version === latest, `plugin version ${version} matches @sheetxl/mcp latest ${latest}`);
    const cache = path.join(config, 'plugins', 'cache', 'sheetxl', 'sheetxl', version ?? '');
    const mcp = existsSync(path.join(cache, '.mcp.json')) ? JSON.parse(readFileSync(path.join(cache, '.mcp.json'), 'utf-8')) : null;
    check(mcp?.mcpServers?.sheetxl?.args?.includes(`@sheetxl/mcp@${latest}`), `.mcp.json pins @sheetxl/mcp@${latest}`);
    for (const name of SKILLS) {
      check(existsSync(path.join(cache, 'skills', name, 'SKILL.md')), `the plugin carries skills/${name}/SKILL.md`);
    }
  }
}

if (keep) console.log(`\nkept: ${root}`);
else rmSync(root, { recursive: true, force: true });

console.log(failures.length ? `\n${failures.length} check(s) failed` : '\nall checks passed');
process.exit(failures.length ? 1 : 0);
