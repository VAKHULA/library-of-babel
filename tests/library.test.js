/** The arithmetic in js/library.js: page order, conversion and search. */

import assert from 'node:assert/strict'
import { PAGE_LENGTH, createLibrary, hasLibrary } from '../js/library.js'

const SYMBOLS = { en: 29, de: 33, it: 35, fr: 45, es: 36, uk: 37 }

/** The text of a page without the blanks after it. */
const read = (library, page) => library.pageToText(BigInt(page)).trimEnd()

/* ── Every language ────────────────────────────────────────────────────── */

for (const [lang, size] of Object.entries(SYMBOLS)) {
  const library = createLibrary(lang)
  const { alphabet, totalPages } = library
  const lastPage = totalPages - 1n

  assert.ok(hasLibrary(lang), `${lang}: has a library`)
  assert.equal(alphabet.length, size, `${lang}: size of the alphabet`)
  assert.equal(new Set(alphabet).size, size, `${lang}: no symbol appears twice`)
  assert.equal(totalPages, BigInt(size) ** 3200n, `${lang}: number of pages`)

  // The order of the pages: blank, one symbol, two symbols …
  assert.equal(library.pageToText(0n), ' '.repeat(PAGE_LENGTH), `${lang}: page 0 is blank`)
  for (let page = 1; page < size; page++) {
    assert.equal(read(library, page), alphabet[page], `${lang}: page ${page} is one symbol`)
  }
  const [, a, b] = alphabet
  assert.equal(read(library, size), ` ${a}`, `${lang}: first page with two symbols`)
  assert.equal(read(library, size + 1), a + a, `${lang}: second page with two symbols`)
  assert.equal(read(library, size + 2), b + a, `${lang}: the first letter changes fastest`)
  assert.equal(library.pageToText(lastPage), '.'.repeat(PAGE_LENGTH), `${lang}: last page`)

  // Text and number convert both ways, and a number is never shorter than its text.
  const pages = [0n, 1n, 12345n, lastPage, library.randomPage(), library.randomPage()]
  for (const page of pages) {
    const text = library.pageToText(page)
    assert.equal(text.length, PAGE_LENGTH, `${lang}: every page is full length`)
    assert.equal(library.textToPage(text), page, `${lang}: text leads back to its page`)
    assert.ok(`${page}`.length >= text.trimEnd().length, `${lang}: number is not shorter than text`)
    assert.ok(page >= 0n && page <= lastPage, `${lang}: page is inside the library`)
  }

  // Both ends of the library meet.
  assert.equal(library.wrap(-1n), lastPage, `${lang}: before the first page`)
  assert.equal(library.wrap(totalPages), 0n, `${lang}: after the last page`)
}

assert.equal(hasLibrary('xx'), false, 'unknown language')
assert.equal(hasLibrary(undefined), false, 'no language')
assert.equal(hasLibrary('toString'), false, 'name of an object method is not a language')

/* ── Search ────────────────────────────────────────────────────────────── */

const LONG_TEXT = 'x'.repeat(PAGE_LENGTH + 1)

// [language, query, text on the page that is found, whether nothing was left out]
const searches = [
  ['en', 'hello', 'hello', true],
  ['en', 'Hello, World.', 'hello, world.', true],
  ['en', '  many\n\tspaces  ', 'many spaces', true],
  ['en', 'hello 123!', 'hello', false],
  ['en', 'dash — here', 'dash here', false],
  ['en', LONG_TEXT, LONG_TEXT.slice(0, PAGE_LENGTH), false],
  ['de', 'Straße', 'straße', true],
  ['uk', 'п’ять', "п'ять", true],
  ['uk', 'пʼять', "п'ять", true],
  ['uk', 'и\u0306од', 'йод', true], // й typed as и and a separate breve
]

for (const [lang, query, text, isComplete] of searches) {
  const library = createLibrary(lang)
  const result = library.search(query)
  const name = `search for "${query.slice(0, 20)}"`

  assert.equal(read(library, result.page), text, `${name}: page holds the text and nothing else`)
  assert.equal(result.length, text.length, `${name}: length to highlight`)
  assert.equal(result.isComplete, isComplete, `${name}: whether something was left out`)
}

for (const query of ['', '   ', '123', 'привіт']) {
  assert.equal(createLibrary('en').search(query), null, `nothing to search for in "${query}"`)
}

/* ── Numbers given in the README ───────────────────────────────────────── */

assert.equal(createLibrary('uk').search('привіт').page, 1617568758n)
assert.equal(createLibrary('en').search('hello world').page, 1866191560337676n)
assert.equal(`${createLibrary('en').totalPages}`.length, 4680)
assert.equal(`${createLibrary('fr').totalPages}`.length, 5291)

console.log('✓ library')
