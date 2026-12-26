/** index.html fits the scripts: ids, languages, texts and linked files. */

import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { translations } from '../js/translations.js'

const root = new URL('../', import.meta.url)
const readFile = (path) => readFileSync(new URL(path, root), 'utf8')

const html = readFile('index.html')
const script = readFile('js/main.js')

/** All values the first group of a pattern has in a text. */
const findAll = (text, pattern) => Array.from(text.matchAll(pattern), (match) => match[1])

/** Text as a reader sees it: no tags, single spaces. */
const toPlainText = (source) =>
  source
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/* ── Ids ───────────────────────────────────────────────────────────────── */

const ids = findAll(html, /\sid="([^"]+)"/g)
assert.equal(new Set(ids).size, ids.length, 'no id appears twice')

const usedIds = findAll(script, /'#([a-z-]+)'/g)
assert.ok(usedIds.length > 0, 'main.js looks elements up by id')
for (const id of usedIds) assert.ok(ids.includes(id), `index.html has #${id}, used in main.js`)

/* ── Languages and texts ───────────────────────────────────────────────── */

const buttons = findAll(html, /data-lang="([^"]+)"/g)
assert.deepEqual(buttons, Object.keys(translations), 'one button for each language')

const usedKeys = findAll(html, /data-i18n[a-z-]*="([^"]+)"/g)
assert.ok(usedKeys.length > 0, 'index.html has texts to translate')
for (const key of usedKeys) assert.ok(key in translations.en, `there is a translation for "${key}"`)

// The English text written in index.html is the same as in translations.js.
const facts = {
  pageLength: 3200,
  chars: '3,200',
  size: 29,
  one: 'a',
  two: 'b',
  max: 28,
  maxDigits: '4,680',
}
const elements = html.matchAll(/<(\w+)[^>]*\sdata-i18n(?:-html)?="(\w+)"[^>]*>(.*?)<\/\1>/gs)
let compared = 0
for (const [, , key, content] of elements) {
  const value = translations.en[key]
  const expected = typeof value === 'function' ? value(facts) : value
  assert.equal(toPlainText(content), toPlainText(expected), `English text of "${key}"`)
  compared++
}
assert.equal(compared, findAll(html, /data-i18n(?:-html)?="(\w+)"/g).length, 'all texts compared')

/* ── Files ─────────────────────────────────────────────────────────────── */

const links = findAll(html, /(?:href|src)="([^"]+)"/g)
for (const path of [...links, 'preview.jpg', 'library.webp']) {
  assert.ok(existsSync(new URL(path, root)), `${path} exists`)
}

console.log('✓ markup')
