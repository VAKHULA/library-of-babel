/** The texts in js/translations.js: every language is complete. */

import assert from 'node:assert/strict'
import { hasLibrary } from '../js/library.js'
import { translations } from '../js/translations.js'

const LONGEST_NUMBER = 5291 // digits, in the French library

const facts = {
  pageLength: 3200,
  chars: '3,200',
  size: 29,
  one: 'a',
  two: 'b',
  max: 28,
  maxDigits: '4,680',
}

const keys = Object.keys(translations.en).sort()

for (const [lang, strings] of Object.entries(translations)) {
  assert.ok(hasLibrary(lang), `${lang}: has a library`)
  assert.deepEqual(Object.keys(strings).sort(), keys, `${lang}: same keys as in English`)

  for (const [key, value] of Object.entries(strings)) {
    if (key === 'digits') continue
    assert.equal(
      typeof value,
      typeof translations.en[key],
      `${lang}.${key}: same type as in English`,
    )

    const text = typeof value === 'function' ? value(facts) : value
    assert.ok(text.trim(), `${lang}.${key}: is not empty`)
    assert.doesNotMatch(text, /undefined|\$\{/, `${lang}.${key}: every placeholder is filled in`)
  }

  // "1 digit", "2 digits": there is a form for every length a number can have.
  const rules = new Intl.PluralRules(lang)
  for (let count = 1; count <= LONGEST_NUMBER; count++) {
    assert.ok(strings.digits[rules.select(count)], `${lang}.digits: form for ${count}`)
  }
}

console.log('✓ translations')
