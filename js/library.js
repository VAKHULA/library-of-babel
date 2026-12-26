/**
 * The library's arithmetic. No DOM in here.
 *
 * A page's text is its page number, written in the library's alphabet: every
 * character is a digit in base `alphabet.length`, least significant first.
 * The space is zero, so page 0 is blank and the English library goes on with
 * "a", "b", … ".", " a", "aa", "ba" and so forth, each followed by blanks.
 * Text and numbers therefore convert both ways, and nothing has to be stored.
 */

export const PAGE_LENGTH = 3200

const LETTERS = {
  en: 'abcdefghijklmnopqrstuvwxyz',
  de: 'abcdefghijklmnopqrstuvwxyzäöüß',
  it: 'abcdefghijklmnopqrstuvwxyzàèéìòù',
  fr: 'abcdefghijklmnopqrstuvwxyzàâæçéèêëîïôœùûüÿ',
  es: 'abcdefghijklmnopqrstuvwxyzáéíñóúü',
  uk: "абвгґдеєжзиіїйклмнопрстуфхцчшщьюя'",
}

export const hasLibrary = (lang) => Object.hasOwn(LETTERS, lang)

export function createLibrary(lang) {
  const alphabet = ` ${LETTERS[lang]},.`
  const base = BigInt(alphabet.length)
  const totalPages = base ** BigInt(PAGE_LENGTH)
  const unsupportedCharacters = new RegExp(`[^${alphabet}]`, 'g')

  /** Turning past either end of the library comes back in at the other. */
  function wrap(page) {
    return ((page % totalPages) + totalPages) % totalPages
  }

  function pageToText(page) {
    let text = ''
    let rest = page
    for (let i = 0; i < PAGE_LENGTH; i++) {
      text += alphabet[Number(rest % base)]
      rest /= base
    }
    return text
  }

  function textToPage(text) {
    let page = 0n
    for (let i = text.length - 1; i >= 0; i--) {
      page = page * base + BigInt(alphabet.indexOf(text[i]))
    }
    return page
  }

  /** Lowercases the input and unifies its spaces, accents and apostrophes. */
  function normalize(input) {
    return input.normalize('NFC').toLowerCase().replace(/[’ʼ]/g, "'").replace(/\s+/g, ' ').trim()
  }

  /**
   * Finds the page that starts with the query and is blank after it.
   * `isComplete` is false if the page had to leave out part of the query: the
   * characters missing from this alphabet, or whatever runs past one page.
   * Returns null if nothing in the query can be written in this alphabet.
   */
  function search(query) {
    const wanted = normalize(query)
    const text = normalize(wanted.replace(unsupportedCharacters, '')).slice(0, PAGE_LENGTH)
    if (!text) return null
    return {
      page: textToPage(text.padEnd(PAGE_LENGTH)),
      length: text.length,
      isComplete: text === wanted,
    }
  }

  function randomPage() {
    const values = crypto.getRandomValues(new Uint32Array(PAGE_LENGTH))
    return textToPage(Array.from(values, (value) => alphabet[value % alphabet.length]))
  }

  return { lang, alphabet, totalPages, wrap, pageToText, textToPage, search, randomPage }
}
