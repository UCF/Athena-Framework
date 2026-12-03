//
// Keyboard navigation between related collapse toggles (Athena).
//
// For a group of collapse toggles that share a parent (an accordion, or any
// set of toggles whose targets declare the same `data-bs-parent`), the arrow
// keys move focus between toggles, and Home/End jump to the first or last
// toggle. Space toggles link-based triggers; buttons already do this natively.
//

const TOGGLE_SELECTOR = '[data-bs-toggle="collapse"]';

function getTargetElement(toggle) {
  const selector = toggle.getAttribute('data-bs-target') || toggle.getAttribute('href');

  if (!selector || selector === '#') {
    return null;
  }

  try {
    return document.querySelector(selector);
  } catch {
    return null;
  }
}

function getSiblingToggles(toggle) {
  const target = getTargetElement(toggle);
  const parentSelector = target ? target.getAttribute('data-bs-parent') : null;
  const parent = parentSelector ? document.querySelector(parentSelector) : null;

  if (!parent) {
    return [];
  }

  return Array.from(parent.querySelectorAll(TOGGLE_SELECTOR));
}

function focusToggle(toggles, index) {
  if (index >= 0 && index < toggles.length) {
    toggles[index].focus();
  }
}

function handleKeydown(event) {
  const toggle = event.target.closest(TOGGLE_SELECTOR);

  if (!toggle) {
    return;
  }

  const toggles = getSiblingToggles(toggle);
  const index = toggles.indexOf(toggle);

  switch (event.key) {
    case ' ':
      // Buttons toggle on Space natively; only links need help.
      if (toggle.tagName === 'A') {
        event.preventDefault();
        toggle.click();
      }
      break;
    case 'ArrowDown':
      if (index > -1) {
        event.preventDefault();
        focusToggle(toggles, index + 1);
      }
      break;
    case 'ArrowUp':
      if (index > -1) {
        event.preventDefault();
        focusToggle(toggles, index - 1);
      }
      break;
    case 'Home':
      if (index > -1) {
        event.preventDefault();
        focusToggle(toggles, 0);
      }
      break;
    case 'End':
      if (index > -1) {
        event.preventDefault();
        focusToggle(toggles, toggles.length - 1);
      }
      break;
    default:
      break;
  }
}

export function initCollapseKeyboard() {
  document.addEventListener('keydown', handleKeydown);
}
