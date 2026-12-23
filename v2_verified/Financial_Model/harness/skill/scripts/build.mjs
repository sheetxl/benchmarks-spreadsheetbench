#!/usr/bin/env node
/**
 * Composes `build/` — the published `@sheetxl/skills` — from the source markdown.
 *
 * The package has no code, but it still publishes from `build/` like every other package, so the
 * source directory can stay `private: true` (`config/checkReleaseTargets.ts`) and the release
 * version lands in both the manifest and each skill's `SKILL.md` frontmatter (`sheetxl info`
 * compares that against the engine for staleness). The version is the root `package.json`'s, which
 * semantic-release writes before the build; a local build keeps the source's `0.0.0`, unless it is
 * published to a local registry (`SHEETXL_PUBLISH_VERSION`, config/publishLocal.ts).
 *
 * The source is one flat `references/` folder plus `SKILL.md`. The npm package ships the flat
 * folder, which the CLI (`sheetxl skills`) and the MCP server (`sheetxl://skills/*`) read in place.
 *
 * `build/` is also the whole of the `sheetxl/skills` repo (`.github/workflows/sync-skills.yml`),
 * which carries more than the package: `repo/` holds the Claude Code and Codex plugin
 * marketplaces and the `sheetxl` plugin, which bundles the skills with the MCP server at this same
 * version. npm publishes only the package's `files`.
 *
 * The skills themselves live only inside the plugin, one folder each (`SKILLS`). The repo root has
 * no `SKILL.md`: the `skills` CLI treats a root `SKILL.md` as a single-skill repo and stops looking,
 * while without one it finds every skill the marketplace's plugins declare. A skill folder installs
 * on its own, so each carries every reference and its links resolve without the other.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = join(pkgDir, 'build');
const referencesDir = join(pkgDir, 'references');
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

const rootVersion = readJson(join(pkgDir, '..', '..', 'package.json')).version;
const source = readJson(join(pkgDir, 'package.json'));
const version = process.env.SHEETXL_PUBLISH_VERSION
  || (!rootVersion || rootVersion === 'local' ? source.version : rootVersion);

/**
 * The installable skills: each one's folder name, and the source document that becomes its
 * `SKILL.md`. An entry point under `references/` links its siblings as `x.md`; at the top of a
 * skill folder those are `references/x.md`.
 */
const SKILLS = [
  { name: 'sheetxl', entry: join(pkgDir, 'SKILL.md'), inReferences: false },
  { name: 'build-spreadsheet-app', entry: join(referencesDir, 'build-app.md'), inReferences: true },
];

/** Sets `name:` and `version:` in a frontmatter block, adding `version:` after `name:` if absent. */
function stampFrontmatter(text, name) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`The entry for skill '${name}' has no frontmatter.`);
  let block = match[1];
  if (!/^name:/m.test(block)) throw new Error(`The entry for skill '${name}' has no \`name:\`.`);
  block = block.replace(/^name:.*$/m, `name: ${name}`);
  block = /^version:/m.test(block)
    ? block.replace(/^version:.*$/m, `version: ${version}`)
    : block.replace(/^name:.*$/m, `$&\nversion: ${version}`);
  return text.replace(match[1], block);
}

/** Rewrites sibling links (`](x.md` and `](x.md#…`) to point into `references/`. */
const rebaseLinks = (text) => text.replace(/\]\(((?!references\/|https?:|#)[a-z0-9-]+\.md)/g, '](references/$1');

rmSync(buildDir, { recursive: true, force: true });
mkdirSync(buildDir, { recursive: true });

cpSync(referencesDir, join(buildDir, 'references'), { recursive: true });
for (const file of ['README.md', 'LICENSE.md']) cpSync(join(pkgDir, file), join(buildDir, file));

const { private: _private, privateRepo: _privateRepo, scripts: _scripts, devDependencies: _dev, ...manifest } = source;
writeFileSync(join(buildDir, 'package.json'), JSON.stringify({ ...manifest, version }, null, 2) + '\n');

// The plugin manifests, with `{{version}}` stamped — the plugin's own version and the
// `@sheetxl/mcp` it runs, so an install never pairs these skills with another release's server.
const overlay = join(pkgDir, 'repo');
for (const entry of readdirSync(overlay, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const from = join(entry.parentPath, entry.name);
  const to = join(buildDir, from.slice(overlay.length));
  mkdirSync(dirname(to), { recursive: true });
  writeFileSync(to, readFileSync(from, 'utf8').replaceAll('{{version}}', version));
}

for (const skill of SKILLS) {
  const dir = join(buildDir, 'plugins', 'sheetxl', 'skills', skill.name);
  mkdirSync(dir, { recursive: true });
  let text = stampFrontmatter(readFileSync(skill.entry, 'utf8'), skill.name);
  if (skill.inReferences) text = rebaseLinks(text);
  writeFileSync(join(dir, 'SKILL.md'), text);
  cpSync(referencesDir, join(dir, 'references'), { recursive: true });
}

console.log(`[skills] composed build/ at ${version}: ${SKILLS.map((s) => s.name).join(', ')}`);
