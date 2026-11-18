---
layout: docs
title: Buttons
description: Use Athena's custom button styles for actions in forms, dialogs, and more with support for multiple sizes, states, and more.
tags: components
---

Use Athena's custom button styles for actions in forms, dialogs, and more. Includes support for a handful of contextual variations, sizes, states, and more.


## Contents

{:toc}


## Examples

Athena includes several predefined button styles. Button text is uppercase with added letter spacing, and buttons have a 3px border and square corners.

{% example %}
<button type="button" class="btn btn-default">Default</button>
<button type="button" class="btn btn-primary">Primary</button>
<button type="button" class="btn btn-secondary">Secondary</button>
<button type="button" class="btn btn-success">Success</button>
<button type="button" class="btn btn-info">Info</button>
<button type="button" class="btn btn-warning">Warning</button>
<button type="button" class="btn btn-danger">Danger</button>
<button type="button" class="btn btn-light">Light</button>
<button type="button" class="btn btn-dark">Dark</button>
<button type="button" class="btn btn-link">Link</button>
{% endexample %}

`.btn-default` is Athena-specific: a white button with a thin gray border. Its padding is adjusted so it lines up with buttons that use the thicker border. `.btn-primary` is Bold Gold with black text, and `.btn-secondary` is black. Success, info, warning, and danger are light functional colors that take black text.

`.btn-complementary` and `.btn-inverse` are retired. For a black button use `.btn-secondary`; see the [migration guide]({{ '/migration' | url }}) for details.

{% include callout-warning-color-assistive-technologies.md %}


## Button tags

The `.btn` classes are designed to be used with the `<button>` element. You can also use them on `<a>` or `<input>` elements, though some browsers may render them slightly differently.

When using button classes on `<a>` elements that trigger in-page functionality (like collapsing content), rather than linking to new pages or sections within the current page, give these links `role="button"` so assistive technologies convey their purpose.

{% example %}
<a class="btn btn-primary" href="#" role="button">Link</a>
<button class="btn btn-primary" type="submit">Button</button>
<input class="btn btn-primary" type="button" value="Input">
<input class="btn btn-primary" type="submit" value="Submit">
<input class="btn btn-primary" type="reset" value="Reset">
{% endexample %}


## Outline buttons

Replace the modifier classes with `.btn-outline-*` for a bordered button with a transparent background.

**Athena differs from Bootstrap here:** on light backgrounds, outline buttons use black text with a colored border, since most theme colors fail contrast as text on white. On hover, the button fills with its color.

`.btn-default` is already a light bordered button, so you'll rarely need `.btn-outline-default`.

{% example %}
<button type="button" class="btn btn-outline-primary">Primary</button>
<button type="button" class="btn btn-outline-secondary">Secondary</button>
<button type="button" class="btn btn-outline-success">Success</button>
<button type="button" class="btn btn-outline-info">Info</button>
<button type="button" class="btn btn-outline-warning">Warning</button>
<button type="button" class="btn btn-outline-danger">Danger</button>
<button type="button" class="btn btn-outline-dark">Dark</button>
{% endexample %}

### Inverse outline buttons

Against dark backgrounds, use Athena's `.btn-outline-i-{color}` variants, which use white text with a colored border. They are available for primary, default, success, info, warning, and danger. Secondary, light, and dark variants aren't provided, since they would be redundant.

{% example %}
<div class="bg-secondary p-3">
  <button type="button" class="btn btn-outline-i-primary">Primary</button>
  <button type="button" class="btn btn-outline-i-default">Default</button>
  <button type="button" class="btn btn-outline-i-success">Success</button>
  <button type="button" class="btn btn-outline-i-info">Info</button>
  <button type="button" class="btn btn-outline-i-warning">Warning</button>
  <button type="button" class="btn btn-outline-i-danger">Danger</button>
</div>
{% endexample %}


## Sizes

Add `.btn-lg` or `.btn-sm` for larger or smaller buttons. Button font sizes step up at the `md` breakpoint.

{% example %}
<button type="button" class="btn btn-primary btn-lg">Large button</button>
<button type="button" class="btn btn-secondary btn-lg">Large button</button>
{% endexample %}

{% example %}
<button type="button" class="btn btn-primary btn-sm">Small button</button>
<button type="button" class="btn btn-secondary btn-sm">Small button</button>
{% endexample %}

### Block buttons

`.btn-block` is not available in v2. To make buttons span the full width of their parent, wrap them in a `.d-grid` container and use a [gap utility]({{ '/utilities/spacing' | url }}) to space them.

{% example %}
<div class="d-grid gap-2">
  <button type="button" class="btn btn-primary">Block button</button>
  <button type="button" class="btn btn-secondary">Block button</button>
</div>
{% endexample %}

Use responsive display utilities to switch between stacked and inline buttons. Here the buttons are full width until the `md` breakpoint.

{% example %}
<div class="d-grid gap-2 d-md-block">
  <button type="button" class="btn btn-primary">Button</button>
  <button type="button" class="btn btn-secondary">Button</button>
</div>
{% endexample %}

For a single full-width button, `.w-100` also works.

{% example %}
<button type="button" class="btn btn-primary w-100">Full-width button</button>
{% endexample %}


## Active state

Buttons appear pressed when active. **There's no need to add a class to `<button>`s, as they use a pseudo-class.** You can still force the active appearance with `.active` (and include `aria-pressed="true"`) if you need to replicate the state programmatically.

{% example %}
<a href="#" class="btn btn-primary btn-lg active" role="button" aria-pressed="true">Primary link</a>
<a href="#" class="btn btn-secondary btn-lg active" role="button" aria-pressed="true">Link</a>
{% endexample %}


## Disabled state

Make buttons look inactive by adding the `disabled` boolean attribute to any `<button>` element. Disabled buttons have `pointer-events: none` applied.

{% example %}
<button type="button" class="btn btn-lg btn-primary" disabled>Primary button</button>
<button type="button" class="btn btn-secondary btn-lg" disabled>Button</button>
{% endexample %}

Disabled buttons using the `<a>` element behave a bit differently:

- `<a>`s don't support the `disabled` attribute, so add the `.disabled` class to make them appear disabled.
- Remove the `href` attribute so the link can't be followed or focused.
- Include `aria-disabled="true"` to indicate the state to assistive technologies.

{% example %}
<a class="btn btn-primary btn-lg disabled" role="button" aria-disabled="true">Primary link</a>
<a class="btn btn-secondary btn-lg disabled" role="button" aria-disabled="true">Link</a>
{% endexample %}

{% callout 'warning' %}
#### Link functionality caveat

If you must keep the `href` on a disabled link, `.disabled` uses `pointer-events: none` to block mouse clicks, but keyboard users can still focus and activate the link. Add `tabindex="-1"` to keep it out of the tab order, and use your own JavaScript to disable its functionality.
{% endcallout %}


## JavaScript behavior

Do more with buttons using Athena's included JavaScript.

### Toggle states

Add `data-bs-toggle="button"` to toggle a button's `active` state. If you're pre-toggling a button, you must add the `.active` class **and** `aria-pressed="true"` yourself.

{% example %}
<button type="button" class="btn btn-primary" data-bs-toggle="button">Toggle button</button>
<button type="button" class="btn btn-primary active" data-bs-toggle="button" aria-pressed="true">Active toggle button</button>
{% endexample %}

### Checkbox and radio buttons

v1's `data-toggle="buttons"` pattern is gone. In v2, style a native checkbox or radio as a button by adding `.btn-check` to the `<input>` and button classes to its `<label>`. No JavaScript is needed, and the input's `checked` state is the source of truth.

{% example %}
<div class="btn-group" role="group" aria-label="Checkbox toggle button group">
  <input type="checkbox" class="btn-check" id="btncheck1" autocomplete="off" checked>
  <label class="btn btn-outline-secondary" for="btncheck1">Checkbox 1</label>

  <input type="checkbox" class="btn-check" id="btncheck2" autocomplete="off">
  <label class="btn btn-outline-secondary" for="btncheck2">Checkbox 2</label>

  <input type="checkbox" class="btn-check" id="btncheck3" autocomplete="off">
  <label class="btn btn-outline-secondary" for="btncheck3">Checkbox 3</label>
</div>
{% endexample %}

{% example %}
<div class="btn-group" role="group" aria-label="Radio toggle button group">
  <input type="radio" class="btn-check" name="btnradio" id="btnradio1" autocomplete="off" checked>
  <label class="btn btn-outline-secondary" for="btnradio1">Radio 1</label>

  <input type="radio" class="btn-check" name="btnradio" id="btnradio2" autocomplete="off">
  <label class="btn btn-outline-secondary" for="btnradio2">Radio 2</label>

  <input type="radio" class="btn-check" name="btnradio" id="btnradio3" autocomplete="off">
  <label class="btn btn-outline-secondary" for="btnradio3">Radio 3</label>
</div>
{% endexample %}

### Methods

Create a button instance with the constructor:

{% highlight 'js' %}
const button = new bootstrap.Button('#myButton');
{% endhighlight %}

| Method | Description |
| --- | --- |
| `toggle()` | Toggles push state. Gives the button the appearance that it has been activated. |
| `dispose()` | Destroys the button instance. |
| `bootstrap.Button.getInstance(element)` | Returns the button instance associated with an element, or `null`. |
| `bootstrap.Button.getOrCreateInstance(element)` | Returns the button instance associated with an element, or creates one. |

To toggle every button with `.btn` on the page:

{% highlight 'js' %}
document.querySelectorAll('.btn').forEach((el) => {
  bootstrap.Button.getOrCreateInstance(el).toggle();
});
{% endhighlight %}
