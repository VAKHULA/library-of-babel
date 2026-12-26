/**
 * Interface text in every language of the library.
 *
 * Strings are plain text. `lede` and `howBody` are functions that return HTML.
 * `digits` holds the plural forms, keyed by Intl.PluralRules category.
 * `quote` is from "The Library of Babel": Borges's own words in Spanish, and
 * translations made from them for this site in the other languages.
 */

export const translations = {
  en: {
    docTitle: 'The Library of Babel',
    overline: 'After Jorge Luis Borges · 1941',
    titleTop: 'The Library',
    titleEm: 'of Babel',
    lede: ({ chars, size, pageLength }) =>
      `Every page that can be written with ${chars} characters from an alphabet of
       ${size} symbols is shelved here exactly once: <span class="nowrap">${size}<sup>${pageLength}</sup> pages.</span>
       Among them is a true account of your tomorrow, and vastly more false ones,
       with nothing to tell them apart.`,
    language: 'Language',
    searchPlaceholder: 'Write something no one has ever written…',
    find: 'Find its page →',
    invalid: 'This library knows only English letters, spaces, commas and periods.',
    found: 'Found. It was here before you.',
    foundPart: 'Found, as far as this alphabet and one page allow.',
    wandered: 'You are almost certainly the first to see this page.',
    numberCopied: 'Page number copied.',
    page: 'Page',
    digits: { one: 'digit', other: 'digits' },
    clickToCopy: 'click to copy',
    pagination: 'Page navigation',
    firstPage: 'First page',
    prevPage: 'Previous page',
    goToPage: 'Go to page',
    nextPage: 'Next page',
    lastPage: 'Last page',
    go: 'go',
    wander: 'wander',
    wanderTitle: 'Open the library at random',
    copy: 'copy',
    download: 'download .txt',
    textCopied: 'Page text copied.',
    copyFailed: 'Could not copy — the browser blocked the clipboard.',
    egg: 'Of course it is here. The library remembers its builder.',
    howSummary: 'How it works',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Nothing is stored and nothing is invented. A page’s text <em>is</em> its number,
       written with ${size} symbols instead of ten digits:
       the space&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … the period&nbsp;=&nbsp;${max}, lowest digit first. Turning the page adds one.
       Searching runs the arithmetic backwards: your words become a number, and that number
       is the page that holds them and nothing else.</p>
       <p>The page itself comes from Borges: forty lines of about eighty characters, no capitals,
       no digits, and only the comma and the period for punctuation.</p>
       <p>The catch is in the address. A page number is never shorter than the text on the page,
       and it can run to ${maxDigits} digits. To know where a page is, you already have to know
       what it says.</p>`,
    quote: '“The certainty that everything is written annuls us, or makes phantoms of us.”',
    credit: '— Jorge Luis Borges, The Library of Babel',
  },

  de: {
    docTitle: 'Die Bibliothek von Babel',
    overline: 'Nach Jorge Luis Borges · 1941',
    titleTop: 'Die Bibliothek',
    titleEm: 'von Babel',
    lede: ({ chars, size, pageLength }) =>
      `Jede Seite, die sich mit ${chars} Zeichen aus einem Alphabet von ${size} Symbolen
       schreiben lässt, steht hier genau einmal im Regal: <span class="nowrap">${size}<sup>${pageLength}</sup> Seiten.</span>
       Darunter ist ein wahrer Bericht über deinen morgigen Tag und weitaus mehr falsche,
       und nichts verrät, welcher der wahre ist.`,
    language: 'Sprache',
    searchPlaceholder: 'Schreib etwas, das noch niemand geschrieben hat…',
    find: 'Seite finden →',
    invalid: 'Diese Bibliothek kennt nur deutsche Buchstaben, Leerzeichen, Kommas und Punkte.',
    found: 'Gefunden. Die Seite war schon vor dir hier.',
    foundPart: 'Gefunden, soweit das Alphabet und eine einzige Seite es zulassen.',
    wandered: 'Fast sicher hat vor dir noch niemand diese Seite gesehen.',
    numberCopied: 'Seitennummer kopiert.',
    page: 'Seite',
    digits: { one: 'Ziffer', other: 'Ziffern' },
    clickToCopy: 'klicken zum Kopieren',
    pagination: 'Seitennavigation',
    firstPage: 'Erste Seite',
    prevPage: 'Vorherige Seite',
    goToPage: 'Zur Seite springen',
    nextPage: 'Nächste Seite',
    lastPage: 'Letzte Seite',
    go: 'los',
    wander: 'stöbern',
    wanderTitle: 'Die Bibliothek aufs Geratewohl öffnen',
    copy: 'kopieren',
    download: '.txt laden',
    textCopied: 'Seitentext kopiert.',
    copyFailed: 'Nicht kopiert — der Browser hat die Zwischenablage blockiert.',
    egg: 'Natürlich steht dieser Name hier. Die Bibliothek erinnert sich an ihren Baumeister.',
    howSummary: 'Wie es funktioniert',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Nichts wird gespeichert, nichts erfunden. Der Text einer Seite <em>ist</em> ihre
       Nummer, geschrieben mit ${size} Symbolen statt mit zehn Ziffern:
       das Leerzeichen&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … der Punkt&nbsp;=&nbsp;${max}, die niedrigste Stelle zuerst. Umblättern addiert eins.
       Die Suche rechnet rückwärts: Deine Worte werden zu einer Zahl, und diese Zahl ist die
       Seite, auf der sie stehen und sonst nichts.</p>
       <p>Auch die Seite selbst stammt von Borges: vierzig Zeilen zu etwa achtzig Zeichen, keine
       Großbuchstaben, keine Ziffern und als Satzzeichen nur Komma und Punkt.</p>
       <p>Der Haken ist die Adresse. Eine Seitennummer ist nie kürzer als der Text auf der Seite
       und kann ${maxDigits} Stellen haben. Um zu wissen, wo eine Seite steht, musst du schon
       wissen, was auf ihr steht.</p>`,
    quote:
      '„Die Gewissheit, dass alles geschrieben ist, hebt uns auf oder macht uns zu Phantomen.“',
    credit: '— Jorge Luis Borges, Die Bibliothek von Babel',
  },

  it: {
    docTitle: 'La biblioteca di Babele',
    overline: 'Da Jorge Luis Borges · 1941',
    titleTop: 'La Biblioteca',
    titleEm: 'di Babele',
    lede: ({ chars, size, pageLength }) =>
      `Ogni pagina che si può scrivere con ${chars} caratteri di un alfabeto di ${size}
       simboli è custodita qui esattamente una volta: <span class="nowrap">${size}<sup>${pageLength}</sup> pagine.</span>
       Tra queste c’è un racconto vero del tuo domani, insieme a moltissimi altri falsi,
       e nulla permette di distinguerli.`,
    language: 'Lingua',
    searchPlaceholder: 'Scrivi qualcosa che nessuno ha mai scritto…',
    find: 'Trova la sua pagina →',
    invalid: 'Questa biblioteca conosce solo lettere italiane, spazi, virgole e punti.',
    found: 'Trovata. Era qui prima di te.',
    foundPart: 'Trovata, per quanto lo consentono l’alfabeto e una sola pagina.',
    wandered: 'Quasi certamente nessuno ha mai visto questa pagina prima di te.',
    numberCopied: 'Numero di pagina copiato.',
    page: 'Pagina',
    digits: { one: 'cifra', other: 'cifre' },
    clickToCopy: 'clicca per copiare',
    pagination: 'Navigazione tra le pagine',
    firstPage: 'Prima pagina',
    prevPage: 'Pagina precedente',
    goToPage: 'Vai alla pagina',
    nextPage: 'Pagina successiva',
    lastPage: 'Ultima pagina',
    go: 'vai',
    wander: 'vagare',
    wanderTitle: 'Apri la biblioteca a caso',
    copy: 'copia',
    download: 'scarica .txt',
    textCopied: 'Testo della pagina copiato.',
    copyFailed: 'Copia non riuscita — il browser ha bloccato gli appunti.',
    egg: 'Certo che è qui. La biblioteca ricorda il suo costruttore.',
    howSummary: 'Come funziona',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Nulla è memorizzato, nulla è inventato. Il testo di una pagina <em>è</em> il suo
       numero, scritto con ${size} simboli invece che con dieci cifre:
       lo spazio&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … il punto&nbsp;=&nbsp;${max}, a partire dalla cifra meno significativa. Voltare pagina
       aggiunge uno. La ricerca fa il calcolo al contrario: le tue parole diventano un numero,
       e quel numero è la pagina che contiene quelle parole e nient’altro.</p>
       <p>Anche la pagina viene da Borges: quaranta righe di circa ottanta caratteri, niente
       maiuscole, niente cifre e, come punteggiatura, solo la virgola e il punto.</p>
       <p>L’inganno è nell’indirizzo. Il numero di una pagina non è mai più corto del testo che la
       pagina contiene, e può arrivare a ${maxDigits} cifre. Per sapere dove si trova una pagina,
       devi già sapere che cosa c’è scritto.</p>`,
    quote: '«La certezza che tutto è scritto ci annulla o fa di noi dei fantasmi.»',
    credit: '— Jorge Luis Borges, La biblioteca di Babele',
  },

  fr: {
    docTitle: 'La Bibliothèque de Babel',
    overline: 'D’après Jorge Luis Borges · 1941',
    titleTop: 'La Bibliothèque',
    titleEm: 'de Babel',
    lede: ({ chars, size, pageLength }) =>
      `Chaque page que l’on peut écrire avec ${chars} caractères d’un alphabet de
       ${size} symboles est rangée ici exactement une fois&nbsp;: <span class="nowrap">${size}<sup>${pageLength}</sup> pages.</span>
       Parmi elles se trouve un récit véridique de votre journée de demain, et bien plus
       de récits faux, sans que rien ne les distingue.`,
    language: 'Langue',
    searchPlaceholder: 'Écrivez ce que personne n’a jamais écrit…',
    find: 'Trouver sa page →',
    invalid:
      'Cette bibliothèque ne connaît que les lettres françaises, l’espace, la virgule et le point.',
    found: 'Trouvée. Elle était là avant vous.',
    foundPart: 'Trouvée, autant que l’alphabet et une seule page le permettent.',
    wandered: 'Vous êtes presque certainement la première personne à voir cette page.',
    numberCopied: 'Numéro de page copié.',
    page: 'Page',
    digits: { one: 'chiffre', other: 'chiffres' },
    clickToCopy: 'cliquer pour copier',
    pagination: 'Navigation entre les pages',
    firstPage: 'Première page',
    prevPage: 'Page précédente',
    goToPage: 'Aller à la page',
    nextPage: 'Page suivante',
    lastPage: 'Dernière page',
    go: 'aller',
    wander: 'errer',
    wanderTitle: 'Ouvrir la bibliothèque au hasard',
    copy: 'copier',
    download: 'télécharger .txt',
    textCopied: 'Texte de la page copié.',
    copyFailed: 'Copie impossible — le navigateur a bloqué le presse-papiers.',
    egg: 'Bien sûr qu’il est ici. La bibliothèque se souvient de son bâtisseur.',
    howSummary: 'Comment ça marche',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Rien n’est stocké, rien n’est inventé. Le texte d’une page <em>est</em> son numéro,
       écrit avec ${size} symboles au lieu de dix chiffres&nbsp;:
       l’espace&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … le point&nbsp;=&nbsp;${max}, en commençant par le chiffre de poids le plus faible.
       Tourner la page ajoute un. La recherche fait le calcul à rebours&nbsp;: vos mots
       deviennent un nombre, et ce nombre est la page qui les contient, eux et rien d’autre.</p>
       <p>La page elle-même vient de Borges&nbsp;: quarante lignes d’environ quatre-vingts
       caractères, ni majuscules ni chiffres, et pour toute ponctuation la virgule et le point.</p>
       <p>Le piège est dans l’adresse. Un numéro de page n’est jamais plus court que le texte de la
       page, et il peut compter ${maxDigits} chiffres. Pour savoir où se trouve une page, il faut
       déjà savoir ce qu’elle dit.</p>`,
    quote:
      '«\u00a0La certitude que tout est écrit nous annule ou fait de nous des fantômes.\u00a0»',
    credit: '— Jorge Luis Borges, La Bibliothèque de Babel',
  },

  es: {
    docTitle: 'La biblioteca de Babel',
    overline: 'Según Jorge Luis Borges · 1941',
    titleTop: 'La Biblioteca',
    titleEm: 'de Babel',
    lede: ({ chars, size, pageLength }) =>
      `Cada página que puede escribirse con ${chars} caracteres de un alfabeto de
       ${size} símbolos está aquí exactamente una vez: <span class="nowrap">${size}<sup>${pageLength}</sup> páginas.</span>
       Entre ellas hay una relación verídica de tu día de mañana y muchísimas más falsas,
       y nada permite distinguirlas.`,
    language: 'Idioma',
    searchPlaceholder: 'Escribe algo que nadie haya escrito jamás…',
    find: 'Hallar su página →',
    invalid: 'Esta biblioteca solo conoce letras españolas, espacios, comas y puntos.',
    found: 'Hallada. Estaba aquí antes que tú.',
    foundPart: 'Hallada, hasta donde permiten el alfabeto y una sola página.',
    wandered: 'Casi con certeza, nadie ha visto esta página antes que tú.',
    numberCopied: 'Número de página copiado.',
    page: 'Página',
    digits: { one: 'dígito', other: 'dígitos' },
    clickToCopy: 'clic para copiar',
    pagination: 'Navegación entre páginas',
    firstPage: 'Primera página',
    prevPage: 'Página anterior',
    goToPage: 'Ir a la página',
    nextPage: 'Página siguiente',
    lastPage: 'Última página',
    go: 'ir',
    wander: 'vagar',
    wanderTitle: 'Abrir la biblioteca al azar',
    copy: 'copiar',
    download: 'descargar .txt',
    textCopied: 'Texto de la página copiado.',
    copyFailed: 'No se pudo copiar — el navegador bloqueó el portapapeles.',
    egg: 'Claro que está aquí. La biblioteca recuerda a su constructor.',
    howSummary: 'Cómo funciona',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Nada se almacena y nada se inventa. El texto de una página <em>es</em> su número,
       escrito con ${size} símbolos en lugar de diez dígitos:
       el espacio&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … el punto&nbsp;=&nbsp;${max}, empezando por la cifra menos significativa. Pasar la
       página suma uno. La búsqueda hace el cálculo al revés: tus palabras se convierten en un
       número, y ese número es la página que las contiene, a ellas y a nada más.</p>
       <p>La página misma viene de Borges: cuarenta renglones de unas ochenta letras, sin
       mayúsculas ni cifras, y con la coma y el punto como única puntuación.</p>
       <p>La trampa está en la dirección. El número de una página nunca es más corto que su texto y
       puede tener ${maxDigits} dígitos. Para saber dónde está una página, ya tienes que saber lo
       que dice.</p>`,
    quote: '«La certidumbre de que todo está escrito nos anula o nos afantasma.»',
    credit: '— Jorge Luis Borges, La biblioteca de Babel',
  },

  uk: {
    docTitle: 'Вавилонська бібліотека',
    overline: 'За Хорхе Луїсом Борхесом · 1941',
    titleTop: 'Вавилонська',
    titleEm: 'бібліотека',
    lede: ({ chars, size, pageLength }) =>
      `Кожна сторінка, яку можна написати ${chars} знаками з абетки у ${size} символів,
       стоїть тут рівно один раз: усього <span class="nowrap">${size}<sup>${pageLength}</sup> сторінок.</span>
       Серед них є правдива розповідь про ваш завтрашній день і незмірно більше хибних,
       а відрізнити їх неможливо.`,
    language: 'Мова',
    searchPlaceholder: 'Напишіть те, чого ще ніхто не писав…',
    find: 'Знайти сторінку →',
    invalid: 'Ця бібліотека знає лише українські літери, апостроф, пробіли, коми та крапки.',
    found: 'Знайдено. Ця сторінка була тут до вас.',
    foundPart: 'Знайдено, наскільки дозволяють абетка й одна сторінка.',
    wandered: 'Майже напевно цю сторінку до вас не бачив ніхто.',
    numberCopied: 'Номер сторінки скопійовано.',
    page: 'Сторінка',
    digits: { one: 'цифра', few: 'цифри', many: 'цифр' },
    clickToCopy: 'натисніть, щоб скопіювати',
    pagination: 'Навігація сторінками',
    firstPage: 'Перша сторінка',
    prevPage: 'Попередня сторінка',
    goToPage: 'Перейти до сторінки',
    nextPage: 'Наступна сторінка',
    lastPage: 'Остання сторінка',
    go: 'перейти',
    wander: 'блукати',
    wanderTitle: 'Відкрити бібліотеку навмання',
    copy: 'копіювати',
    download: 'завантажити .txt',
    textCopied: 'Текст сторінки скопійовано.',
    copyFailed: 'Не вдалося скопіювати — браузер заблокував буфер обміну.',
    egg: 'Звісно, воно тут. Бібліотека пам’ятає свого будівничого.',
    howSummary: 'Як це працює',
    howBody: ({ size, one, two, max, maxDigits }) =>
      `<p>Тут ніщо не зберігається і ніщо не вигадується. Текст сторінки <em>і є</em> її
       номером, записаним ${size} символами замість десяти цифр:
       пробіл&nbsp;=&nbsp;0, <code>${one}</code>&nbsp;=&nbsp;1, <code>${two}</code>&nbsp;=&nbsp;2,
       … крапка&nbsp;=&nbsp;${max}, починаючи з наймолодшого розряду. Гортання додає одиницю.
       Пошук виконує обчислення навпаки: ваші слова стають числом, і це число є номером
       сторінки, на якій стоять ці слова й більше нічого.</p>
       <p>Сама сторінка теж від Борхеса: сорок рядків приблизно по вісімдесят знаків, без великих
       літер і цифр, а з розділових знаків лише кома і крапка.</p>
       <p>Пастка в адресі. Номер сторінки ніколи не коротший за її текст і може мати ${maxDigits}
       цифр. Щоб знати, де вона стоїть, треба вже знати, що на ній написано.</p>`,
    quote: '«Певність, що все написано, скасовує нас або обертає на примар.»',
    credit: '— Хорхе Луїс Борхес, «Вавилонська бібліотека»',
  },
}
