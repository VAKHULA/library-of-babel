/**
 * Connects the library to the page: renders the current page, reacts to the
 * controls and keeps the address (#language/page) in step.
 */

import { PAGE_LENGTH, createLibrary, hasLibrary } from './library.js'
import { translations } from './translations.js'

const LINE_LENGTH = 80

const $ = (selector) => document.querySelector(selector)
const $$ = (selector) => document.querySelectorAll(selector)

const searchForm = $('#search-form')
const searchInput = $('#search-input')
const statusLine = $('#status')
const pageLabel = $('#page-label')
const pageExponent = $('#page-exponent')
const jumpForm = $('#jump-form')
const pageInput = $('#page-input')
const pageText = $('#page-text')

/* ── State ─────────────────────────────────────────────────────────────── */

let library
let strings
let currentPage = 0n

/* ── Language ──────────────────────────────────────────────────────────── */

function setLanguage(lang) {
  library = createLibrary(lang)
  strings = translations[lang]

  document.documentElement.lang = lang
  document.title = strings.docTitle
  for (const button of $$('[data-lang]')) {
    button.setAttribute('aria-current', button.dataset.lang === lang)
  }

  translatePage()
  searchForm.reset()
  fitSearchInput()
}

/** Fills every element marked with a data-i18n attribute in index.html. */
function translatePage() {
  const { alphabet } = library
  const facts = {
    pageLength: PAGE_LENGTH,
    chars: PAGE_LENGTH.toLocaleString(library.lang),
    size: alphabet.length,
    one: alphabet[1],
    two: alphabet[2],
    max: alphabet.length - 1,
    maxDigits: library.totalPages.toString().length.toLocaleString(library.lang),
  }

  for (const el of $$('[data-i18n]')) el.textContent = strings[el.dataset.i18n]
  for (const el of $$('[data-i18n-html]')) el.innerHTML = strings[el.dataset.i18nHtml](facts)
  for (const el of $$('[data-i18n-title]')) el.title = strings[el.dataset.i18nTitle]
  for (const el of $$('[data-i18n-label]')) el.ariaLabel = strings[el.dataset.i18nLabel]
  for (const el of $$('[data-i18n-placeholder]')) {
    el.placeholder = strings[el.dataset.i18nPlaceholder]
  }
}

/* ── Current page ──────────────────────────────────────────────────────── */

/** Shows a page, highlighting its first `matchLength` characters. */
function showPage(page, matchLength = 0) {
  currentPage = library.wrap(page)

  const digits = currentPage.toString()
  const label = abbreviate(digits)
  const hint = `${countDigits(digits.length)} — ${strings.clickToCopy}`

  pageInput.value = digits
  pageLabel.textContent = label
  pageLabel.title = hint
  pageLabel.ariaLabel = `${strings.page} ${label} — ${hint}`
  pageExponent.innerHTML = toScientific(digits)

  renderText(library.pageToText(currentPage), matchLength)
  announce('')
}

/** Shows a page and gives it an entry in the browser history. */
function goTo(page, matchLength) {
  showPage(page, matchLength)
  location.hash = currentHash()
}

function renderText(text, matchLength) {
  const mark = document.createElement('mark')
  mark.textContent = text.slice(0, matchLength)
  pageText.replaceChildren(...(matchLength ? [mark] : []), text.slice(matchLength))

  // Reading the layout between the two changes restarts the CSS animation.
  pageText.classList.remove('turn')
  void pageText.offsetWidth
  pageText.classList.add('turn')
}

function announce(message, { isEgg = false } = {}) {
  statusLine.textContent = message
  statusLine.classList.toggle('egg', isEgg)
}

/* ── Page number formatting ────────────────────────────────────────────── */

function abbreviate(digits) {
  return digits.length <= 24 ? digits : `${digits.slice(0, 9)}…${digits.slice(-9)}`
}

function countDigits(count) {
  const form = new Intl.PluralRules(library.lang).select(count)
  return `${count} ${strings.digits[form]}`
}

/** "12345" → "≈ 1.23 × 10⁴" as HTML. Short numbers need no approximation. */
function toScientific(digits) {
  if (digits.length <= 3) return ''
  const mantissa = Number(`${digits[0]}.${digits.slice(1, 15)}`)
  const formatted = mantissa.toLocaleString(library.lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `≈&nbsp;${formatted}&nbsp;×&nbsp;10<sup>${digits.length - 1}</sup>`
}

/* ── Address: #language/page ───────────────────────────────────────────── */

const currentHash = () => `#${library.lang}/${currentPage}`

/** Opens the page named in the address. Returns false if it names none. */
function openFromHash() {
  const [, lang, page] = location.hash.match(/^#([a-z]{2})\/(\d+)$/) ?? []
  if (!hasLibrary(lang)) return false

  if (lang !== library?.lang) setLanguage(lang)
  showPage(BigInt(page))
  return true
}

/* ── Search ────────────────────────────────────────────────────────────── */

function search(query) {
  // The library remembers its builder.
  const isEgg = /vakhula|вахула/i.test(query)
  const builder = library.lang === 'uk' ? 'вахула' : 'vakhula'

  const result = library.search(isEgg ? builder : query)
  if (!result) {
    announce(strings.invalid)
    return
  }
  goTo(result.page, result.length)

  if (isEgg) announce(strings.egg, { isEgg })
  else announce(result.isComplete ? strings.found : strings.foundPart)
}

function fitSearchInput() {
  searchInput.style.height = 'auto'
  searchInput.style.height = `${searchInput.scrollHeight}px`
}

/* ── Copy and download ─────────────────────────────────────────────────── */

function pageAsLines() {
  const lines = library.pageToText(currentPage).match(new RegExp(`.{1,${LINE_LENGTH}}`, 'g'))
  return lines.join('\n')
}

async function copy(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text)
    announce(successMessage)
  } catch {
    announce(strings.copyFailed)
  }
}

function downloadPage() {
  const digits = currentPage.toString()
  const shortNumber = digits.length > 16 ? `${digits.slice(0, 16)}…` : digits
  const content = `${strings.docTitle} — ${strings.page} ${digits}\n\n${pageAsLines()}\n`

  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }))
  link.download = `babel-${library.lang}-page-${shortNumber}.txt`
  link.click()
  URL.revokeObjectURL(link.href)
}

/* ── Events ────────────────────────────────────────────────────────────── */

const onClick = (selector, handler) => $(selector).addEventListener('click', handler)

onClick('#first-btn', () => goTo(0n))
onClick('#prev-btn', () => goTo(currentPage - 1n))
onClick('#next-btn', () => goTo(currentPage + 1n))
onClick('#last-btn', () => goTo(library.totalPages - 1n))
onClick('#random-btn', () => {
  goTo(library.randomPage())
  announce(strings.wandered)
})
onClick('#page-label', () => copy(currentPage.toString(), strings.numberCopied))
onClick('#copy-btn', () => copy(pageAsLines(), strings.textCopied))
onClick('#download-btn', downloadPage)

onClick('#languages', ({ target }) => {
  const lang = target.closest('[data-lang]')?.dataset.lang
  if (!lang || lang === library.lang) return
  setLanguage(lang)
  goTo(0n)
})

searchForm.addEventListener('submit', (event) => {
  event.preventDefault()
  search(searchInput.value)
})

searchInput.addEventListener('input', fitSearchInput)
window.addEventListener('resize', fitSearchInput)

searchInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey) return
  event.preventDefault()
  searchForm.requestSubmit()
})

jumpForm.addEventListener('submit', (event) => {
  event.preventDefault()
  const maxDigits = library.totalPages.toString().length
  const digits = pageInput.value.replace(/\D/g, '').slice(0, maxDigits)
  if (digits) goTo(BigInt(digits))
  else pageInput.value = currentPage
})

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  if (event.target.closest('input, textarea')) return
  if (event.key === 'ArrowLeft') goTo(currentPage - 1n)
  if (event.key === 'ArrowRight') goTo(currentPage + 1n)
})

window.addEventListener('hashchange', () => {
  // goTo() changes the address too; only react when someone else did.
  if (location.hash !== currentHash()) openFromHash()
})

/* ── Start ─────────────────────────────────────────────────────────────── */

if (!openFromHash()) {
  // replaceState, so that "back" leaves the site instead of an empty address.
  history.replaceState(null, '', '#en/0')
  openFromHash()
}
