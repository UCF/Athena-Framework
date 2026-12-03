/*!
 * Athena Framework v1 Compatibility Shim
 *
 * Opt-in. Lets unmigrated Athena v1 markup work with Athena v2's JavaScript
 * by copying v1 attributes and classes to their Bootstrap 5 names:
 *
 *   data-toggle="collapse"     → data-bs-toggle="collapse"
 *   data-target, data-dismiss, data-parent, ... → data-bs-*
 *   .dropdown-menu-right       → .dropdown-menu-end
 *
 * Bootstrap reads these when a component is used, not when the page loads,
 * so the shim runs once on load and again for any markup added afterward.
 *
 * Supported for the life of Athena v2 and removed in v3. Load it with
 * framework-v1-compat.min.css, before or after framework.min.js.
 */

const ATTRIBUTES = [
  'toggle', 'target', 'dismiss', 'parent', 'spy', 'offset', 'placement',
  'content', 'trigger', 'html', 'container', 'delay', 'animation',
  'backdrop', 'keyboard', 'focus', 'selector', 'boundary', 'reference',
  'display', 'title'
];

const CLASSES = {
  'dropdown-menu-right': 'dropdown-menu-end',
  'dropdown-menu-left': 'dropdown-menu-start'
};

const ATTRIBUTE_SELECTOR = ATTRIBUTES.map((name) => `[data-${name}]`).join(',');
const CLASS_SELECTOR = Object.keys(CLASSES).map((name) => `.${name}`).join(',');

function upgradeElement(element) {
  for (const name of ATTRIBUTES) {
    const value = element.getAttribute(`data-${name}`);

    if (value !== null && !element.hasAttribute(`data-bs-${name}`)) {
      element.setAttribute(`data-bs-${name}`, value);
    }
  }

  for (const [oldClass, newClass] of Object.entries(CLASSES)) {
    if (element.classList.contains(oldClass)) {
      element.classList.add(newClass);
    }
  }
}

function upgrade(root) {
  if (root.nodeType !== Node.ELEMENT_NODE && root !== document) {
    return;
  }

  if (root.matches && root.matches(`${ATTRIBUTE_SELECTOR},${CLASS_SELECTOR}`)) {
    upgradeElement(root);
  }

  root.querySelectorAll(`${ATTRIBUTE_SELECTOR},${CLASS_SELECTOR}`).forEach(upgradeElement);
}

function init() {
  upgrade(document);

  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach(upgrade);
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
