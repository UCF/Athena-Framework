# Athena Framework v2.0.0 — Upgrade Plan

**Status:** Draft for review · **Prepared:** November 18, 2026 · **Target branch:** `rc-v2.0.0` (local only, not pushed)

## What this upgrade is

This is not a Bootstrap version bump. Three changes land together, and each one would justify a major version on its own. We are moving from Bootstrap 4.0.0-alpha.6 to Bootstrap 5.3.9. We are adopting the 2026 UCF brand refresh (Version 1.01, soft-launched September 1, 2026). And because Bootstrap 5 dropped jQuery, we are replacing the framework's JavaScript layer.

We should target **Bootstrap 5.3.9, the current stable release (published November 11, 2026), and not 6.0.0-alpha.1**, which shipped in October. Athena has spent nine years on an alpha that never received the fixes that landed in 4.0 final. We should not repeat that. Moving to v6 becomes its own project once it reaches a stable release.

The brand site already tells campus that "anything built on the supported themes or the Athena Framework will carry forward." That promise is why this plan puts as much weight on keeping Athena's own components and giving downstream sites a migration path as it puts on the upgrade itself.

## Where Athena stands today

Athena does not consume Bootstrap from npm, even though `package.json` lists it. The alpha.6 source is vendored into the repo: 36 SCSS partials plus their mixins and utilities in `src/scss/bootstrap/`, and 10 JavaScript plugins in `src/js/bootstrap/`. A 1,368-line `_variables.scss` redefines every Bootstrap variable. About 209 of them are marked custom or modified. On top of that, Athena adds 26 partials and 9 utility files of its own. The JavaScript depends on jQuery, Tether, and two polyfills for `object-fit` and `position: sticky`. Every browser now supports both of those features natively.

The fonts are older than they look. "UCF Sans Serif Alt" is a 2012 build of Montserrat, registered with shifted weights so it could pass for Gotham. "UCF Condensed Alt" is League Gothic. "UCF Slab Serif Alt" is Tulia. The serif stack falls back to Georgia. The build uses Gulp 4 with `gulp-include` and `sass-lint`, and the docs site uses Eleventy 1. The compiled `dist/` and `docs/` (GitHub Pages) directories are both committed.

So the upgrade is mostly a rebuild of the foundation, with Athena's components moved over one at a time. Little of the vendored code can be updated in place.

## Decisions needed before we start

I've given a recommendation for each item below. I'll follow these recommendations unless you tell me otherwise.

- **Horizon Blue fails contrast on white.** The brand approves Horizon Blue (#4A8FBA) for links and quotes its 5.93:1 ratio against black. Against white it measures 3.54:1, which is below the 4.5:1 that the brand's own accessibility section requires. I recommend using Horizon Blue for links on dark surfaces and a darker Horizon Blue on light surfaces. The candidate is #376D91, which measures 5.59:1 on white and 4.99:1 on light gray. Underlines stay on by default. This needs brand office sign-off. If they say no, the fallback is underlined black links on light surfaces.
- **How long the v1 compatibility stylesheet lives.** Every major UCF theme is built on Athena, so we will ship a compatibility stylesheet. It is no longer optional. Bootstrap 5 renames dozens of classes, for example `.card-block` → `.card-body`, `.navbar-inverse` → `data-bs-theme="dark"`, and `.ml-*` → `.ms-*`. A separate `framework-v1-compat.min.css` will alias the common renames. What we still need to decide is its lifespan. I recommend it lasts for all of v2 and is removed in v3, so that themes face one forced markup migration, not two. It cannot fix JavaScript data attributes (`data-toggle` → `data-bs-toggle`), so the theme updates still have to make those changes in their markup.
- **Theme colors beyond black and gold.** The brand palette is Black and Bold Gold, plus Horizon Blue for links only. I recommend we keep success, info, warning, and danger as functional state colors, since forms and alerts need them, and retune them for contrast. I also recommend we retire the "complementary" blue (#0275d8) and Metallic Gold (#bc9a36), because the brand explicitly says not to use blue as an accent.
- **Headline casing.** The brand contradicts itself here. Visual Expression prefers all-caps headlines, while Web and Digital says not to type in all caps and that "the theme automatically applies styling." I recommend Oswald headings in the case they're written in, with uppercase applied by specific components (as `.heading-underline` already does) and through `.text-uppercase`.
- **Square corners everywhere.** The brand says "no rounded corners or circles." I recommend we set `$enable-rounded: false`, set every radius to 0, and leave `.rounded-pill`/`.rounded-circle` out of the compiled CSS. Radio buttons and spinners stay round, because their shape tells people what they are.
- **Jumbotron and media object.** Bootstrap 5 removed both. I recommend we keep Jumbotron as an Athena-owned component, because downstream sites use it, and retire the media object in favor of flex utilities, with the replacement documented.

Because every major UCF theme depends on Athena, the compatibility stylesheet and migration guide should be built from what the themes actually use, not from what Athena happens to define. Before commit 10, I'd like to inventory the classes and `data-` attributes used in each theme's templates and in any markup the themes generate. That requires a list of the theme repositories and permission to clone them read-only.

## Target architecture

The core move is to **stop vendoring Bootstrap**. We delete `src/scss/bootstrap/` and `src/js/bootstrap/` and import Bootstrap 5.3.9 from `node_modules`. Upgrades after that become an npm version change, not a copy-and-diff exercise.

`framework.scss` follows Bootstrap 5's documented customization order: Bootstrap functions, then Athena's variable overrides, then Bootstrap's variables, maps, and mixins, then Athena's map changes, then the Bootstrap components we include, then Athena's components, then the utilities API with Athena's additions. `_variables.scss` shrinks from a full redefinition to overrides only. Bootstrap 5.3 still uses Sass `@import`, so we'll silence dependency deprecation warnings with `quietDeps`. The full move to `@use` comes with Bootstrap 6.

For JavaScript, esbuild replaces `gulp-include`. It bundles Bootstrap's ES modules, including Popper but not Carousel, together with Athena's modules, now rewritten in plain JavaScript, into one `dist/js/framework.min.js` that exposes `window.bootstrap`. jQuery, Tether, objectFitPolyfill, Stickyfill, and `bower.json` all go away. Downstream sites that still load jQuery keep working: Bootstrap 5 registers its plugins on jQuery automatically when it finds it, so existing `$('.x').modal()` calls continue to run.

Tooling changes stay small on purpose. We keep Gulp. `sass-lint` is abandoned and can't parse modern Sass, so stylelint with Bootstrap's shared config replaces it. Browser support follows Bootstrap 5's browserslist, which drops IE 11. We'll add an `.nvmrc`. The Eleventy 1 → 3 upgrade stays out of scope unless it blocks the docs build.

## Brand: type, color, and shape

On type, the refresh helps us more than it costs us. The brand's web faces (Oswald, Montserrat, and Roboto Mono) are all open-licensed. That means we can self-host them in `src/fonts/` as variable WOFF2 files, the way we self-host the current fonts. The brand's restriction on self-hosting applies to Gotham and URW DIN, which Athena has never shipped.

- **Montserrat replaces UCF Sans Serif Alt** for body and interface text. We'll use a current build with its true weights. Because the old medium weight was registered as 400, body text will look slightly lighter. That change is intended.
- **Oswald replaces UCF Condensed Alt (League Gothic)** as the default heading and display face. `.font-condensed` stays as a class and now maps to Oswald.
- **Roboto Mono replaces the Menlo stack** for code, data, and short captions, through Bootstrap's `.font-monospace`.
- **Tulia (UCF Slab Serif Alt) and the Georgia serif stack are removed**, along with `.font-slab-serif`, `.font-serif`, and the per-family heading, lead, and blockquote size ratios in `_type.scss`.
- **Cloud.typography guidance is removed** from the README, Quick Start, and Download & Install pages. It has been unsupported since v1.3.0 anyway.

On color, Bold Gold (#EDB80D) replaces `$ucf-gold` (#fc0) as primary, always with black text on it. Black becomes secondary and the dark surface for navigation and footers. Horizon Blue handles links, as decided above. The brand doesn't give hex values for its white, light gray, and dark gray, so we'll define them and label them as Athena values pending confirmation. Athena's "accessible on white" (`-aw`) color variants map naturally onto Bootstrap 5.3's `*-text-emphasis` tokens. Athena's "inverse" concept maps onto Bootstrap 5.3 color modes (`data-bs-theme="dark"`), which also gives us dark sections without a separate set of `-inverse` classes.

On shape, we use square corners on buttons, cards, form fields, images, and modals. That follows directly from the corners decision above.

## Components: keep, adopt, retire

**Every Athena-specific component carries forward** and gets rebuilt on Bootstrap 5's variables and mixins. That list is heading underline, the `.hr-*` dividers, blockquote quotation marks, media backgrounds, hover and state utilities, filter utilities, letter-spacing and line-height utilities, `.bg-*-link` and transparency backgrounds, inverse outline buttons and cards (`-outline-i-*`), Jumbotron, the navbar toggler text, the search form control, collapse keyboard handling, and sticky-top. Where Bootstrap 5 now ships the same thing natively (stretched links, pointer events, `text-decoration-none`, object-fit, sticky positioning), we drop Athena's copy and alias the old name in the compatibility stylesheet.

From Bootstrap 5 we adopt Accordion, Offcanvas, Toasts, Spinners, Placeholders, floating labels, the new close button, the ratio helper, stacks, vertical rule, focus ring, icon link, link utilities, and the opacity and z-index utilities, along with CSS custom properties and color modes. **Carousel stays excluded**. Athena never shipped it, and the brand now says plainly: "No rotating sliders or carousels."

Bootstrap 5 removed or renamed a long list of v4-alpha classes. Appendix A has the mapping. The compatibility stylesheet and migration guide are built from it.

## Execution: commits on `rc-v2.0.0`

Each commit covers one major change, so you can review them one at a time. From commit 3 on, the framework should build cleanly. The docs site may stay visually rough until commit 11.

1. **Add this upgrade plan.**
2. **Modernize tooling:** stylelint, esbuild, `.nvmrc`, browserslist, and removal of `bower.json`.
3. **Bootstrap 5.3.9 foundation:** remove the vendored SCSS, import from npm, and rewrite `_variables.scss` as overrides. Brand values aren't changed yet, so the visual diff stays readable.
4. **Port Athena components** to Bootstrap 5 (buttons, cards, navbar, forms, tables, and the rest).
5. **Port Athena utilities** to the utilities API, dropping the ones Bootstrap 5 now covers natively.
6. **JavaScript:** Bootstrap 5.3.9 plugins through esbuild, Athena modules rewritten in plain JavaScript, and removal of jQuery, Tether, and the polyfills.
7. **Brand typography:** remove the retired fonts and add Montserrat, Oswald, and Roboto Mono with the revised type scale.
8. **Brand color and shape:** Bold Gold, Horizon Blue link treatment, neutrals, the theme color map, color modes, and square corners.
9. **New Bootstrap 5 components**, styled for Athena.
10. **v1 compatibility stylesheet**, with its coverage checked against the class inventory from the UCF themes.
11. **Documentation:** update every component and utility page, add pages for the new components, write a v1 → v2 migration guide to replace the Bootstrap 3 guide, and update Getting Started, README, and CONTRIBUTING.
12. **Examples:** update the `_examples` pages.
13. **Release candidate build:** bump to `2.0.0-alpha.1` and rebuild `dist/` and `docs/`.

Nothing gets pushed. When the branch is ready, I'll hand it back to you for the test environment.

## How we'll know it worked

A clean build is not enough. We'll compare the class selectors in the v1.3.2 `dist/` against v2. **Every v1 class must end up kept, aliased in the compatibility stylesheet, or listed as retired in the migration guide.** Nothing should disappear without a note. We'll also script contrast checks for every theme color pair and every link and background combination against WCAG 2.1 AA. And I'll review the docs and example pages at each grid breakpoint. If a browser-based accessibility checker such as axe can run locally, I'll run it on the example pages. If it can't, I'll tell you rather than claim it passed.

## Planning for Bootstrap 6 (Athena v3)

The hard part of a 5 → 6 move is not the Bootstrap 6 release itself. It is how much of Bootstrap 5's surface area we bake into v2 between now and then. Bootstrap 6.0.0-alpha.1 shipped on October 8, 2026. The team says more alphas will come before beta and RC, and it has published no stable date and no end-of-life date for v5. They do plan a v5.4.0 before announcing one. My estimate is that a stable v6 is at least several months out. That estimate is mine, not theirs. If we want to move "fairly soon after stable," most of that work has to happen in how we build v2.

### What changes in Bootstrap 6

I checked these against the alpha package and the official migration guide.

- **Sass moves entirely to modules.** v6 uses `@use`/`@forward` with no `@import` anywhere. You customize it with `@use "bootstrap" with (...)` and token maps, and `_variables.scss` is gone. Almost every Sass variable becomes a CSS custom property, emitted into cascade layers (`colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`).
- **Color classes become themes.** `.btn-primary` becomes `.btn-solid.theme-primary`, `.text-*` becomes `.fg-*`, and the `.text-bg-*`, `.bg-light`, `.bg-dark`, and `.bg-body-*` helpers are removed. Colors are defined in `oklch()`, and color modes use `light-dark()`.
- **Responsive and state utilities change syntax.** `.d-md-none` becomes `.md:d-none`, and `.opacity-50-hover` becomes `.hover:opacity-50`. The `lg` and `xl` breakpoints move from 992px and 1200px to 1024px and 1280px, and the spacing and font-size scales are renumbered.
- **Three components are rebuilt on native elements.** Modal becomes Dialog (native `<dialog>`), Offcanvas becomes Drawer, and Dropdown becomes Menu. Accordion moves to `<details>`/`<summary>`. Each change renames its classes, data attributes, and events.
- **`.lead` and `.display-1` through `.display-6` are removed.** Athena's type system relies on both.
- **JavaScript is ESM-only and written in TypeScript.** There is no UMD bundle, no `window.bootstrap` global, and no jQuery bridge. Floating UI replaces Popper. `show()` and `hide()` now return Promises.
- **The browser floor rises to Chrome and Edge 130, Firefox 132, and Safari 18**, with no fallbacks below that. For phones, that means iOS 18 or later.

### How we build v2 so v3 is smaller

Each rule below costs little now and removes work later. They'll apply to every commit in the v2 sequence above.

- **Athena owns its typography.** `.lead`, `.display-*`, and the heading scale go in Athena partials, not in Bootstrap's. When v6 drops them, our classes don't change.
- **All brand values live in one tokens file**, which we'll call `_athena-tokens.scss` and expose as CSS custom properties (`--athena-*`). In v3, that one file becomes the values passed to `@use "bootstrap" with (...)` and to the token maps. We won't have to search for hex values across 26 partials.
- **Athena's Sass is written to be ready for modules.** Athena's own partials won't depend on implicit globals from Bootstrap's files. The `@import` statements will sit only in `framework.scss`. Converting to `@use` becomes a change at the entry point, not a rewrite.
- **Athena's JavaScript is plain ES modules.** The v2 bundle still exposes `window.bootstrap` for the themes. The source underneath is ESM, so v3 can ship ES modules without a rewrite.
- **The docs stop teaching jQuery.** Every v2 JavaScript example uses Bootstrap's own API. The automatic jQuery bridge stays as a quiet convenience, documented as deprecated and removed in v3.
- **The theme class inventory gets reused.** The same inventory that drives the v1 compatibility stylesheet becomes the checklist for a v2 → v3 compatibility layer.

### What Athena v3 would look like

v3 would consume Bootstrap 6 through `@use`. Athena's components would go in v6's `custom` cascade layer, which exists for this purpose. v3 would ship ES modules only. We'll need three decisions when v6 reaches beta, and I recommend making them then, not now.

- **Browser floor.** Requiring Safari 18 drops visitors on iPhones that can't run iOS 18. For a university that recruits prospective students on their phones, that matters. We should check our analytics before accepting the floor. Bootstrap says v5 "remains available and supported" for projects that can't.
- **Breakpoints.** I recommend v3 keep v2's breakpoints (992px and 1200px) through v6's `$breakpoints` setting at first. Moving them would change layouts on every UCF site with no markup change to warn anyone.
- **The class API.** The `theme-*` and `md:` syntax changes would touch almost every template in every theme. I recommend v3 ship a v2 compatibility layer generated through v6's utilities API, so themes can move in stages, not all at once.

The practical trigger is v6 reaching beta. At that point, we would branch `rc-v3.0.0`, run the theme inventory against the v6 migration guide, and write a v3 plan like this one. Bootstrap also publishes a v5 → v6 migration guide for coding agents in its repository, which we can test then. Until v6 reaches beta, the work is following the six rules above.

## Risks and limits

The biggest risk is downstream breakage, and it affects every major UCF theme. JavaScript data attributes and removed components can't be shimmed with CSS. Any theme that updates Athena without also updating its markup will break. That's why the theme inventory, commit 10, and the migration guide matter as much as the upgrade itself. Sass `@import` is deprecated and will eventually stop working in Dart Sass. Bootstrap 6 has already dropped it, and the module-ready rule above is how we limit that cost. The brand's guidance on the official university header (universityheader.ucf.edu) also applies to Athena's navbar docs. They should say plainly that the navbar is for site navigation and never a replacement for that header.

---

## Appendix A: Class mapping, v1 → v2

| v1 (Athena / BS4-alpha) | v2 | Compat alias |
|---|---|---|
| `.card-block` | `.card-body` | Yes |
| `.card-inverse`, `.navbar-inverse`, `.bg-inverse`, `.text-inverse` | `data-bs-theme="dark"` / `.text-bg-dark` | Yes (CSS only) |
| `.card-{color}`, `.card-outline-{color}` | `.text-bg-{color}`, `.border-{color}` | Yes |
| `.bg-faded` | `.bg-body-tertiary` | Yes |
| `.btn-default` | `.btn-light` styled as Athena default | Yes |
| `.btn-complementary`, `.badge-complementary` | Retired (brand) | No |
| `.badge-{color}`, `.badge-default` | `.text-bg-{color}` | Yes |
| `.badge-pill` | Retired (square corners) | No |
| `.navbar-toggleable-{bp}` | `.navbar-expand-{bp}` (inverted breakpoint) | No: semantics changed |
| `.ml-*`, `.mr-*`, `.pl-*`, `.pr-*` | `.ms-*`, `.me-*`, `.ps-*`, `.pe-*` | Yes |
| `.float-left`/`-right`, `.text-left`/`-right` | `-start`/`-end` | Yes |
| `.hidden-{bp}-up/down` | `.d-*` utilities | Yes |
| `.sr-only` | `.visually-hidden` | Yes |
| `.font-weight-*` | `.fw-*` (keep `.font-weight-black` as an Athena utility) | Yes |
| `.embed-responsive*` | `.ratio`, `.ratio-*` | Yes |
| `.close` | `.btn-close` | Yes |
| `.custom-control`, `.custom-checkbox`, `.custom-radio`, `.custom-select`, `.custom-file` | `.form-check`, `.form-select`, `.form-control[type=file]` | Partial |
| `.input-group-addon`, `.input-group-btn` | `.input-group-text` / direct children | Partial |
| `.form-group`, `.form-control-label`, `.col-form-legend`, `.has-{state}` | Spacing utilities, `.form-label`, `.is-valid`/`.is-invalid` | Partial |
| `.font-serif`, `.font-slab-serif` | Retired (brand) | No |
| `.media`, `.media-body` | Flex utilities | No |
| `.pointer-events-*`, `.position-sticky-top` | `.pe-*`, `.sticky-top` | Yes |
| `.text-{color}-aw` | `.text-{color}-emphasis` | Yes |
| `data-toggle`, `data-target`, `data-dismiss`, etc. | `data-bs-*` | Not possible in CSS |
