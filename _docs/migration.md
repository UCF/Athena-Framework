---
layout: subpage
title: Migrating from Athena v1 to v2
description: What changed in Athena v2, how to upgrade a site safely, and the full list of class, JavaScript and Sass changes.
---

Upgrading to Athena v2 is not a find-and-replace job. Three things changed at once: Athena moved from Bootstrap 4.0.0-alpha.6 to Bootstrap 5.3.9, it adopted the 2026 UCF brand refresh, and its JavaScript no longer depends on jQuery. Each of those would justify a major version on its own. This guide explains how to get a site onto v2 without breaking it, then lists every change you'll need to make to your markup and Sass.


## Contents

{:toc}


## The recommended upgrade path

The safest way to upgrade is not to change your markup first. It is to load v2 alongside a compatibility layer, confirm the site still works, and then migrate markup one template at a time. We built the compatibility layer because every major UCF theme is built on Athena, and a forced, all-at-once markup rewrite across every theme isn't realistic.

1. **Swap in v2 and the compatibility layer.** Replace Athena v1's CSS and JS with v2's, and add `framework-v1-compat.min.css` and `framework-v1-compat.min.js` (see [below](#compatibility-layer)). Remove jQuery and Tether if nothing else on the site needs them.
2. **Review the site.** The brand refresh changes how everything looks (gold, fonts, corners), so expect visual differences even where nothing is broken. Look for anything that is actually broken: layout, navigation, forms, interactive components.
3. **Migrate markup** using the tables in this guide, one template or component at a time.
4. **Remove the compatibility layer** once no v1 class names or `data-` attributes remain.

**The compatibility layer is supported for the life of Athena v2 and will be removed in v3**, which will be built on Bootstrap 6. Bootstrap 6 renames many classes again, so a site that finishes migrating to v2 markup will have a much shorter path to v3 than one still relying on the compatibility layer.

### Audit content for classes v1 never had

The classes to watch for in page content are not only v1's. Editors sometimes copy Bootstrap class names that Athena v1 never defined, and under v1 those classes did nothing. Under v2 they start working. On the Accessibility site we found `.text-dark`, `.text-light` and `.shadow-sm` in page content, and `.text-dark` on a `.btn-secondary` produced black text on a black button.

The compatibility layer can't help here, because there was no v1 behavior to preserve. As part of step 2, search your content for Bootstrap 5 utility classes that Athena v1 didn't have, especially `.text-dark`, `.text-light`, `.bg-light`, `.bg-dark` and the `.shadow-*` classes, and remove any that weren't meant to do anything.


## What changed

### Bootstrap 5.3.9

Athena is now built on [Bootstrap 5.3.9](https://getbootstrap.com/docs/5.3/), consumed from npm rather than copied into Athena's source. Most v1 class names that came from Bootstrap 4's alpha have been renamed; the tables below cover each one. Bootstrap 5 also brings components Athena didn't have before: [accordion]({{ '/components/accordion' | url }}), [offcanvas]({{ '/components/offcanvas' | url }}), [toasts]({{ '/components/toasts' | url }}), [spinners]({{ '/components/spinners' | url }}), [placeholders]({{ '/components/placeholders' | url }}), floating labels, a new close button, ratio helpers, stacks, and color modes.

Athena keeps v1's five breakpoints (576, 768, 992 and 1200px) and 30px gutters. Bootstrap 5's `xxl` breakpoint is intentionally not included, so `.container` widths are unchanged.

### The 2026 UCF brand

- **Colors.** Bold Gold (`#EDB80D`) replaces UCF Gold (`#FFCC00`) as the primary color. Black remains secondary. Links use a darker Horizon Blue on light backgrounds and Horizon Blue on dark ones. The complementary blue and Metallic Gold are retired.
- **Type.** Oswald is the headline face, Montserrat the body face, and Roboto Mono the face for data and captions. The serif and slab serif faces are retired.
- **Shape.** Square corners everywhere. Pills and circles are retired.

### JavaScript

Athena's JavaScript is now Bootstrap 5.3's plugins, bundled with Popper. **jQuery and Tether are no longer required.** All `data-` attributes now use a `data-bs-` prefix, and the programmatic API is plain JavaScript (`bootstrap.Modal.getOrCreateInstance(el)`), not jQuery plugins. Carousel is still excluded, and the brand guidelines now prohibit rotating sliders and carousels outright.

### Browsers

Internet Explorer 11 is no longer supported. See [Browsers and devices]({{ '/getting-started/browsers-devices' | url }}).

Taken together, these mean every site needs a visual review after upgrading, even one that relies entirely on the compatibility layer.


## Compatibility layer

The compatibility layer is two optional files, loaded **after** Athena's own:

{% highlight 'html' %}
<link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework.min.css">
<link rel="stylesheet" href="{{ site.cdn }}v{{ package.version }}/css/framework-v1-compat.min.css">
...
<script src="{{ site.cdn }}v{{ package.version }}/js/framework.min.js"></script>
<script src="{{ site.cdn }}v{{ package.version }}/js/framework-v1-compat.min.js"></script>
{% endhighlight %}

`framework-v1-compat.min.css` restores the v1 class names listed in the tables below as aliases of their v2 equivalents. `framework-v1-compat.min.js` copies v1 `data-` attributes (`data-toggle`, `data-target`, `data-dismiss` and others) to their `data-bs-` equivalents and remaps `.dropdown-menu-right`/`-left`, including in content added to the page after it loads.

A few things it deliberately does not do:

- **It doesn't restore retired brand elements.** Complementary blue maps to black, Metallic Gold maps to the nearest Bold Gold shade, the serif faces fall back to Montserrat, and pills and circles stay square.
- **It doesn't restore jQuery plugin calls.** Code like `$('#myModal').modal('show')` only works if jQuery is on the page (Bootstrap registers its plugins with jQuery when it finds it). Rewrite these calls with the [plain JavaScript API]({{ '/getting-started/javascript' | url }}#programmatic-api).
- **It doesn't cover JavaScript-generated state classes** from v1, such as Tether's positioning classes. These were never part of your markup.

Because it restores v1's *meanings* as well as its names, two classes behave differently with the compatibility layer loaded: `.bg-secondary` and `.card-secondary` are white, as in v1, rather than v2's black. Migrate those to `.bg-white`/`.card` before removing the compatibility layer.

### `.bg-secondary` while the compatibility layer is loaded

The risk with `.bg-secondary` is not v1 markup. The compatibility layer handles that. The risk is v2 markup on the same site. `.bg-secondary` is the one class whose meaning flips between versions: white in v1, black in v2. The compatibility layer can't tell which version a given element was written for, so by default it applies v1's white to every `.bg-secondary`, `.bg-secondary-t-1` through `-t-3` and `.bg-secondary-link` on the page. **A dark surface written for v2 with `.bg-secondary*` renders white while the compatibility layer is loaded**, and if its text is white too, the content disappears.

The compatibility layer keeps v2's black for markup that is clearly v2:

- **The element sets `data-bs-theme` itself.** v1 never used the attribute, so `<nav class="navbar bg-secondary-t-3" data-bs-theme="dark">` stays black.
- **The element, or an ancestor, has the `.athena-v2` class.** Wrap a migrated region in `<div class="athena-v2">` to opt out everything inside it. The class does nothing when the compatibility layer isn't loaded.

A `data-bs-theme` on an *ancestor* doesn't count, because some sites set it on `<html>` and that would turn every v1 `.bg-secondary` black.

For dark surfaces, the simpler choice is `.bg-dark`, `.bg-dark-t-1` through `-t-3`, and `.text-bg-dark`. They're the same black as v2's `.bg-secondary`, and the compatibility layer never changes them. We recommend them for any v2 markup that has to work with the compatibility layer loaded, and you won't have to revisit them when it's removed.


## Class changes

### Layout and grid

| v1 | v2 |
| --- | --- |
| `.no-gutters` | `.g-0` |
| `.push-*`, `.pull-*` | `.order-*` (and `.offset-*`) |
| `.flex-first`, `.flex-last`, `.flex-unordered` | `.order-first`, `.order-last`, `.order-0` |
| `.card-deck`, `.card-columns` | Grid columns, or `.row-cols-*` |
| `.media`, `.media-body` | Flex utilities (`.d-flex`, `.flex-grow-1`); see [Media object]({{ '/layout/media-object' | url }}) |
| `.embed-responsive`, `.embed-responsive-16by9`, `.embed-responsive-item` | `.ratio`, `.ratio-16x9` (no item class needed) |

### Spacing, float and alignment

Bootstrap 5 uses logical `start` and `end` in place of `left` and `right`.

| v1 | v2 |
| --- | --- |
| `.ml-*`, `.mr-*` | `.ms-*`, `.me-*` |
| `.pl-*`, `.pr-*` | `.ps-*`, `.pe-*` |
| `.float-left`, `.float-right` | `.float-start`, `.float-end` |
| `.text-left`, `.text-right` | `.text-start`, `.text-end` |
| `.border-left-0`, `.border-right-0` | `.border-start-0`, `.border-end-0` |
| `.rounded-left`, `.rounded-right` | Not needed; corners are square |

### Display and visibility

| v1 | v2 |
| --- | --- |
| `.hidden-md-up` | `.d-md-none` |
| `.hidden-sm-down` | `.d-none .d-md-block` (or another `.d-md-*` value) |
| `.hidden-print` | `.d-print-none` |
| `.visible-print-block` | `.d-none .d-print-block` |
| `.sr-only`, `.sr-only-focusable` | `.visually-hidden`, `.visually-hidden-focusable` |
| `.text-hide` | Removed; use visually hidden text |
| `.pointer-events-none`, `.pointer-events-auto` | `.pe-none`, `.pe-auto` |
| `.position-sticky-top` | `.sticky-top` |
| `.object-fit-scale-down` | `.object-fit-scale` |
| `.fade` with `.hover-hide` or `.hover-child-hide` | Remove `.fade`. The element then hides without a fade animation. |

### Typography and color

| v1 | v2 |
| --- | --- |
| `.font-weight-light`, `-normal`, `-bold`, `-black` | `.fw-light`, `.fw-normal`, `.fw-bold`, `.fw-black` |
| `.font-italic` | `.fst-italic` |
| `.font-serif`, `.font-slab-serif` | Retired; use the default faces |
| `.text-{color}-aw` | `.text-{color}-emphasis` |
| `.text-inverse`, `.hover-text-inverse` | `.text-white`, `.hover-text-white` |
| `.text-gray-dark` | `.text-body-secondary` or `.text-dark` |
| `.bg-inverse` | `.bg-dark` or `.text-bg-dark`, or `data-bs-theme="dark"` (not `.bg-secondary`; see [above](#bg-secondary-while-the-compatibility-layer-is-loaded)) |
| `.bg-faded` | `.bg-body-tertiary` |
| `.bg-secondary` (white in v1) | `.bg-white` |
| `.bg-complementary`, `.text-complementary`, `*-complementary` | Retired; use secondary (black) or primary (gold) |
| `.bg-metallic*`, `.text-metallic*` | Retired; use `.bg-primary-*` / `.text-primary-*` shades |
| `.blockquote-reverse` | `.text-end` on the blockquote |
| `.pre-scrollable` | Removed; use `style="max-height: …"` with `.overflow-y-auto` |

### Buttons and badges

| v1 | v2 |
| --- | --- |
| `.btn-inverse` | `.btn-light` |
| `.btn-outline-inverse` | `.btn-outline-light` |
| `.btn-complementary`, `.btn-outline-complementary` | Retired; use `.btn-secondary` / `.btn-outline-secondary` |
| `.btn-block` | `.w-100`, or wrap buttons in `.d-grid` |
| `.badge-{color}` | `.text-bg-{color}` |
| `.badge-default` | `.text-bg-default` |
| `.badge-pill` | Retired (square corners) |
| `.close` | `.btn-close` (an empty button with `aria-label`) |

`.btn-default` and the inverse outline buttons (`.btn-outline-i-*`) are unchanged.

### Cards

| v1 | v2 |
| --- | --- |
| `.card-block` | `.card-body` |
| `.card-primary`, `.card-success`, … | `.text-bg-primary`, `.text-bg-success`, … |
| `.card-outline-primary`, … | `.border-primary`, … |
| `.card-inverse` | `.text-bg-dark`, or `data-bs-theme="dark"` |
| `.card-secondary` (white in v1) | `.card` (no modifier) |
| `.card-faded` | `.bg-body-tertiary` |
| `.card-blockquote` | A `.blockquote` inside `.card-body` |

The inverse outline cards (`.card-outline-i-*`) are unchanged.

### Navbar

v1's `.navbar-toggleable-{bp}` named the breakpoint at and below which the navbar collapsed. v2's `.navbar-expand-{bp}` names the breakpoint at and above which it expands. **They're off by one:** `.navbar-toggleable-md` becomes `.navbar-expand-lg`.

| v1 | v2 |
| --- | --- |
| `.navbar-toggleable-sm` / `-md` / `-lg` | `.navbar-expand-md` / `-lg` / `-xl` |
| `.navbar-toggleable-xs` | `.navbar-expand-sm` |
| `.navbar-inverse` | `data-bs-theme="dark"` on the navbar, with `.bg-dark` |
| `.navbar-light` | Not needed (the default) |
| `.navbar-toggler-left`, `.navbar-toggler-right` | Removed; order the toggler in markup |

`.navbar-toggler-text` is unchanged.

### Forms

| v1 | v2 |
| --- | --- |
| `.form-group` | Spacing utilities, such as `.mb-3` |
| `.form-inline` | Grid or flex utilities |
| `.form-control-label` | `.form-label` |
| `.col-form-legend` | `.col-form-label` on the `<legend>` |
| `.form-control-static` | `.form-control-plaintext` |
| `.form-control-file`, `.form-control-range` | `.form-control` (file), `.form-range` |
| `.has-success`, `.has-warning`, `.has-danger` | `.is-valid` / `.is-invalid` on the control, or `.was-validated` on the form |
| `.form-control-feedback` | `.valid-feedback` / `.invalid-feedback` |
| `.custom-control.custom-checkbox` / `.custom-radio` | `.form-check` with `.form-check-input` and `.form-check-label` |
| `.custom-select` | `.form-select` |
| `.custom-file` | `.form-control` with `type="file"` |
| `.input-group-addon` | `.input-group-text` |
| `.input-group-btn` | Place the `.btn` directly inside `.input-group` |

`.form-control-search` is unchanged.

### Tables

| v1 | v2 |
| --- | --- |
| `.table-inverse` | `.table-dark` |
| `.thead-inverse` | `.table-dark` on the `<thead>` |
| `.thead-default` | `.table-light` on the `<thead>` |

### Dropdowns, tooltips and popovers

| v1 | v2 |
| --- | --- |
| `.dropdown-menu-right`, `.dropdown-menu-left` | `.dropdown-menu-end`, `.dropdown-menu-start` |
| `.popover-title`, `.popover-content` | `.popover-header`, `.popover-body` |

These are read by Bootstrap's JavaScript, so CSS alone can't alias them; the compatibility shim remaps the dropdown classes.


## JavaScript changes

| v1 | v2 |
| --- | --- |
| `data-toggle`, `data-target`, `data-dismiss`, `data-parent`, `data-spy`, `data-offset`, `data-placement`, `data-content`, `data-trigger` … | `data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`, `data-bs-parent`, `data-bs-spy`, `data-bs-offset`, `data-bs-placement`, `data-bs-content`, `data-bs-trigger` … |
| `$('#el').modal('show')` | `bootstrap.Modal.getOrCreateInstance(el).show()` |
| `$('[data-toggle="tooltip"]').tooltip()` | `document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el))` |
| `$('#el').on('shown.bs.modal', …)` | `el.addEventListener('shown.bs.modal', …)` |
| jQuery and Tether required | Neither required; Popper is bundled |
| `$.fn.mediaBackground`, `$.fn.stickyTop` | Removed; media backgrounds and sticky positioning now work natively in every supported browser |

Once a site no longer calls any jQuery plugins for Athena components, it can drop jQuery entirely unless something else needs it.


## Sass changes

Athena now imports Bootstrap from `node_modules`. Builds that compile Athena's Sass need `node_modules` on their Sass load path and `bootstrap@5.3.9` installed; see [Build tools]({{ '/getting-started/build-tools' | url }}). To use Athena's variables and mixins without its CSS, import `ucf-athena-framework/src/scss/config`, which replaces v1's separate `variables` and `mixins` imports.

The most commonly used variables were renamed to Bootstrap 5's names:

| v1 | v2 |
| --- | --- |
| `$brand-primary`, `$brand-secondary`, `$brand-success`, … | `$primary`, `$secondary`, `$success`, … |
| `$brand-default` | `$default` |
| `$brand-inverse` | `$white` (or `$dark` for dark surfaces) |
| `$brand-*-aw` | `$*-text-emphasis` (for example `$primary-text-emphasis`) |
| `$ucf-gold` | `$athena-gold` (in `_athena-tokens.scss`) or `$primary` |
| `$gray-lightest`, `$gray-lighter`, `$gray-light` | `$gray-100`, `$gray-200`, `$gray-300` |
| `$gray`, `$gray-dark`, `$gray-darker`, `$gray-darkest` | `$gray-500`, `$gray-600`, `$gray-700`, `$gray-800` |
| `$spacer-x`, `$spacer-y` | `$spacer` |
| `$grid-gutter-width-base` | `$grid-gutter-width` |
| `$font-family-serif`, `$font-family-slab-serif` | Retired |
| `$font-size-base` (.875rem) | `$font-size-body` / `$font-size-body-md`; `$font-size-base` is now 1rem |

Athena's hover mixins (`hover`, `hover-focus`, `hover-focus-active`) still exist, although Bootstrap 5 removed its own. Bootstrap's `button-variant()` mixin now takes its arguments in a different order (background, border, color, …) and sets CSS custom properties; see [Bootstrap's button Sass docs](https://getbootstrap.com/docs/5.3/components/buttons/#sass).

Every brand value now lives in `_athena-tokens.scss` and is also available as a CSS custom property (`--athena-*`). Use those rather than hard-coded hex values in your own styles, so your site picks up any future brand adjustment automatically.
