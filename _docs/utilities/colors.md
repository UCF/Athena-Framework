---
layout: docs
title: Colors
description: Apply the UCF brand palette to text and backgrounds with Athena's color utilities, and check which combinations meet contrast requirements.
tags: utilities
---

Athena's color utilities are built on Bootstrap 5's, with the 2026 UCF brand palette in place of Bootstrap's defaults and a few Athena additions.


## Contents

{:toc}


## Theme colors

Each theme color has matching `.text-*`, `.bg-*`, `.text-bg-*`, `.border-*`, `.link-*`, and component classes (such as `.btn-*` and `.alert-*`).

<div class="row row-cols-2 row-cols-md-3 g-3 mb-4">
  <div class="col"><div class="bg-primary p-3"><strong class="d-block">Primary</strong>Bold Gold<br><code class="text-reset">#EDB80D</code></div></div>
  <div class="col"><div class="bg-secondary p-3"><strong class="d-block">Secondary</strong>Black<br><code class="text-reset">#000000</code></div></div>
  <div class="col"><div class="bg-default p-3"><strong class="d-block">Default</strong>Gray<br><code class="text-reset">#767676</code></div></div>
  <div class="col"><div class="bg-success p-3"><strong class="d-block">Success</strong>Functional<br><code class="text-reset">#2ECC71</code></div></div>
  <div class="col"><div class="bg-info p-3"><strong class="d-block">Info</strong>Functional<br><code class="text-reset">#81CFE0</code></div></div>
  <div class="col"><div class="bg-warning p-3"><strong class="d-block">Warning</strong>Functional<br><code class="text-reset">#F4B350</code></div></div>
  <div class="col"><div class="bg-danger p-3"><strong class="d-block">Danger</strong>Functional<br><code class="text-reset">#FF6445</code></div></div>
  <div class="col"><div class="bg-light border p-3"><strong class="d-block">Light</strong>Light gray<br><code class="text-reset">#F7F7F9</code></div></div>
  <div class="col"><div class="bg-dark p-3"><strong class="d-block">Dark</strong>Dark gray<br><code class="text-reset">#292B2C</code></div></div>
</div>

Bold Gold and black are the brand's primary colors. `default` is an Athena addition with no Bootstrap equivalent. Success, info, warning, and danger are functional colors for status and feedback, not decoration. All four are light enough to take black text.

Horizon Blue (`#4A8FBA`) is not a theme color. The brand reserves it for links, so it has no `.text-*` or `.bg-*` class. Athena uses a darker Horizon Blue (`#376D91`) for links on light surfaces and Horizon Blue itself on dark ones. See [link utilities]({{ '/utilities/link-utilities' | url }}).

{% callout 'info' %}
#### Retired colors

The `complementary` theme color and the metallic gold colors (`.text-metallic`, `.bg-metallic-*`, and the rest) are retired with the 2026 brand. They have no v2 classes or compatibility aliases. See the [migration guide]({{ '/migration' | url }}).
{% endcallout %}


## Text colors

Color text with `.text-{color}`. These classes set color only, so check contrast against the background you put them on.

{% callout 'warning' %}
#### Bold Gold text fails on white

`.text-primary` is about 1.8:1 against white, well short of the 4.5:1 that WCAG 2.1 AA requires for body text. The functional colors fail on white too. **On light backgrounds, use the `.text-{color}-emphasis` classes below.** Keep `.text-primary` for dark backgrounds.
{% endcallout %}

{% example %}
<p class="text-default">Default gray text. Passes on white.</p>
<p class="text-body-secondary">Secondary body text (replaces <code>.text-muted</code>).</p>
<div class="bg-secondary p-3">
  <p class="text-primary">Bold Gold text on black.</p>
  <p class="text-success">Success text on black.</p>
  <p class="text-info">Info text on black.</p>
  <p class="text-warning">Warning text on black.</p>
  <p class="text-danger">Danger text on black.</p>
  <p class="text-white mb-0">White text on black.</p>
</div>
{% endexample %}

### Emphasis colors

`.text-{color}-emphasis` gives a darker version of each theme color that meets 4.5:1 on white and on the light grays. These replace v1's `-aw` ("accessible over white") classes: `.text-primary-aw` is now `.text-primary-emphasis`, and so on.

Emphasis colors follow the color mode. Inside a `data-bs-theme="dark"` section they switch to light versions, and `.text-primary-emphasis` becomes Bold Gold.

{% example %}
<p class="text-primary-emphasis">Primary emphasis text.</p>
<p class="text-secondary-emphasis">Secondary emphasis text.</p>
<p class="text-success-emphasis">Success emphasis text.</p>
<p class="text-info-emphasis">Info emphasis text.</p>
<p class="text-warning-emphasis">Warning emphasis text.</p>
<p class="text-danger-emphasis">Danger emphasis text.</p>
<p class="text-default-emphasis">Default emphasis text.</p>
<p class="text-body-emphasis">Body emphasis text.</p>
{% endexample %}

`.text-default` passes on white (4.54:1) but not on light gray backgrounds; use `.text-default-emphasis` there.

### Extended brand colors

Athena adds four tints and shades of Bold Gold. Only `.text-primary-darkest` passes on white (6.36:1). Use the other three on dark backgrounds.

{% example %}
<p class="text-primary-darkest">Primary darkest text.</p>
<div class="bg-secondary p-3">
  <p class="text-primary-darker">Primary darker text on black.</p>
  <p class="text-primary-lighter">Primary lighter text on black.</p>
  <p class="text-primary-lightest mb-0">Primary lightest text on black.</p>
</div>
{% endexample %}

### On links

Don't put `.text-*` classes on links. Use Bootstrap's `.link-{color}` helpers instead, which include hover and focus colors. The same contrast rules apply: `.link-primary` fails on white. Most links should keep the default link color. See [link utilities]({{ '/utilities/link-utilities' | url }}).

{% example %}
<p><a href="#">Default link</a></p>
<p><a href="#" class="link-body-emphasis">Body emphasis link</a></p>
<p><a href="#" class="link-default">Default gray link</a></p>
{% endexample %}


## Background colors

Set an element's background with `.bg-{color}`.

**Unlike Bootstrap 5, Athena's `.bg-{color}` classes also set an accessible text color**, so a background class alone gives you readable text. Bootstrap's `.text-bg-{color}` does the same and is also available. A `.text-*` class on the same element still wins.

Link colors are opt-in. Add `.bg-{color}-link` to a link that sits on that background. Athena doesn't restyle every link inside the background, so buttons and other link-based components keep their own colors.

{% example %}
<div class="bg-primary p-3">
  Bold Gold background with black text.
  <a class="bg-primary-link" href="#">Styled link</a>
</div>
<div class="bg-secondary p-3">
  Black background with white text.
  <a class="bg-secondary-link" href="#">Styled link</a>
</div>
<div class="bg-default p-3">
  Gray background with white text.
  <a class="bg-default-link" href="#">Styled link</a>
</div>
<div class="bg-success p-3">
  Success background.
  <a class="bg-success-link" href="#">Styled link</a>
</div>
<div class="bg-info p-3">
  Info background.
  <a class="bg-info-link" href="#">Styled link</a>
</div>
<div class="bg-warning p-3">
  Warning background.
  <a class="bg-warning-link" href="#">Styled link</a>
</div>
<div class="bg-danger p-3">
  Danger background.
  <a class="bg-danger-link" href="#">Styled link</a>
</div>
<div class="bg-light p-3">
  Light background.
  <a class="bg-light-link" href="#">Styled link</a>
</div>
<div class="bg-dark p-3">
  Dark background.
  <a class="bg-dark-link" href="#">Styled link</a>
</div>
{% endexample %}

Bootstrap's neutral backgrounds are also available: `.bg-body`, `.bg-body-secondary`, `.bg-body-tertiary` (which replaces v1's `.bg-faded`), `.bg-white`, `.bg-black`, `.bg-transparent`, and the `.bg-{color}-subtle` classes. These don't set a text color and have no `-link` or `-t-*` variants.

### Extended colors

The Bold Gold tints and shades also have background classes, with matching `-link` and `-t-*` variants.

Each sets an accessible text color automatically: black on every shade except `.bg-primary-darkest`, which takes white.

{% example %}
<div class="bg-primary-darkest p-3">
  Primary darkest background.
  <a class="bg-primary-darkest-link" href="#">Styled link</a>
</div>
<div class="bg-primary-darker p-3">
  Primary darker background.
  <a class="bg-primary-darker-link" href="#">Styled link</a>
</div>
<div class="bg-primary-lighter p-3">
  Primary lighter background.
  <a class="bg-primary-lighter-link" href="#">Styled link</a>
</div>
<div class="bg-primary-lightest p-3">
  Primary lightest background.
  <a class="bg-primary-lightest-link" href="#">Styled link</a>
</div>
{% endexample %}

### Transparent variants

Add `-t-1`, `-t-2`, or `-t-3` to an Athena background class for 90%, 85%, or 75% opacity. The levels come from the `$bg-transparencies` Sass map. Use these over images or media backgrounds.

The text color is the one chosen for the solid color. Over a busy or contrasting backdrop, contrast can drop below what the solid version gives, so check the result.

<div class="bg-secondary p-4">
  <div class="bg-primary p-2 mb-3">
    Solid Bold Gold. <a class="bg-primary-link" href="#">Styled link</a>
  </div>
  <div class="bg-primary-t-1 p-2 mb-3">
    90% Bold Gold. <a class="bg-primary-link" href="#">Styled link</a>
  </div>
  <div class="bg-primary-t-2 p-2 mb-3">
    85% Bold Gold. <a class="bg-primary-link" href="#">Styled link</a>
  </div>
  <div class="bg-primary-t-3 p-2">
    75% Bold Gold. <a class="bg-primary-link" href="#">Styled link</a>
  </div>
</div>

{% highlight 'html' %}
<div class="bg-primary">...</div>
<div class="bg-primary-t-1">...</div>
<div class="bg-primary-t-2">...</div>
<div class="bg-primary-t-3">...</div>
{% endhighlight %}

Bootstrap's `.bg-opacity-{10,25,50,75}` classes also work with `.bg-{color}`, but they don't adjust the text color either.


## Dark sections

For a dark section, set `data-bs-theme="dark"` on its container. Components, emphasis colors, focus rings, and link colors inside it all switch to their dark-mode values, and links become Horizon Blue. The attribute changes colors but doesn't paint a background, so add `.bg-body` (black in dark mode) or another background class.

{% example %}
<div class="bg-body p-4" data-bs-theme="dark">
  <p>Text in a dark section, with an <a href="#">inline link</a>.</p>
  <p class="text-primary-emphasis">Primary emphasis text is Bold Gold here.</p>
  <button type="button" class="btn btn-primary">Button</button>
</div>
{% endexample %}

`.bg-secondary` and `.bg-dark` also give white text, but they don't change link colors. Use `data-bs-theme="dark"` when the section contains links or components.

v1's `.bg-inverse` and `.text-inverse` are retired. Use `data-bs-theme="dark"`, `.bg-dark`, or `.text-bg-dark`. `.bg-secondary` is the same black, but it turns white on sites that still load the v1 compatibility layer. See the [migration guide]({{ '/migration' | url }}#bg-secondary-while-the-compatibility-layer-is-loaded).

{% callout 'info' %}
#### Dealing with specificity

Sometimes a color class can't override another selector. Wrapping the content in a `<div>` with the class is often enough.
{% endcallout %}

{% include callout-warning-color-assistive-technologies.md %}

Use emphasis colors on light backgrounds, keep Bold Gold text for dark ones, and use `data-bs-theme="dark"` for dark sections. See [buttons]({{ '/components/buttons' | url }}) and [link utilities]({{ '/utilities/link-utilities' | url }}) for how those components apply the same palette.
