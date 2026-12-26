**English** · [Українська](README.uk.md)

# The Library of Babel

**Write something no one has ever written. Its page is already here.**

In 1941 Jorge Luis Borges imagined a library whose books hold every possible
combination of letters. This is that library, one page at a time: each possible
page of 3,200 characters exists at exactly one number, and you can open any of
them.

Among them is a true account of your tomorrow. There are vastly more false
ones, and nothing tells them apart.

Plain HTML, CSS and JavaScript modules. No backend, no libraries and no build
step: Yarn is only used for the local dev server.

**Live:** https://vakhula.github.io/library-of-babel/

<p align="center">
  <a href="https://vakhula.github.io/library-of-babel/">
    <img src="library.webp" alt="The Library of Babel: a typed sentence is found on its page, then random pages open one after another. Open the live version" width="100%">
  </a>
</p>

```
index.html           markup, with the English text in place
css/style.css        all styles, with a table of contents at the top
js/library.js        the arithmetic: page number ↔ page text, search
js/translations.js   interface text in six languages
js/main.js           state, rendering, events and the address
tests/               tests: arithmetic, translations, markup
favicon.svg          icon
library.webp         looped animation for this README
preview.jpg          picture for link previews
404.html             "page not found" page
package.json         dev server (five-server) and the test script
.nvmrc               Node.js version (26)
.nojekyll            tells GitHub to publish the files as they are
```

## Use

- **Search** — type any text and the library computes the page that holds it
  and nothing else. Enter submits; Shift+Enter adds a line break. Capitals
  become lowercase. Digits and other characters outside the alphabet are left
  out, and the library says so.
- **Paginate** — first / previous / next / last, jump to any page number,
  or *wander* to a random page that almost certainly no one has seen before
  you. The ← and → keys turn pages too.
- **Languages** — EN · DE · IT · FR · ES · UK. Each language is its own
  complete library with its own alphabet (and so its own size).
- **Share** — the address points at the current page, e.g.
  `#uk/1617568758`, the Ukrainian page that says `привіт`, "hello".
- **Copy / download** — grab the current page as text or save it as `.txt`.
- The page number is shown in full (in the jump field), abbreviated (click to
  copy all of it), and in scientific notation (e.g. ≈ 1.87 × 10¹⁵,
  the page that says `hello world`).

## How it works

Nothing is stored and nothing is invented. A page's text *is* its page
number, written in the library's alphabet: each of the 3,200 characters is
a digit in base *N* (the space = 0, `a` = 1, `b` = 2, … the period = *N* − 1),
first character least significant. The space is zero, so page 0 is blank. Then
come `a`, `b`, `c` and the rest of the alphabet, then `␣a`, `aa`, `ba`, `ca`, and
so on to the last page, which is all periods. (`␣` marks a space.)

Turning the page adds one. Searching runs the same arithmetic backwards:
the query (padded with spaces) is read as a number, and that number is the
page. The math is exact `BigInt` arithmetic: numbers of up to 5,291 digits
convert both ways without loss. All of it is in
[`js/library.js`](js/library.js), which knows nothing about the page it is
shown on.

**The catch** is in the address. Short texts have short numbers, but a number is
never shorter than the text it leads to, so the library gives nothing away: to
know where a page is, you already have to know what it says.

**The size.** The English library has 29³²⁰⁰ pages, a number of 4,680 digits.
The atoms in the observable universe are usually estimated at about 10⁸⁰, a
number of 81 digits.

**The format** is Borges's own: forty lines of about eighty characters, no
capitals, no digits, and only the comma and the period for punctuation. His
alphabet had 22 letters; here each language brings its own.

| Language   | Letters, plus space, comma and period     | Symbols | Pages   | Digits in that number |
| ---------- | ----------------------------------------- | ------- | ------- | --------------------- |
| English    | a–z                                       | 29      | 29³²⁰⁰  | 4,680                 |
| Deutsch    | a–z, ä ö ü ß                              | 33      | 33³²⁰⁰  | 4,860                 |
| Italiano   | a–z, à è é ì ò ù                          | 35      | 35³²⁰⁰  | 4,942                 |
| Español    | a–z, á é í ñ ó ú ü                        | 36      | 36³²⁰⁰  | 4,981                 |
| Українська | the 33 Ukrainian letters and apostrophe   | 37      | 37³²⁰⁰  | 5,019                 |
| Français   | a–z, à â æ ç é è ê ë î ï ô œ ù û ü ÿ      | 45      | 45³²⁰⁰  | 5,291                 |

The interface is fully localized into all six languages. The closing quote is
Borges's own in Spanish and translated from it in the others.

## Dev server

Requires Node.js 26 and Yarn. With nvm, switch to the right Node.js version in the project folder:

```sh
nvm use
```

Install once:

```sh
yarn install
```

Then start it:

```sh
yarn dev
```

It opens `http://localhost:5500` and reloads the page every time you save a file.

## Tests

```sh
yarn test
```

There is no test runner and nothing to install: each file in `tests/` is a plain
script that uses `node:assert` and stops at the first mistake. Run one on its own
with `node tests/library.test.js`.

- `library.test.js` — the order of the pages, conversion between text and number, search
- `translations.test.js` — every language has every text and all plural forms
- `markup.test.js` — `index.html` has the ids, texts and files the scripts expect

## Publish

Once:

1. Create a public repository named `library-of-babel` on github.com and push the files:
   ```sh
   git init -b main
   git add -A && git commit -m "First version"
   git remote add origin https://github.com/<username>/library-of-babel.git
   git push -u origin main
   ```
2. On GitHub, open Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

The site goes live at `https://<username>.github.io/library-of-babel/` in about a minute.

After that, publish every change with:

```sh
git add -A && git commit -m "Describe the change" && git push
```

## Tips

- **Different repository name:** the links in `404.html` point to `/library-of-babel/`. Replace them with `/<repository>/`, or with `/` for a custom domain or a site at the root. The full address is also in the `og:url` and `og:image` tags of `index.html` and at the top of both READMEs.
- **Custom domain:** add a file named `CNAME` that contains the domain, for example `example.com`.
- **Needs a server:** browsers do not load JavaScript modules from `file://`, so use `yarn dev` instead of opening `index.html` directly.
- **New language:** add its letters to `js/library.js`, its text to `js/translations.js` and a button to `index.html`.
- **Accessibility:** responsive down to phone widths; respects `prefers-reduced-motion`; WCAG-minded contrast, focus indicators, and screen-reader labels.
- **Fonts** are system stacks (Fraunces / Playfair Display are used only if installed locally — nothing is fetched).
- They say the library remembers its builder.

> "The certainty that everything is written annuls us, or makes phantoms of us."
> — Jorge Luis Borges, *The Library of Babel*
