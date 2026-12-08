/**
 * Zero-dependency repository consistency checks.
 *
 *   npm run check   # node --check on both halves + these checks
 *   npm test        # these checks only
 *
 * Everything here is about the repository as a package, not about plugin
 * behavior: manifest targets, locale files, patch file, docs links, changelog
 * and CI wiring. The point is to keep the GitHub repository and the shipped
 * bundle in sync without adding a toolchain.
 */
import { readFileSync, existsSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, resolve, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const REPO_URL = 'https://github.com/ZSj925/dsh-plugin-memo-calendar'
const LOCAL_PATH_PATTERN = /(?:^|[^A-Za-z0-9_])[A-Za-z]:[\\/][^\s)'"`]*/
const failures = []
let total = 0

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

function check(name, run) {
  total++
  try {
    run()
    console.log(`PASS  ${name}`)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    failures.push(`${name}: ${message}`)
    console.log(`FAIL  ${name}  --  ${message}`)
  }
}

function repoPath(...parts) {
  return join(ROOT, ...parts)
}

function readText(relativePath) {
  const file = repoPath(relativePath)
  assert(existsSync(file), `${relativePath} is missing`)
  return readFileSync(file, 'utf8')
}

function readJson(relativePath) {
  const text = readText(relativePath)
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new Error(`${relativePath} is not valid JSON: ${error.message}`)
  }
}

function assertFile(relativePath, label = relativePath) {
  const file = repoPath(relativePath)
  assert(existsSync(file), `${label} is missing`)
  assert(statSync(file).isFile(), `${label} is not a file`)
}

// ---------- manifest ----------

const pkg = readJson('package.json')

check('package.json manifest metadata', () => {
  assert(pkg.name === 'dsh-plugin-memo-calendar', `unexpected name: ${pkg.name}`)
  assert(
    typeof pkg.version === 'string' && /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(pkg.version),
    `version is not semver: ${pkg.version}`,
  )
  assert(typeof pkg.description === 'string' && pkg.description.length > 20, 'description is missing or too short')
  assert(Array.isArray(pkg.keywords) && pkg.keywords.includes('dsh-plugin'), 'keywords must include "dsh-plugin"')
  assert(pkg.license === 'MIT', 'license must be MIT')
  assert(pkg.engines && pkg.engines.node === '>=20', 'engines.node must be ">=20"')
  assert(pkg.private === true, 'private must stay true (this bundle is installed from GitHub, not npm)')
  assert(pkg.author === 'ZSj925', 'author is missing')
  assert((pkg.homepage || '').startsWith(REPO_URL), 'homepage must point at the GitHub repository')
  assert(pkg.bugs && pkg.bugs.url === `${REPO_URL}/issues`, 'bugs.url must point at the GitHub issues')
  assert(pkg.repository && pkg.repository.url === `git+${REPO_URL}.git`, 'repository.url must point at this repository')
})

check('DSH bundle declarations point at existing files', () => {
  assert(pkg.type === 'module', 'package type must be "module"')
  assertFile(pkg.main, 'main')
  assert(pkg.dsh && pkg.dsh.bundle && pkg.dsh.bundle.patch, 'dsh.bundle.patch is missing')
  assertFile(pkg.dsh.bundle.patch, 'dsh.bundle.patch')
  assert(pkg.dsh.client && pkg.dsh.client.platform === 'web', 'dsh.client.platform must be "web"')
  assert(pkg.dsh.client.immediately === true, 'dsh.client.immediately must stay true')
})

check('package exports resolve to existing files', () => {
  assert(pkg.exports && typeof pkg.exports === 'object', 'exports is missing')
  for (const [key, value] of Object.entries(pkg.exports)) {
    const target = typeof value === 'string' ? value : value && value.default
    assert(typeof target === 'string', `exports["${key}"] has no default target`)
    if (target.includes('*')) {
      assert(target.startsWith('./') && target.endsWith('/*.json'), `unexpected wildcard export: ${target}`)
      continue
    }
    const file = repoPath(target.replace(/^\.\//, ''))
    assert(existsSync(file), `exports["${key}"] target is missing: ${target}`)
  }
})

// ---------- host/client bundle ----------

check('bundle patch inserts the memo-calendar row', () => {
  const patch = readText(pkg.dsh.bundle.patch)
  assert(/id:\s*memo-calendar\b/.test(patch), 'patch must insert id: memo-calendar')
  assert(new RegExp(`name:\\s*${pkg.name}\\b`).test(patch), `patch must insert name: ${pkg.name}`)
})

check('host half registers the documented HTTP routes', () => {
  const host = readText('lib/index.js')
  const routes = [...host.matchAll(/on\('(GET|POST)',\s*'([^']+)'/g)].map((match) => match[2])
  assert(routes.length === 14, `expected 14 registered routes, found ${routes.length}`)
  assert(routes.includes('ping') && routes.includes('list'), 'ping/list routes are missing')
  assert(
    routes.includes('restore') && routes.includes('longterm/restore'),
    'restore routes are missing (undo a completion)',
  )
  const readmeZh = readText('README.md')
  const readmeEn = readText('README.en.md')
  for (const route of routes) {
    const path = `/dsh-memo/api/${route}`
    assert(readmeZh.includes(path), `README.md does not document route ${path}`)
    assert(readmeEn.includes(path), `README.en.md does not document route ${path}`)
  }
})

// ---------- locales ----------

check('locale files are valid and complete', () => {
  for (const language of ['zh', 'en']) {
    const locale = readJson(`locale/${language}.json`)
    assert(locale.meta && typeof locale.meta.title === 'string' && locale.meta.title.length > 0, `locale/${language}.json is missing meta.title`)
    assert(
      typeof locale.meta.description === 'string' && locale.meta.description.length > 0,
      `locale/${language}.json is missing meta.description`,
    )
  }
  assert(/\.\/locale\/\*\.json/.test(JSON.stringify(pkg.exports)), 'package exports must expose locale/*.json')
})

// ---------- documentation ----------

function markdownTargets(markdown) {
  const targets = []
  const pattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  for (const match of markdown.matchAll(pattern)) {
    let target = match[1].trim()
    if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1)
    if (target.startsWith('#') || /^(https?:|mailto:|data:)/i.test(target)) continue
    target = target.split('#')[0].split('?')[0]
    if (target.length > 0) targets.push(target)
  }
  return targets
}

check('README relative links resolve inside the repository', () => {
  for (const readme of ['README.md', 'README.en.md']) {
    const markdown = readText(readme)
    assert(markdown.startsWith('# '), `${readme} must start with a level-1 heading`)
    for (const target of markdownTargets(markdown)) {
      assert(!LOCAL_PATH_PATTERN.test(target), `${readme} links to an absolute local path: ${target}`)
      const file = repoPath(decodeURIComponent(target))
      assert(existsSync(file), `${readme} links to a missing path: ${target}`)
    }
  }
})

check('README documents both language variants', () => {
  const zh = readText('README.md')
  const en = readText('README.en.md')
  assert(zh.includes('](README.en.md)'), 'README.md must link to README.en.md')
  assert(en.includes('](README.md)'), 'README.en.md must link to README.md')
  for (const link of ['CHANGELOG.md', 'CONTRIBUTING.md', 'LICENSE']) {
    assert(zh.includes(`(${link})`) || zh.includes(`<${link}>`), `README.md must link to ${link}`)
    assert(en.includes(`(${link})`) || en.includes(`<${link}>`), `README.en.md must link to ${link}`)
  }
})

check('README screenshots are real PNG files', () => {
  const markdown = readText('README.md') + readText('README.en.md')
  const images = markdownTargets(markdown).filter((target) => target.endsWith('.png'))
  assert(images.length >= 3, `expected at least 3 README screenshots, found ${images.length}`)
  for (const image of images) {
    const data = readFileSync(repoPath(decodeURIComponent(image)))
    assert(data.length > 4096, `${image} is suspiciously small (${data.length} bytes)`)
    assert(data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])), `${image} is not a PNG`)
  }
})

check('CHANGELOG documents the manifest version', () => {
  const changelog = readText('CHANGELOG.md')
  assert(changelog.includes('Keep a Changelog'), 'CHANGELOG.md must use the Keep a Changelog format')
  assert(changelog.includes('Semantic Versioning'), 'CHANGELOG.md must reference Semantic Versioning')
  assert(changelog.includes(`## [${pkg.version}]`), `CHANGELOG.md has no section for ${pkg.version}`)
  assert(changelog.includes('### Added') || changelog.includes('### Changed'), 'CHANGELOG.md has no change entries')
})

check('CONTRIBUTING guide exists', () => {
  const contributing = readText('CONTRIBUTING.md')
  assert(contributing.length > 500, 'CONTRIBUTING.md is too short to be useful')
  assert(contributing.includes('npm run check'), 'CONTRIBUTING.md must document npm run check')
})

check('no absolute local paths in tracked text files', () => {
  for (const relativePath of ['package.json', 'README.md', 'README.en.md', 'CHANGELOG.md', 'CONTRIBUTING.md']) {
    const text = readText(relativePath)
    const match = LOCAL_PATH_PATTERN.exec(text)
    assert(match === null, `${relativePath} contains an absolute local path: ${match && match[0]}`)
  }
})

// ---------- CI ----------

check('CI workflow runs the repository checks', () => {
  const workflow = readText('.github/workflows/ci.yml')
  assert(/on:/.test(workflow), 'workflow has no trigger')
  assert(/branches:\s*\[\s*main\s*\]/.test(workflow), 'workflow must run on main')
  assert(workflow.includes('actions/checkout@v4'), 'workflow must check out the repository')
  assert(workflow.includes('actions/setup-node@v4'), 'workflow must set up Node.js')
  assert(workflow.includes('npm run check'), 'workflow must run npm run check')
  assert(workflow.includes('npm test'), 'workflow must run npm test')
})

// ---------- git hygiene ----------

check('no dependency or build output is tracked', () => {
  let tracked = []
  try {
    tracked = execFileSync('git', ['ls-files'], { cwd: ROOT, encoding: 'utf8' })
      .split(/\r?\n/)
      .filter(Boolean)
  } catch {
    console.log('      (skipped: git is not available)')
    return
  }
  const offenders = tracked.filter(
    (file) =>
      file.startsWith(`node_modules${sep}`) ||
      file.startsWith('node_modules/') ||
      file.endsWith('.log') ||
      file === '.DS_Store' ||
      file.endsWith('.tmp'),
  )
  assert(offenders.length === 0, `tracked build/dependency files: ${offenders.join(', ')}`)
})

check('git ignore covers dependencies and local noise', () => {
  const ignore = readText('.gitignore')
  for (const entry of ['node_modules/', '.DS_Store', 'Thumbs.db']) {
    assert(ignore.includes(entry), `.gitignore must ignore ${entry}`)
  }
})

// ---------- result ----------

if (failures.length > 0) {
  console.error(`\n${failures.length}/${total} repository checks failed:`)
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exitCode = 1
} else {
  console.log(`\nAll ${total} repository checks passed.`)
}
