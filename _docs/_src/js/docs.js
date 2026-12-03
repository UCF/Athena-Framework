/*!
 * JavaScript for Athena Framework's documentation, a derivative of
 * JavaScript for Bootstrap's docs by The Bootstrap Authors and Twitter, Inc.
 *
 * Used under and licensed under the Creative Commons Attribution 3.0 Unported
 * License (https://creativecommons.org/licenses/by/3.0/).
 */

/* global bootstrap, hljs */

import ClipboardJS from 'clipboard';
import Holder from 'holderjs';
import { initSearch } from './search.js';

function ready(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback);
  } else {
    callback();
  }
}

ready(() => {
  // Tooltip and popover demos
  document.querySelectorAll('.afd-content [data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
  document.querySelectorAll('.afd-content [data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));

  // Indeterminate checkbox example
  document.querySelectorAll('.afd-example-indeterminate [type="checkbox"]').forEach((el) => {
    el.indeterminate = true;
  });

  // Disable empty links in docs examples
  document.querySelectorAll('.afd-content [href="#"]').forEach((el) => {
    el.addEventListener('click', (event) => event.preventDefault());
  });

  // Modal relatedTarget demo
  const exampleModal = document.getElementById('exampleModal');

  if (exampleModal) {
    exampleModal.addEventListener('show.bs.modal', (event) => {
      const recipient = event.relatedTarget ? event.relatedTarget.getAttribute('data-bs-whatever') : '';
      exampleModal.querySelector('.modal-title').textContent = `New message to ${recipient}`;
      exampleModal.querySelector('.modal-body input').value = recipient;
    });
  }

  // Live toast demo
  const liveToastButton = document.getElementById('liveToastBtn');

  if (liveToastButton) {
    liveToastButton.addEventListener('click', () => {
      bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show();
    });
  }

  // Toggle animated progress bar
  document.querySelectorAll('.afd-toggle-animated-progress').forEach((button) => {
    button.addEventListener('click', () => {
      const bar = button.parentElement.querySelector('.progress-bar-striped');

      if (bar) {
        bar.classList.toggle('progress-bar-animated');
      }
    });
  });

  // Make scrollable code samples reachable by keyboard
  document.querySelectorAll('pre').forEach((pre) => {
    pre.tabIndex = 0;
  });

  // Copy-to-clipboard buttons before each code sample
  document.querySelectorAll('.highlight').forEach((highlight) => {
    highlight.insertAdjacentHTML('beforebegin', '<div class="afd-clipboard"><button type="button" class="btn-clipboard" title="Copy to clipboard">Copy</button></div>');
  });

  document.querySelectorAll('.btn-clipboard').forEach((button) => {
    bootstrap.Tooltip.getOrCreateInstance(button);
  });

  const clipboard = new ClipboardJS('.btn-clipboard', {
    target: (trigger) => trigger.parentNode.nextElementSibling
  });

  function flashTooltip(trigger, message) {
    const tooltip = bootstrap.Tooltip.getInstance(trigger);
    tooltip.setContent({ '.tooltip-inner': message });
    tooltip.show();
    trigger.addEventListener('hidden.bs.tooltip', () => {
      tooltip.setContent({ '.tooltip-inner': 'Copy to clipboard' });
    }, { once: true });
  }

  clipboard.on('success', (event) => {
    flashTooltip(event.trigger, 'Copied!');
    event.clearSelection();
  });

  clipboard.on('error', (event) => {
    const modifierKey = /Mac/i.test(navigator.userAgent) ? '⌘' : 'Ctrl-';
    flashTooltip(event.trigger, `Press ${modifierKey}C to copy`);
  });

  // Syntax highlighting for snippets not highlighted during the docs build
  if (window.hljs) {
    if (hljs.highlightAll) {
      hljs.highlightAll();
    } else {
      hljs.initHighlighting();
    }
  }

  Holder.addTheme('gray', {
    bg: '#767676',
    fg: 'rgba(255,255,255,.85)',
    font: 'Montserrat',
    fontweight: 'normal'
  });

  initSearch({
    input: document.getElementById('afd-search-input'),
    results: document.getElementById('afd-search-results'),
    indexUrl: window.SEARCH_INDEX_URL,
    dataUrl: window.SEARCH_DATA_URL
  });
});
