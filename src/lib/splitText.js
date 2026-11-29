/*
 * Splits an element's text into line / word / char wrappers using the same
 * class names the theme's CSS targets (.split-text__line, __word, __char).
 *
 * This replaces GSAP's commercial SplitText plugin. Lines are derived by
 * measuring each word's offsetTop after layout, so the element must be in the
 * document and visible when this runs.
 */

const LINE = 'split-text__line';
const WORD = 'split-text__word';
const CHAR = 'split-text__char';

const makeEl = (className, style) => {
  const el = document.createElement('div');
  el.className = className;
  Object.assign(el.style, style);
  return el;
};

/**
 * @param {HTMLElement} el
 * @param {string} type comma list, e.g. "lines, words, chars"
 * @returns {{lines: HTMLElement[], words: HTMLElement[], chars: HTMLElement[], revert: () => void}}
 */
export function splitText(el, type = 'lines, words, chars') {
  const wants = type.split(',').map((t) => t.trim());
  const wantLines = wants.includes('lines');
  const wantWords = wants.includes('words');
  const wantChars = wants.includes('chars');

  const original = el.innerHTML;

  // Flatten to words, treating <br> as a forced break so multi-line content
  // (award lists, addresses) keeps its authored line structure. Walks the whole
  // subtree, since breaks may be nested inside wrapper elements.
  const tokens = [];
  const collect = (node) => {
    node.childNodes.forEach((child) => {
      if (child.nodeName === 'BR') {
        tokens.push({ br: true });
      } else if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent.replace(/\s+/g, ' ').trim();
        if (text) text.split(' ').forEach((w) => tokens.push({ text: w }));
      } else {
        collect(child);
      }
    });
  };
  collect(el);

  if (!tokens.some((t) => t.text)) {
    return { lines: [], words: [], chars: [], revert: () => {} };
  }

  // Pass 1 — lay every word out inline so we can read its offsetTop.
  el.innerHTML = '';
  const wordEls = [];
  tokens.forEach((token, i) => {
    if (token.br) {
      el.appendChild(document.createElement('br'));
      return;
    }
    const word = makeEl(WORD, { position: 'relative', display: 'inline-block' });
    word.textContent = token.text;
    el.appendChild(word);
    wordEls.push(word);
    if (tokens[i + 1] && !tokens[i + 1].br) el.appendChild(document.createTextNode(' '));
  });

  // Pass 2 — group words into visual lines by their vertical offset.
  const rows = [];
  let currentTop = null;
  wordEls.forEach((word) => {
    const top = word.offsetTop;
    if (currentTop === null || Math.abs(top - currentTop) > 1) {
      currentTop = top;
      rows.push([]);
    }
    rows[rows.length - 1].push(word);
  });

  // Pass 3 — rebuild the DOM in the requested granularity.
  el.innerHTML = '';
  const lines = [];
  const words = [];
  const chars = [];

  rows.forEach((row) => {
    let container = el;
    if (wantLines) {
      const line = makeEl(LINE, {
        display: 'block',
        textAlign: 'left',
        position: 'relative',
      });
      lines.push(line);
      el.appendChild(line);
      container = line;
    }

    row.forEach((word, i) => {
      const text = word.textContent;
      let target = container;

      if (wantWords) {
        const wordEl = makeEl(WORD, { position: 'relative', display: 'inline-block' });
        words.push(wordEl);
        container.appendChild(wordEl);
        target = wordEl;
      }

      if (wantChars) {
        [...text].forEach((c) => {
          const charEl = makeEl(CHAR, { position: 'relative', display: 'inline-block' });
          charEl.textContent = c;
          chars.push(charEl);
          target.appendChild(charEl);
        });
      } else {
        target.appendChild(document.createTextNode(text));
      }

      if (i < row.length - 1) container.appendChild(document.createTextNode(' '));
    });
  });

  return {
    lines,
    words,
    chars,
    revert: () => {
      el.innerHTML = original;
    },
  };
}
