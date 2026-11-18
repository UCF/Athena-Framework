//
// Documentation search: an accessible combobox over a prebuilt lunr index.
//

import lunr from 'lunr';

const MIN_QUERY_LENGTH = 3;
const MAX_RESULTS = 12;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export async function initSearch({ input, results, indexUrl, dataUrl }) {
  if (!input || !results) {
    return;
  }

  let index = null;
  let pages = new Map();
  let activeIndex = -1;

  async function load() {
    if (index) {
      return;
    }

    const [indexJson, dataJson] = await Promise.all([
      fetch(indexUrl).then((response) => response.json()),
      fetch(dataUrl).then((response) => response.json())
    ]);

    index = lunr.Index.load(indexJson);
    pages = new Map(dataJson.map((page) => [String(page.id), page]));
  }

  function items() {
    return Array.from(results.querySelectorAll('.dropdown-item'));
  }

  function close() {
    results.classList.remove('show');
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  }

  function setActive(newIndex) {
    const options = items();

    if (!options.length) {
      return;
    }

    activeIndex = (newIndex + options.length) % options.length;
    options.forEach((option, i) => {
      const active = i === activeIndex;
      option.classList.toggle('active', active);
      option.setAttribute('aria-selected', String(active));
    });
    input.setAttribute('aria-activedescendant', options[activeIndex].id);
    options[activeIndex].scrollIntoView({ block: 'nearest' });
  }

  function render(query) {
    let matches = [];

    try {
      matches = index.search(query).slice(0, MAX_RESULTS);
    } catch {
      // lunr throws on some partial query syntax; treat as no results
      matches = [];
    }

    if (!matches.length) {
      results.innerHTML = '<div class="dropdown-item-text text-body-secondary">No results found.</div>';
    } else {
      results.innerHTML = matches
        .map((match, i) => {
          const page = pages.get(match.ref);
          return `<a class="dropdown-item" role="option" id="afd-search-result-${i}" aria-selected="false" href="${escapeHtml(page.url)}">${escapeHtml(page.title)}</a>`;
        })
        .join('');
    }

    activeIndex = -1;
    results.classList.add('show');
    input.setAttribute('aria-expanded', 'true');
  }

  input.addEventListener('input', async () => {
    const query = input.value.trim();

    if (query.length < MIN_QUERY_LENGTH) {
      close();
      return;
    }

    await load();
    render(query);
  });

  input.addEventListener('keydown', (event) => {
    if (!results.classList.contains('show')) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive(activeIndex + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive(activeIndex - 1);
        break;
      case 'Enter':
        if (activeIndex > -1) {
          event.preventDefault();
          window.location = items()[activeIndex].href;
        }
        break;
      case 'Escape':
        close();
        break;
      default:
        break;
    }
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.afd-search')) {
      close();
    }
  });
}
